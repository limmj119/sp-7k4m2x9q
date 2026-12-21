/* Study Play — sync layer (local-first, optional Google Sheets mirror)
 *
 * How it works
 * ------------
 * - Every change is written to localStorage immediately by the app itself.
 *   The app keeps working fully offline; the network is only a backup mirror.
 * - window.SYNC_ENDPOINT is the Apps Script web-app /exec URL taken from
 *   config/js_study_sync.json ("exec_url"). The URL is an opaque random
 *   deployment id and contains no name, email or address. It is the ONLY
 *   external endpoint this static app talks to.
 * - API contract (Apps Script bound to the private Google Sheet):
 *     GET  <endpoint>?kid=J            -> { ok: true, data: { "J:<key>": "<value>", ... } }
 *     POST <endpoint>  body JSON       -> { kid, key, val }   (val: null deletes the row)
 *          sent with Content-Type: text/plain so the browser treats it as a
 *          simple CORS request (Apps Script cannot answer a preflight OPTIONS).
 * - Keys sent to the sheet are the app's own localStorage keys, e.g.
 *   "studyplay:j:v1:pick:2026-12-19:p1-0".
 * - The local-only nickname ("studyplay:nick:J") lives OUTSIDE the app
 *   namespace on purpose, so this layer never sends it anywhere.
 * - Merge rule: on pull, a remote value is written to this device only when
 *   the key is missing locally. Anything already on the device (including
 *   offline work that has not been pushed yet) is kept.
 */
(function () {
  "use strict";

  /* Opaque Apps Script deployment URL (config/js_study_sync.json -> exec_url).
     Contains NO name/email/address. Change this one line to point elsewhere. */
  window.SYNC_ENDPOINT = "https://script.google.com/macros/s/AKfycbyOC_oqfSn98EOoPDztP3rublpFKLhLmifeZGTOvtFzzi8QeQIVlecStQhSUayNOxeSJg/exec";

  var ENDPOINT = window.SYNC_ENDPOINT || "";
  var cfg = { kid: "", ns: "" };
  var pending = {};        // key suffix (without ns) -> string value, or null for delete
  var timer = null;
  var flushing = false;
  var pulling = false;
  var started = false;
  var state = "local";     // local | syncing | pending | saved | offline
  var statusFns = [];
  var appliedFns = [];

  function countKeys(o) {
    var n = 0;
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) n++;
    return n;
  }

  function setState(s) {
    if (state === s) return;
    state = s;
    for (var i = 0; i < statusFns.length; i++) {
      try { statusFns[i](state); } catch (e) {}
    }
  }

  /* Simple CORS request: GET with no custom headers, POST with text/plain. */
  function request(method, url, body) {
    var opts = { method: method, credentials: "omit", cache: "no-store" };
    if (body != null) {
      opts.headers = { "Content-Type": "text/plain;charset=utf-8" };
      opts.body = body;
      opts.keepalive = true;
    }
    return fetch(url, opts).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.text();
    }).then(function (txt) {
      if (!txt) return null;
      try { return JSON.parse(txt); } catch (e) { return null; }
    });
  }

  function pull() {
    if (!ENDPOINT || !cfg.kid || pulling) return Promise.resolve(0);
    if (typeof fetch !== "function") { setState("local"); return Promise.resolve(0); }
    pulling = true;
    if (countKeys(pending) === 0) setState("syncing");
    var url = ENDPOINT + "?kid=" + encodeURIComponent(cfg.kid) + "&t=" + Date.now();
    return request("GET", url).then(function (json) {
      pulling = false;
      if (!json || json.ok !== true || !json.data) throw new Error("bad response");
      var prefix = cfg.kid + ":";
      var applied = 0;
      for (var full in json.data) {
        if (!Object.prototype.hasOwnProperty.call(json.data, full)) continue;
        if (full.indexOf(prefix) !== 0) continue;
        var key = full.slice(prefix.length);
        if (key.indexOf(cfg.ns) !== 0) continue;
        var suffix = key.slice(cfg.ns.length);
        if (Object.prototype.hasOwnProperty.call(pending, suffix)) continue; // this device's newer write wins
        var raw = json.data[full];
        var val = (raw === null || raw === undefined) ? "" : String(raw);
        var existing = null;
        try { existing = localStorage.getItem(key); } catch (e) {}
        if (existing === null) {
          try { localStorage.setItem(key, val); } catch (e) {}
          applied++;
        }
      }
      if (applied > 0) {
        for (var j = 0; j < appliedFns.length; j++) {
          try { appliedFns[j](applied); } catch (e) {}
        }
      }
      if (countKeys(pending) > 0) scheduleFlush(60);
      else setState("saved");
      return applied;
    }).catch(function () {
      pulling = false;
      setState("offline");
      return 0;
    });
  }

  function scheduleFlush(delay) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () { timer = null; flush(); }, delay == null ? 350 : delay);
  }

  function flush() {
    if (!ENDPOINT || !cfg.kid || flushing) return;
    if (typeof fetch !== "function") return;
    var keys = Object.keys(pending);
    if (!keys.length) return;
    flushing = true;
    setState("pending");
    var suffix = keys[0];
    var val = pending[suffix];
    var payload = JSON.stringify({
      kid: cfg.kid,
      key: cfg.ns + suffix,
      val: val === null ? null : String(val)
    });
    request("POST", ENDPOINT, payload).then(function (json) {
      flushing = false;
      if (json && json.ok === false) throw new Error("write rejected");
      if (pending[suffix] === val) delete pending[suffix];
      if (countKeys(pending) > 0) scheduleFlush(60);
      else setState("saved");
    }).catch(function () {
      flushing = false;
      setState("offline");   // keep pending; retried on next write / online / pull
    });
  }

  /* Called by the app after every localStorage write (val) or delete (null). */
  function push(suffix, val) {
    pending[suffix] = (val === null || val === undefined) ? null : String(val);
    if (!ENDPOINT || !cfg.kid) { setState("local"); return; }
    scheduleFlush(350);
  }

  function init(opts) {
    opts = opts || {};
    cfg.kid = String(opts.kid || "J").toUpperCase();
    cfg.ns = String(opts.ns || "");
    if (typeof opts.onStatus === "function") statusFns.push(opts.onStatus);
    if (typeof opts.onApplied === "function") appliedFns.push(opts.onApplied);
    if (started) return;
    started = true;
    if (!ENDPOINT || typeof fetch !== "function") { setState("local"); return; }
    window.addEventListener("online", function () {
      if (countKeys(pending) > 0) flush();
      else pull();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "visible" && !flushing && !pulling) pull();
    });
    window.addEventListener("pagehide", function () {
      if (countKeys(pending) > 0) flush();
    });
    pull();
    if (countKeys(pending) > 0) scheduleFlush(50);
  }

  window.StudyPlaySync = {
    init: init,
    push: push,
    pull: pull,
    flush: flush,
    getState: function () { return state; },
    pendingCount: function () { return countKeys(pending); }
  };
})();
