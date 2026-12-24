// J 쏙쏙 신문 — 호수(이슈) 데이터
// 새 호 추가: window.J_ISSUES.push({ ...호수 객체... });  (배열 맨 끝 = 가장 최신 호)
// 호수 객체: { id:"YYYY-MM-DD", no:숫자, weekday:"월", dateLabel, complete:true/false,
//   news:[{tag,title,body,think}], history:[{tag,title,body}],
//   phonics:[{id,badge,title,instruction,items:[{id,q,options,answer,explain}]}],
//   sightWords:[{word,meaning,sentence,quiz:{id,q,options,answer,explain}}],
//   wordBank:[{en,ko,kind:"phonics"|"sight"}],
//   newsQuiz:[{q,options:[…],answer:인덱스,explain}],   // 선택: 신문 퀴즈 (2지선다)
//   proverb:{text,meaning,example} }                    // 선택: 오늘의 속담
// (영어 코너가 없는 호는 phonics:[], sightWords:[], wordBank:[], complete:false)
// (newsQuiz·proverb 는 없는 호가 있어도 오류 없이 생략됨)
// (공개 미리보기에는 인쇄용 PDF 파일을 포함하지 않습니다.)
window.J_ISSUES =
[
 {
  "id": "2026-12-19",
  "no": 1,
  "weekday": "토",
  "dateLabel": "2026년 12월 19일 토요일",
  "complete": false,
  "news": [
   {
    "tag": "뉴스 1 · 동물",
    "title": "밤에 빛나는 신기한 호저!",
    "body": "멕시코나무호저에게 우리 눈에는 안 보이는 '자외선' 빛을 비추었더니 놀라운 일이 벌어졌어요. 뾰족한 가시는 파랑·초록색으로, 발바닥은 밝은 노란색으로 반짝반짝 빛났거든요! 과학자들은 밤에 나무 위를 다니는 호저들이 서로를 알아보려고, 또는 적을 놀라게 하려고 이렇게 빛나는 게 아닐까 연구하고 있어요.",
    "think": "나에게도 밤에 반짝이는 색이 생긴다면 어떤 색이면 좋을까요? 그 이유는요?"
   },
   {
    "tag": "뉴스 2 · 우주",
    "title": "AI랑 같이 새 별을 찾았어요!",
    "body": "아주 넓은 밤하늘 사진 속에는 별과 돌멩이가 셀 수 없이 많아서 사람 눈으로 하나씩 다 찾기 어려워요. 그런데 우주학자가 아닌 일반 시민 3명이 인공지능(AI)의 도움을 받아 수많은 사진을 비교하다가 작고 둥근 새 천체 후보를 찾아냈어요! 앞으로 공식 과학자들이 망원경으로 진짜인지 한 번 더 확인할 예정이에요.",
    "think": "AI가 사람보다 잘하는 일은 무엇이고, 사람이 마지막에 확인해야 하는 이유는?"
   },
   {
    "tag": "뉴스 3 · 과학",
    "title": "물 없이 버티는 잠꾸러기 물곰!",
    "body": "물곰은 길이가 1mm도 안 되는 아주 작은 다리 8개짜리 동물이에요. 놀라운 건 물이 사라져도 죽지 않고 몸을 동그랗게 웅크린 채 오랫동안 잠을 잔다는 점이에요. 최근 과학자들은 물곰이 평소에도 몸속에 영양분과 잠자는 공장을 넉넉히 모아 두었다가 물이 돌아오면 다시 깬다는 비밀을 알아냈어요.",
    "think": "물곰처럼 추위나 더위를 오래 버티는 나만의 비밀 방법이 있다면?"
   }
  ],
  "history": [
   {
    "tag": "한국사 · 초등 교과 (시간의 흐름)",
    "title": "스스로 종 치는 시계, 자격루",
    "body": "조선 시대 세종대왕 때 장영실이 만든 자동 물시계예요. 옛날에는 밤이나 흐린 날 해시계를 볼 수 없어서 불편했어요. 자격루는 물이 차오르면 구슬이 굴러 종·북·징이 스스로 울려서 백성들이 시간을 쉽게 알 수 있었어요!"
   },
   {
    "tag": "세계사 · 초등 교과 (밤하늘과 달)",
    "title": "달에 처음 발자국, 아폴로 11호",
    "body": "1969년, 우주인 닐 암스트롱이 인류 처음으로 달 표면에 발자국을 남겼어요. 수십만 명의 과학자와 기술자가 수년 동안 계산하고 실패를 고치며 힘을 합친 덕분에 멀고 먼 달까지 안전하게 다녀올 수 있었어요."
   }
  ],
  "phonics": [],
  "sightWords": [],
  "wordBank": [],
  "noEnglishNote": "이 호는 파닉스·사이트워드가 생기기 전에 나온 신문이에요. 제3호부터 영어 문제를 바로 풀 수 있어요!"
 },
 {
  "id": "2026-12-20",
  "no": 2,
  "weekday": "일",
  "dateLabel": "2026년 12월 20일 일요일",
  "complete": false,
  "news": [
   {
    "tag": "뉴스 1 · 바다 동물",
    "title": "모래로 쏙! 제주 두더지게",
    "body": "제주도 서귀포 바닷가에서 우리나라에 처음 기록된 '두더지게'가 발견됐어요! 보통 게와 달리 집게발이 없고, 넓고 납작한 다리로 파도가 밀려올 때 두더지처럼 모래 속을 빠르게 파고든답니다. 원래 따뜻한 남쪽 바다에 사는 친구인데, 알을 품은 엄마 게도 함께 보여서 바닷물이 따뜻해져 찾아온 건지 연구 중이에요.",
    "think": "모래 속에 숨는 두더지게에게 어떤 초능력이 더 있으면 좋을까요?"
   },
   {
    "tag": "뉴스 2 · 야생 동물",
    "title": "온몸이 하얀 야생 판다!",
    "body": "중국 숲속에 검은 무늬가 하나도 없는 특별한 흰색 판다가 살고 있어요! 7년 전에 아기 판다였을 때 처음 찍혔는데, 무려 7년 동안 잘 자라 9살 어른 판다가 된 모습이 카메라에 다시 잡혔답니다. 눈과 코는 분홍빛이고, 2024년에는 또 다른 흰색 아기 판다도 발견돼서 과학자들이 놀라워하고 있어요.",
    "think": "흰색 판다는 눈밭에서 숨기 쉬울까요, 대나무 숲에서 숨기 쉬울까요?"
   },
   {
    "tag": "뉴스 3 · 우주 탐사",
    "title": "토성의 달에서 찾은 재료!",
    "body": "토성의 가장 큰 달 '타이탄'은 아주 차갑지만 두꺼운 공기를 가지고 있어요. 과학자들이 칠레에 있는 큰 전파망원경으로 타이탄 하늘을 살펴보다가, 생명이 만들어질 때 꼭 필요한 재료인 '메타니민' 기체를 처음 찾아냈어요! 아주 먼 옛날 지구처럼 우주에서도 생명의 씨앗 재료가 자연스럽게 생길 수 있다는 뜻이에요.",
    "think": "아주 추운 달 타이탄에 우주복을 입고 간다면 무엇을 해 보고 싶나요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 · 초등 교과 (우리 글자)",
    "title": "백성을 사랑한 한글, 훈민정음",
    "body": "조선 시대 세종대왕은 백성들이 어려운 한자를 몰라 억울한 일을 겪을까 봐 걱정했어요. 그래서 입·혀·목구멍 모양을 본떠 누구나 며칠 만에 쉽게 배울 수 있는 우리 글자 '훈민정음(한글)'을 1443년에 만들고 1446년에 널리 알렸답니다!"
   },
   {
    "tag": "세계사 · 초등 교과 (하늘의 꿈)",
    "title": "처음 날아오른 라이트 형제",
    "body": "1903년 12월 17일, 자전거를 고치던 윌버와 오빌 라이트 형제가 엔진을 단 비행기로 12초 동안 36m를 날았어요! 수많은 실패에도 포기하지 않고 새가 날개를 비틀어 방향을 바꾸는 모습을 관찰한 덕분에 오늘날 비행기가 생겼어요."
   }
  ],
  "phonics": [],
  "sightWords": [],
  "wordBank": [],
  "noEnglishNote": "이 호는 파닉스·사이트워드가 생기기 전에 나온 신문이에요. 제3호부터 영어 문제를 바로 풀 수 있어요!"
 },
 {
  "id": "2026-12-21",
  "no": 3,
  "weekday": "월",
  "dateLabel": "2026년 12월 21일 월요일",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 우주 별자리",
    "title": "아기 '달' 3개 첫 포착!",
    "body": "제임스웹 우주망원경이 먼 우주 오리온성운에서 행성 주위를 도는 아기 달(외계위성) 후보 3개를 한꺼번에 찾았어요! 지금까지 지구 밖 행성은 6천 개 넘게 찾았지만, 행성을 도는 달은 아직 한 개도 확인 못 했답니다. 두꺼운 가스 이불을 덮고 있어서 지구보다 3~7배나 통통하게 부풀어 보인대요.",
    "think": "달이 3개나 뜨는 밤하늘은 어떤 모습일까요?"
   },
   {
    "tag": "뉴스 2 · 공룡 화석",
    "title": "손잡은 공룡 한 쌍 발견!",
    "body": "스위스 진흙 구덩이에서 약 2억 년 전에 살았던 6m 크기 초식공룡 두 마리가 나란히 잠든 화석이 발견됐어요! 앞발이 닿아 있어서 과학자들이 '로미오와 줄리엣'이라는 별명을 붙였답니다. 주변에서는 작은 도마뱀 친구들과 유럽 육지에서 가장 오래된 아기 익룡 화석도 함께 나와서 옛날 숲의 비밀을 알려 줬어요.",
    "think": "작은 동물들이 진흙에 빠지지 않으려면 어떤 신발이 필요할까요?"
   },
   {
    "tag": "뉴스 3 · 로봇 동화",
    "title": "로봇이 들려주는 동화!",
    "body": "서울로봇인공지능과학관에 덴마크에서 온 똑똑한 로봇팔 8대가 놀러 왔어요! '공주와 완두콩' 이야기를 매트리스 밑에 깔린 완두콩의 마음으로 들려주고, 빛과 그림자로 재미있는 인형극도 보여 준대요. 우리가 직접 조이스틱을 움직여서 로봇팔로 나만의 새 동화 무대를 만들어 볼 수도 있어요(무료 관람).",
    "think": "로봇팔이 우리 집에 있다면 어떤 동화를 연극으로 보고 싶나요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 · 초등 교과 (겨울 절기)",
    "title": "밤이 가장 긴 날, 동지와 팥죽",
    "body": "오늘은 일 년 중 밤이 가장 긴 날인 '동지(冬至)'예요! 내일부터는 낮이 조금씩 길어지기 때문에 옛날에는 '작은설'이라고 불렀답니다. 붉은 팥죽을 맛있게 나눠 먹으며 나쁜 기운을 쫓아내고, 임금님은 신하들에게 새해 달력을 선물했어요!"
   },
   {
    "tag": "세계사 · 초등 교과 (달 여행)",
    "title": "달에 가까이 간 아폴로 8호",
    "body": "1968년 12월 21일, 우주선 '아폴로 8호'가 사람들을 태우고 처음으로 지구 멀리 달 둘레까지 여행을 떠났어요! 달 하늘 너머로 반짝이며 떠오르는 파란 지구를 사진으로 찍어 와서 전 세계 사람들이 감동했답니다."
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "첫소리 알파벳 찾기",
    "instruction": "뜻을 보고 빈칸에 들어갈 첫소리 알파벳을 골라 보세요!",
    "items": [
     {
      "id": "p1-0",
      "q": "① 달 ( _ oon )",
      "options": [
       "m",
       "s",
       "p"
      ],
      "answer": "m",
      "explain": "moon은 '문'이라고 읽어요. 첫소리가 m(므) 소리라서 m을 넣으면 moon(달)이 돼요!"
     },
     {
      "id": "p1-1",
      "q": "② 해 ( _ un )",
      "options": [
       "b",
       "s",
       "d"
      ],
      "answer": "s",
      "explain": "sun은 '선'이라고 읽어요. 첫소리 s(스) 소리! s + un = sun(해)!"
     },
     {
      "id": "p1-2",
      "q": "③ 고양이 ( _ at )",
      "options": [
       "c",
       "f",
       "t"
      ],
      "answer": "c",
      "explain": "cat은 '캣'이라고 읽어요. 첫소리 c(크) 소리! c + at = cat(고양이)!"
     },
     {
      "id": "p1-3",
      "q": "④ 강아지 ( _ og )",
      "options": [
       "m",
       "d",
       "r"
      ],
      "answer": "d",
      "explain": "dog은 '도그'라고 읽어요. 첫소리 d(드) 소리! d + og = dog(강아지)!"
     },
     {
      "id": "p1-4",
      "q": "⑤ 물고기 ( _ ish )",
      "options": [
       "f",
       "h",
       "n"
      ],
      "answer": "f",
      "explain": "fish는 '피시'라고 읽어요. 첫소리 f(프) 소리! f + ish = fish(물고기)!"
     },
     {
      "id": "p1-5",
      "q": "⑥ 방망이 ( _ at )",
      "options": [
       "b",
       "g",
       "k"
      ],
      "answer": "b",
      "explain": "bat은 '밧'이라고 읽어요. 첫소리 b(브) 소리! b + at = bat(방망이)!"
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "가운데 짧은 모음 (a, e, i, o, u)",
    "instruction": "소리 내어 읽고 빈칸에 알맞은 모음을 골라 보세요!",
    "items": [
     {
      "id": "p2-0",
      "q": "① c  ___  t  (고양이)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "c + a + t = cat! 가운데 짧은 '아(a)' 소리가 나요."
     },
     {
      "id": "p2-1",
      "q": "② b  ___  d  (침대)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "b + e + d = bed! 가운데 '에(e)' 소리가 나요."
     },
     {
      "id": "p2-2",
      "q": "③ p  ___  g  (돼지)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "p + i + g = pig! 가운데 '이(i)' 소리가 나요."
     },
     {
      "id": "p2-3",
      "q": "④ d  ___  g  (강아지)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "d + o + g = dog! 가운데 '오(o)' 소리가 나요."
     },
     {
      "id": "p2-4",
      "q": "⑤ s  ___  n  (태양)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "s + u + n = sun! 가운데 '어(u)' 소리가 나요."
     },
     {
      "id": "p2-5",
      "q": "⑥ h  ___  t  (모자)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "h + a + t = hat! 가운데 '아(a)' 소리가 나요."
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "끝소리 라임 짝꿍 찾기",
    "instruction": "끝소리가 비슷하게 들리는 짝꿍을 골라 보세요!",
    "items": [
     {
      "id": "p3-0",
      "q": "① cat (고양이)와 끝소리가 같은 낱말은?",
      "options": [
       "bat (방망이)",
       "red (빨강)",
       "big (크다)"
      ],
      "answer": "bat (방망이)",
      "explain": "cat과 bat는 둘 다 '-at(앳)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② bed (침대)와 끝소리가 같은 낱말은?",
      "options": [
       "red (빨강)",
       "run (달리다)",
       "mat (매트)"
      ],
      "answer": "red (빨강)",
      "explain": "bed와 red는 둘 다 '-ed(엣)' 소리로 끝나요."
     },
     {
      "id": "p3-2",
      "q": "③ pig (돼지)와 끝소리가 같은 낱말은?",
      "options": [
       "big (크다)",
       "run (달리다)",
       "mat (매트)"
      ],
      "answer": "big (크다)",
      "explain": "pig와 big은 둘 다 '-ig(잇)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ sun (태양)과 끝소리가 같은 낱말은?",
      "options": [
       "run (달리다)",
       "bat (방망이)",
       "red (빨강)"
      ],
      "answer": "run (달리다)",
      "explain": "sun과 run은 둘 다 '-un(언)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ hat (모자)와 끝소리가 같은 낱말은?",
      "options": [
       "mat (매트)",
       "big (크다)",
       "red (빨강)"
      ],
      "answer": "mat (매트)",
      "explain": "hat과 mat는 둘 다 '-at(앳)' 소리로 끝나요. bat는 cat의 짝이라서 hat은 mat와 짝꿍!"
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "소리 내어 읽고 뜻 찾기",
    "instruction": "3번씩 크게 읽고 알맞은 뜻을 골라 보세요! 공책에 한 번 써 보면 더 좋아요.",
    "items": [
     {
      "id": "p4-0",
      "q": "① moon (문) — 뜻은 무엇일까요?",
      "options": [
       "달",
       "해",
       "고양이"
      ],
      "answer": "달",
      "explain": "moon(문)은 '달'이에요. 밤하늘에 반짝이는 달!"
     },
     {
      "id": "p4-1",
      "q": "② sun (선) — 뜻은 무엇일까요?",
      "options": [
       "해",
       "빨강",
       "크다"
      ],
      "answer": "해",
      "explain": "sun(선)은 '해'예요. 아침에 반짝반짝 뜨는 해!"
     },
     {
      "id": "p4-2",
      "q": "③ cat (캣) — 뜻은 무엇일까요?",
      "options": [
       "고양이",
       "강아지",
       "방망이"
      ],
      "answer": "고양이",
      "explain": "cat(캣)은 '고양이'예요. 야옹!"
     },
     {
      "id": "p4-3",
      "q": "④ red (레드) — 뜻은 무엇일까요?",
      "options": [
       "빨강",
       "달",
       "해"
      ],
      "answer": "빨강",
      "explain": "red(레드)는 '빨강'이에요. 사과처럼 빨간 색!"
     },
     {
      "id": "p4-4",
      "q": "⑤ big (빅) — 뜻은 무엇일까요?",
      "options": [
       "크다",
       "작다",
       "빠르다"
      ],
      "answer": "크다",
      "explain": "big(빅)은 '크다'예요. 코끼리처럼 커요!"
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "the",
    "meaning": "그",
    "sentence": "I see the moon.",
    "quiz": {
     "id": "sw-0",
     "q": "I see __ moon.",
     "options": [
      "the",
      "is",
      "look"
     ],
     "answer": "the",
     "explain": "'그 달'처럼 이름 앞에 붙여요. the = 그!"
    }
   },
   {
    "word": "see",
    "meaning": "보다",
    "sentence": "I see a big cat.",
    "quiz": {
     "id": "sw-1",
     "q": "I __ a big cat.",
     "options": [
      "see",
      "and",
      "is"
     ],
     "answer": "see",
     "explain": "see = 보다. '나는 큰 고양이를 봐요!'"
    }
   },
   {
    "word": "is",
    "meaning": "~이다",
    "sentence": "It is red.",
    "quiz": {
     "id": "sw-2",
     "q": "It __ red.",
     "options": [
      "is",
      "see",
      "the"
     ],
     "answer": "is",
     "explain": "is = ~이다. '그건 빨간색이에요!'"
    }
   },
   {
    "word": "and",
    "meaning": "그리고",
    "sentence": "Sun and moon!",
    "quiz": {
     "id": "sw-3",
     "q": "Sun __ moon!",
     "options": [
      "and",
      "is",
      "look"
     ],
     "answer": "and",
     "explain": "and = 그리고. '해 그리고 달!'"
    }
   },
   {
    "word": "look",
    "meaning": "보다/봐라",
    "sentence": "Look at the sun.",
    "quiz": {
     "id": "sw-4",
     "q": "__ at the sun.",
     "options": [
      "Look",
      "See",
      "Is"
     ],
     "answer": "Look",
     "explain": "look at ~ = ~를 봐라! '해를 봐!'"
    }
   }
  ],
  "wordBank": [
   {
    "en": "moon",
    "ko": "달",
    "kind": "phonics"
   },
   {
    "en": "sun",
    "ko": "해",
    "kind": "phonics"
   },
   {
    "en": "cat",
    "ko": "고양이",
    "kind": "phonics"
   },
   {
    "en": "dog",
    "ko": "강아지",
    "kind": "phonics"
   },
   {
    "en": "fish",
    "ko": "물고기",
    "kind": "phonics"
   },
   {
    "en": "bat",
    "ko": "방망이",
    "kind": "phonics"
   },
   {
    "en": "bed",
    "ko": "침대",
    "kind": "phonics"
   },
   {
    "en": "pig",
    "ko": "돼지",
    "kind": "phonics"
   },
   {
    "en": "hat",
    "ko": "모자",
    "kind": "phonics"
   },
   {
    "en": "red",
    "ko": "빨강",
    "kind": "phonics"
   },
   {
    "en": "run",
    "ko": "달리다",
    "kind": "phonics"
   },
   {
    "en": "big",
    "ko": "크다",
    "kind": "phonics"
   },
   {
    "en": "mat",
    "ko": "매트",
    "kind": "phonics"
   },
   {
    "en": "the",
    "ko": "그",
    "kind": "sight"
   },
   {
    "en": "see",
    "ko": "보다",
    "kind": "sight"
   },
   {
    "en": "is",
    "ko": "~이다",
    "kind": "sight"
   },
   {
    "en": "and",
    "ko": "그리고",
    "kind": "sight"
   },
   {
    "en": "look",
    "ko": "보다/봐라",
    "kind": "sight"
   }
  ],
  "noEnglishNote": ""
 },
 {
  "id": "2026-12-22",
  "no": 4,
  "weekday": "화",
  "dateLabel": "2026년 12월 22일 화요일",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 동물의 비밀",
    "title": "물 없이도 수십 년 버티는 물곰!",
    "body": "물곰은 다리 8개, 몸길이 1mm 안팎의 아주 작은 동물이에요. 물이 사라지면 몸을 동그랗게 말고 대사활동을 멈추는 '무수생존' 상태로 수십 년을 버틴답니다! 최근 과학자들은 물곰 세포의 건조질량 밀도가 1mL당 평균 444mg(헬라세포 152mg의 약 3배)이고, 마르면 817mg까지 높아진다는 사실을 밝혔어요. 평소 리보솜의 83%를 휴면 상태로 아껴 두었다가 물이 돌아오면 빠르게 깨운대요!",
    "think": "물 없이 수십 년을 잠자는 물곰에게 어떤 비밀이 있을까요?"
   },
   {
    "tag": "뉴스 2 · 우주 탐사",
    "title": "AI와 함께 찾은 새 왜소행성 후보",
    "body": "전문 천문학자가 아닌 개발자·AI 연구자 3명이 칠레의 베라 C. 루빈 천문대가 2025년에 찍은 우주 사진을 살폈어요. AI 프로그램으로 예상 궤도 약 500억 개를 비교하다가 새로운 천체의 흔적을 찾아낸 거예요! 추정 지름은 약 590km, 태양을 한 바퀴 도는 데 약 410년, 태양빛이 닿는 데도 약 11시간이나 걸린대요. 아직 국제천문연맹(IAU)의 공식 인정을 기다리는 후보랍니다.",
    "think": "사람과 AI가 힘을 합치면 우주에서 무엇을 더 찾을 수 있을까요?"
   },
   {
    "tag": "뉴스 3 · 동지와 팥죽",
    "title": "12월 22일은 동지! 붉은 팥죽의 지혜",
    "body": "2026년 12월 22일 화요일은 일 년 중 밤이 가장 길고 낮이 가장 짧은 '동지'예요. 음력 11월 14일이라 '중동지'라고 부르고, 이날부터 낮이 다시 길어져서 옛사람들은 '작은 설'이라 했어요! 붉은 팥 껍질에는 항산화 성분인 안토시아닌과 폴리페놀, 식이섬유·칼륨·비타민 B1이 풍부해요. 첫 삶은 물은 떫은맛 성분이 우러나 버리고 새 물로 끓이는 것이 지혜랍니다!",
    "think": "일 년 중 가장 긴 밤, 가족과 어떤 약속을 하면 좋을까요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 · 초등 교과 (겨울 절기)",
    "title": "작은 설, 동지와 달력·팥죽",
    "body": "조선 시대에도 동지는 '작은 설'이었어요! 임금님은 신하들에게 새해 달력(책력)을 선물했고, 집집마다 붉은 팥죽을 쑤어 나누며 나쁜 기운을 쫓았답니다. 음력 11월 중순에 드는 해는 '중동지'라고 불렀어요."
   },
   {
    "tag": "세계사 · 초등 교과 (가장 긴 밤)",
    "title": "고대 사람들의 '빛의 축제'",
    "body": "고대 사람들은 밤이 가장 긴 동지가 지나면 해가 다시 길어지는 것을 보고 '빛이 돌아오는 날'로 축하했어요! 로마에서는 태양신을 기리는 '솔 인빅투스' 축제를 열고, 북유럽 사람들은 불을 밝히며 어둠을 쫓았답니다."
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "첫소리 / 끝소리 고르기",
    "instruction": "뜻을 보고 빈칸에 들어갈 첫소리나 끝소리 알파벳을 골라 보세요!",
    "items": [
     {
      "id": "p1-0",
      "q": "① 지도 ( _ ap ) — 첫소리",
      "options": [
       "m",
       "b",
       "p"
      ],
      "answer": "m",
      "explain": "map(맵)은 지도! 첫소리 m(므) 소리예요."
     },
     {
      "id": "p1-1",
      "q": "② 암탉 ( he _ ) — 끝소리",
      "options": [
       "n",
       "p",
       "t"
      ],
      "answer": "n",
      "explain": "hen(헨)은 암탉! 끝소리 n(느) 소리예요."
     },
     {
      "id": "p1-2",
      "q": "③ 잼 ( _ am ) — 첫소리",
      "options": [
       "j",
       "g",
       "k"
      ],
      "answer": "j",
      "explain": "jam(잼)은 잼! 첫소리 j(즈) 소리예요."
     },
     {
      "id": "p1-3",
      "q": "④ 컵 ( cu _ ) — 끝소리",
      "options": [
       "p",
       "b",
       "t"
      ],
      "answer": "p",
      "explain": "cup(컵)은 컵! 끝소리 p(프) 소리예요."
     },
     {
      "id": "p1-4",
      "q": "⑤ 염소 ( _ oat ) — 첫소리",
      "options": [
       "g",
       "c",
       "b"
      ],
      "answer": "g",
      "explain": "goat(고트)는 염소! 첫소리 g(그) 소리예요."
     },
     {
      "id": "p1-5",
      "q": "⑥ 여우 ( fo _ ) — 끝소리",
      "options": [
       "x",
       "s",
       "t"
      ],
      "answer": "x",
      "explain": "fox(폭스)는 여우! 끝소리 x(크스) 소리예요."
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "가운데 짧은 모음 (a, e, i, o, u)",
    "instruction": "소리 내어 읽고 빈칸에 알맞은 모음을 골라 보세요! ★ hat은 '햇'(a), hut은 '헛'(u)!",
    "items": [
     {
      "id": "p2-0",
      "q": "① h ___ t  (모자)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "h + a + t = hat! 입을 크게 벌려 '햇'! 모자예요."
     },
     {
      "id": "p2-1",
      "q": "② h ___ t  (오두막)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "h + u + t = hut! 입술을 오므려 '헛'! 오두막이에요. hat(햇)과 소리가 달라요."
     },
     {
      "id": "p2-2",
      "q": "③ b ___ g  (가방)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "b + a + g = bag! 가운데 '애(a)' 소리예요."
     },
     {
      "id": "p2-3",
      "q": "④ p ___ n  (펜)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "p + e + n = pen! 가운데 '에(e)' 소리예요."
     },
     {
      "id": "p2-4",
      "q": "⑤ s ___ x  (여섯)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "s + i + x = six! 가운데 '이(i)' 소리예요."
     },
     {
      "id": "p2-5",
      "q": "⑥ b ___ x  (상자)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "b + o + x = box! 가운데 '오(o)' 소리예요."
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "라임(Rhyming) 짝꿍 찾기",
    "instruction": "끝소리가 비슷하게 들리는 짝꿍을 골라 보세요!",
    "items": [
     {
      "id": "p3-0",
      "q": "① map (지도)와 끝소리가 같은 낱말은?",
      "options": [
       "cap (야구 모자)",
       "pen (펜)",
       "mix (섞다)"
      ],
      "answer": "cap (야구 모자)",
      "explain": "map과 cap은 둘 다 '-ap(앱)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② hen (암탉)와 끝소리가 같은 낱말은?",
      "options": [
       "cap (야구 모자)",
       "pen (펜)",
       "fox (여우)"
      ],
      "answer": "pen (펜)",
      "explain": "hen과 pen은 둘 다 '-en(엔)' 소리로 끝나요."
     },
     {
      "id": "p3-2",
      "q": "③ six (여섯)와 끝소리가 같은 낱말은?",
      "options": [
       "mix (섞다)",
       "pup (강아지)",
       "pen (펜)"
      ],
      "answer": "mix (섞다)",
      "explain": "six와 mix는 둘 다 '-ix(익스)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ box (상자)와 끝소리가 같은 낱말은?",
      "options": [
       "fox (여우)",
       "cap (야구 모자)",
       "pup (강아지)"
      ],
      "answer": "fox (여우)",
      "explain": "box와 fox는 둘 다 '-ox(옥스)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ cup (컵)와 끝소리가 같은 낱말은?",
      "options": [
       "pup (강아지)",
       "mix (섞다)",
       "pen (펜)"
      ],
      "answer": "pup (강아지)",
      "explain": "cup과 pup은 둘 다 '-up(업)' 소리로 끝나요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "단어와 뜻 연결하기",
    "instruction": "단어를 소리 내어 읽고 알맞은 뜻을 골라 보세요! see는 '봐요', love는 '좋아해요'예요.",
    "items": [
     {
      "id": "p4-0",
      "q": "① see (씨) — 뜻은 무엇일까요?",
      "options": [
       "봐요",
       "좋아해요",
       "자요"
      ],
      "answer": "봐요",
      "explain": "see(씨)는 '봐요'! 'I see a dog.' = 나는 강아지를 봐요."
     },
     {
      "id": "p4-1",
      "q": "② love (러브) — 뜻은 무엇일까요?",
      "options": [
       "봐요",
       "좋아해요",
       "놀아요"
      ],
      "answer": "좋아해요",
      "explain": "love(러브)는 '좋아해요'! 'I love you.' = 너를 좋아해요. see(봐요)와 헷갈리지 마세요!"
     },
     {
      "id": "p4-2",
      "q": "③ hat (햇) — 뜻은 무엇일까요?",
      "options": [
       "오두막",
       "모자",
       "지도"
      ],
      "answer": "모자",
      "explain": "hat(햇)은 '모자'! hut(헛)은 '오두막'이에요."
     },
     {
      "id": "p4-3",
      "q": "④ hut (헛) — 뜻은 무엇일까요?",
      "options": [
       "오두막",
       "모자",
       "여우"
      ],
      "answer": "오두막",
      "explain": "hut(헛)은 '오두막'! h-a-t는 '햇(모자)', h-u-t는 '헛(오두막)'!"
     },
     {
      "id": "p4-4",
      "q": "⑤ map (맵) — 뜻은 무엇일까요?",
      "options": [
       "지도",
       "펜",
       "잼"
      ],
      "answer": "지도",
      "explain": "map(맵)은 '지도'예요."
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "my",
    "meaning": "나의",
    "sentence": "This is my hat.",
    "quiz": {
     "id": "sw-0",
     "q": "This is __ hat.",
     "options": [
      "my",
      "can",
      "play"
     ],
     "answer": "my",
     "explain": "my = 나의. '이건 내 모자예요!'"
    }
   },
   {
    "word": "can",
    "meaning": "~할 수 있어요",
    "sentence": "I can play.",
    "quiz": {
     "id": "sw-1",
     "q": "I __ play.",
     "options": [
      "can",
      "we",
      "my"
     ],
     "answer": "can",
     "explain": "can = ~할 수 있어요. '나는 놀 수 있어요!'"
    }
   },
   {
    "word": "play",
    "meaning": "놀다",
    "sentence": "We play with a ball.",
    "quiz": {
     "id": "sw-2",
     "q": "We __ with a ball.",
     "options": [
      "play",
      "can",
      "big"
     ],
     "answer": "play",
     "explain": "play = 놀다. '우리는 공을 가지고 놀아요!'"
    }
   },
   {
    "word": "we",
    "meaning": "우리",
    "sentence": "We see a big moon.",
    "quiz": {
     "id": "sw-3",
     "q": "__ see a big moon.",
     "options": [
      "We",
      "My",
      "Can"
     ],
     "answer": "We",
     "explain": "we = 우리. '우리는 큰 달을 봐요!'"
    }
   },
   {
    "word": "big",
    "meaning": "크다",
    "sentence": "I see a big box.",
    "quiz": {
     "id": "sw-4",
     "q": "I see a __ box.",
     "options": [
      "big",
      "my",
      "play"
     ],
     "answer": "big",
     "explain": "big = 크다. '나는 큰 상자를 봐요!'"
    }
   }
  ],
  "wordBank": [
   {
    "en": "map",
    "ko": "지도",
    "kind": "phonics"
   },
   {
    "en": "hen",
    "ko": "암탉",
    "kind": "phonics"
   },
   {
    "en": "jam",
    "ko": "잼",
    "kind": "phonics"
   },
   {
    "en": "cup",
    "ko": "컵",
    "kind": "phonics"
   },
   {
    "en": "goat",
    "ko": "염소",
    "kind": "phonics"
   },
   {
    "en": "fox",
    "ko": "여우",
    "kind": "phonics"
   },
   {
    "en": "hat",
    "ko": "모자",
    "kind": "phonics"
   },
   {
    "en": "hut",
    "ko": "오두막",
    "kind": "phonics"
   },
   {
    "en": "bag",
    "ko": "가방",
    "kind": "phonics"
   },
   {
    "en": "pen",
    "ko": "펜",
    "kind": "phonics"
   },
   {
    "en": "six",
    "ko": "여섯",
    "kind": "phonics"
   },
   {
    "en": "box",
    "ko": "상자",
    "kind": "phonics"
   },
   {
    "en": "cap",
    "ko": "야구 모자",
    "kind": "phonics"
   },
   {
    "en": "pup",
    "ko": "강아지",
    "kind": "phonics"
   },
   {
    "en": "mix",
    "ko": "섞다",
    "kind": "phonics"
   },
   {
    "en": "see",
    "ko": "봐요",
    "kind": "phonics"
   },
   {
    "en": "love",
    "ko": "좋아해요",
    "kind": "phonics"
   },
   {
    "en": "my",
    "ko": "나의",
    "kind": "sight"
   },
   {
    "en": "can",
    "ko": "~할 수 있어요",
    "kind": "sight"
   },
   {
    "en": "play",
    "ko": "놀다",
    "kind": "sight"
   },
   {
    "en": "we",
    "ko": "우리",
    "kind": "sight"
   },
   {
    "en": "big",
    "ko": "크다",
    "kind": "sight"
   }
  ],
  "noEnglishNote": ""
 },
 {
  "id": "2026-12-23",
  "no": 5,
  "weekday": "수",
  "dateLabel": "2026년 12월 23일 수요일",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 바다의 비밀",
    "title": "고래 똥이 바다를 살린다고?",
    "body": "국립울진해양과학관이 12월 22일 어린이·청소년용 책 '고래 똥이 바다를 살린다고?'를 펴냈어요. 고래는 깊은 바다에서 크릴 같은 먹이를 먹고, 수면 가까이에서 똥을 눠요. 이 똥에는 질소와 철 같은 영양분이 들어 있어 식물플랑크톤이 쑥쑥 자라도록 도와준답니다! 식물플랑크톤은 햇빛으로 양분을 만들며 산소를 내놓고, 바다 먹이사슬의 첫 번째 밥이 돼요. 책에는 산호가 하얗게 변하는 까닭과 바다거북이 비닐을 먹이로 착각하는 이야기도 담겼어요.",
    "think": "고래가 없어지면 바다에는 어떤 일이 생길까요?"
   },
   {
    "tag": "뉴스 2 · 로봇 신소재",
    "title": "머리카락 굵기 인공근육, 자기 무게 150배!",
    "body": "서울대 연구팀이 머리카락 굵기만 한 가느다란 인공근육 섬유를 만들었어요. 이 실 한 가닥이 자기 무게의 150배가 넘는 추를 들어 올린답니다! 비결은 실 안에 나란히 넣은 두 길이에요. 하나는 물이 들어가면 풍선처럼 부풀며 힘을 내는 통로이고, 다른 하나는 빛이 지나가는 단단한 심이에요. 물을 넣으면 용수철처럼 오므라들고, 빛이 얼마나 통과했는지 재면 얼마나 움직였는지도 알 수 있어요. 한 번 뽑으면 100m가 넘게 만들어 로봇 팔이나 입는 기기에 쓴대요.",
    "think": "가느다란 인공근육으로 무엇을 움직여 보고 싶나요?"
   },
   {
    "tag": "뉴스 3 · 화성 탐사",
    "title": "25년 화성 지킨 오디세이, 마지막 사진",
    "body": "미국 항공우주국(NASA)의 화성 탐사선 '2001 마스 오디세이'가 12월 7일 25년 임무를 마쳤어요. 2001년 4월 7일 지구를 떠나 그해 10월 화성에 도착한 뒤, 화성 둘레를 110,816바퀴 돌며 150만 장 넘는 사진을 찍었어요. 마지막 사진에는 큐리오시티 로버가 있는 게일 크레이터와 샤프산, 하얀 모래언덕이 담겼어요. 오디세이는 로버와 지구 사이에서 통신을 이어 주는 우체부 역할도 했답니다. 연료가 거의 떨어져 임무를 끝냈지만 탐사선은 계속 화성 궤도를 돌고 있대요.",
    "think": "25년 동안 화성을 돌려면 어떤 준비가 필요할까요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 · 초등 교과 (조선의 하늘 관측)",
    "title": "267년 전 핼리혜성 기록, 세계유산 도전",
    "body": "1759년(영조 35년) 음력 3월 11일 새벽, 조선의 천문 관료 35명이 25일 동안 핼리혜성을 매일 밤 관측했어요. 혜성이 어느 별자리에 있는지, 꼬리 길이와 색은 어떤지 꼼꼼히 적은 기록 '성변측후단자'가 유네스코 세계기록유산에 다시 도전한대요!"
   },
   {
    "tag": "세계사 · 초등 교과 (우주를 바꾼 책)",
    "title": "28년 만에 돌아온 코페르니쿠스 책",
    "body": "1543년 코페르니쿠스가 쓴 『천체의 회전에 관하여』는 지구가 아니라 태양이 우주 가운데에서 행성들이 돈다고 설명했어요. 1998년 도서관에서 도둑맞았던 이 책의 초판본을 28년 만에 영국에서 찾아 12월 18일 폴란드로 돌아왔답니다!"
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "첫소리 / 끝소리 고르기",
    "instruction": "뜻을 보고 빈칸에 들어갈 첫소리나 끝소리 알파벳을 골라 보세요! (어제 배운 N~S 복습)",
    "items": [
     {
      "id": "p1-0",
      "q": "① 밤 ( _ ight ) — 첫소리",
      "options": [
       "n",
       "m",
       "r"
      ],
      "answer": "n",
      "explain": "night(나이트)는 밤! 첫소리 n(느) 소리예요."
     },
     {
      "id": "p1-1",
      "q": "② 돼지 ( _ ig ) — 첫소리",
      "options": [
       "b",
       "p",
       "q"
      ],
      "answer": "p",
      "explain": "pig(피그)는 돼지! 첫소리 p(프) 소리예요."
     },
     {
      "id": "p1-2",
      "q": "③ 여왕 ( _ ueen ) — 첫소리",
      "options": [
       "q",
       "g",
       "k"
      ],
      "answer": "q",
      "explain": "queen(퀸)은 여왕! q는 '큐' 소리예요."
     },
     {
      "id": "p1-3",
      "q": "④ 토끼 ( _ abbit ) — 첫소리",
      "options": [
       "r",
       "l",
       "n"
      ],
      "answer": "r",
      "explain": "rabbit(래빗)은 토끼! 어제 R 소리가 잠깐 헷갈렸지? r은 '르' 소리예요."
     },
     {
      "id": "p1-4",
      "q": "⑤ 해 ( su _ ) — 끝소리",
      "options": [
       "n",
       "m",
       "t"
      ],
      "answer": "n",
      "explain": "sun(선)은 해! 끝소리 n(느) 소리예요."
     },
     {
      "id": "p1-5",
      "q": "⑥ 별 ( sta _ ) — 끝소리",
      "options": [
       "r",
       "n",
       "t"
      ],
      "answer": "r",
      "explain": "star(스타)는 별! 끝소리 r(르) 소리예요."
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "빈 모음 채우기 (a, e, i, o, u)",
    "instruction": "소리 내어 읽고 빈칸에 알맞은 모음을 골라 보세요! ★ net '넷'(e) ≠ nut '넛'(u)",
    "items": [
     {
      "id": "p2-0",
      "q": "① n ___ t  (그물)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "n + e + t = net! '넷' 소리, 그물이에요."
     },
     {
      "id": "p2-1",
      "q": "② n ___ t  (호두)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "n + u + t = nut! 입술을 오므려 '넛' 소리, 호두예요. net(넷)과 꼭 구별해요!"
     },
     {
      "id": "p2-2",
      "q": "③ p ___ n  (펜)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "p + e + n = pen! '펜' 소리예요."
     },
     {
      "id": "p2-3",
      "q": "④ r ___ d  (빨간)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "r + e + d = red! '레드' 소리예요."
     },
     {
      "id": "p2-4",
      "q": "⑤ ___ x  (황소)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "o + x = ox! '옥스' 소리, 황소예요."
     },
     {
      "id": "p2-5",
      "q": "⑥ s ___ n  (해)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "s + u + n = sun! '선' 소리, 해예요."
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "라임(Rhyming) 짝꿍 찾기",
    "instruction": "끝소리가 비슷하게 들리는 짝꿍을 골라 보세요!",
    "items": [
     {
      "id": "p3-0",
      "q": "① nut (호두)와 끝소리가 같은 낱말은?",
      "options": [
       "hut (오두막)",
       "pig (돼지)",
       "red (빨간)"
      ],
      "answer": "hut (오두막)",
      "explain": "nut과 hut은 둘 다 '-ut(엇)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② pig (돼지)와 끝소리가 같은 낱말은?",
      "options": [
       "big (크다)",
       "box (상자)",
       "sun (해)"
      ],
      "answer": "big (크다)",
      "explain": "pig와 big은 둘 다 '-ig(익)' 소리로 끝나요."
     },
     {
      "id": "p3-2",
      "q": "③ red (빨간)와 끝소리가 같은 낱말은?",
      "options": [
       "bed (침대)",
       "run (달리다)",
       "nut (호두)"
      ],
      "answer": "bed (침대)",
      "explain": "red와 bed는 둘 다 '-ed(에드)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ sun (해)와 끝소리가 같은 낱말은?",
      "options": [
       "run (달리다)",
       "big (크다)",
       "box (상자)"
      ],
      "answer": "run (달리다)",
      "explain": "sun과 run은 둘 다 '-un(언)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ ox (황소)와 끝소리가 같은 낱말은?",
      "options": [
       "box (상자)",
       "bed (침대)",
       "hut (오두막)"
      ],
      "answer": "box (상자)",
      "explain": "ox와 box는 둘 다 '-ox(옥스)' 소리로 끝나요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "단어와 뜻 연결하기",
    "instruction": "단어를 소리 내어 읽고 알맞은 뜻을 골라 보세요! see는 '봐요', love는 '좋아해요'예요.",
    "items": [
     {
      "id": "p4-0",
      "q": "① see (씨) — 뜻은 무엇일까요?",
      "options": [
       "봐요",
       "좋아해요",
       "자요"
      ],
      "answer": "봐요",
      "explain": "see(씨)는 '봐요'! 'I see a star.' = 나는 별을 봐요."
     },
     {
      "id": "p4-1",
      "q": "② love (러브) — 뜻은 무엇일까요?",
      "options": [
       "봐요",
       "좋아해요",
       "놀아요"
      ],
      "answer": "좋아해요",
      "explain": "love(러브)는 '좋아해요'! 'I love you.' = 너를 좋아해요. see(봐요)와 헷갈리지 마세요!"
     },
     {
      "id": "p4-2",
      "q": "③ hat (햇) — 뜻은 무엇일까요?",
      "options": [
       "오두막",
       "모자",
       "지도"
      ],
      "answer": "모자",
      "explain": "hat(햇)은 '모자'! hut(헛)은 '오두막'이에요."
     },
     {
      "id": "p4-3",
      "q": "④ rabbit (래빗) — 뜻은 무엇일까요?",
      "options": [
       "토끼",
       "여왕",
       "돼지"
      ],
      "answer": "토끼",
      "explain": "rabbit(래빗)은 '토끼'! 첫소리 R 소리도 다시 한번!"
     },
     {
      "id": "p4-4",
      "q": "⑤ octopus (옥토퍼스) — 뜻은 무엇일까요?",
      "options": [
       "문어",
       "황소",
       "오렌지"
      ],
      "answer": "문어",
      "explain": "octopus(옥토퍼스)는 '문어'! 바다에 사는 여덟 다리 친구예요."
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "go",
    "meaning": "가다",
    "sentence": "I go to bed.",
    "quiz": {
     "id": "sw-0",
     "q": "I ___ to bed.",
     "options": [
      "go",
      "like",
      "up"
     ],
     "answer": "go",
     "explain": "go = 가다. '나는 잠자리에 가요!'"
    }
   },
   {
    "word": "like",
    "meaning": "좋아하다",
    "sentence": "I like red apples.",
    "quiz": {
     "id": "sw-1",
     "q": "I ___ red apples.",
     "options": [
      "like",
      "go",
      "in"
     ],
     "answer": "like",
     "explain": "like = 좋아하다. '나는 빨간 사과를 좋아해요!'"
    }
   },
   {
    "word": "it",
    "meaning": "그것",
    "sentence": "It is my hat.",
    "quiz": {
     "id": "sw-2",
     "q": "___ is my hat.",
     "options": [
      "It",
      "Up",
      "Go"
     ],
     "answer": "It",
     "explain": "it = 그것. '그것은 내 모자예요!'"
    }
   },
   {
    "word": "in",
    "meaning": "~안에",
    "sentence": "The star is in the sky.",
    "quiz": {
     "id": "sw-3",
     "q": "The star is ___ the sky.",
     "options": [
      "in",
      "up",
      "go"
     ],
     "answer": "in",
     "explain": "in = ~안에. '별이 하늘 안에 있어요!'"
    }
   },
   {
    "word": "up",
    "meaning": "위로",
    "sentence": "Look up at the star.",
    "quiz": {
     "id": "sw-4",
     "q": "Look ___ at the star.",
     "options": [
      "up",
      "in",
      "like"
     ],
     "answer": "up",
     "explain": "up = 위로. '별을 올려다보세요!'"
    }
   }
  ],
  "wordBank": [
   {
    "en": "night",
    "ko": "밤",
    "kind": "phonics"
   },
   {
    "en": "pig",
    "ko": "돼지",
    "kind": "phonics"
   },
   {
    "en": "queen",
    "ko": "여왕",
    "kind": "phonics"
   },
   {
    "en": "rabbit",
    "ko": "토끼",
    "kind": "phonics"
   },
   {
    "en": "sun",
    "ko": "해",
    "kind": "phonics"
   },
   {
    "en": "star",
    "ko": "별",
    "kind": "phonics"
   },
   {
    "en": "net",
    "ko": "그물",
    "kind": "phonics"
   },
   {
    "en": "nut",
    "ko": "호두",
    "kind": "phonics"
   },
   {
    "en": "pen",
    "ko": "펜",
    "kind": "phonics"
   },
   {
    "en": "red",
    "ko": "빨간",
    "kind": "phonics"
   },
   {
    "en": "ox",
    "ko": "황소",
    "kind": "phonics"
   },
   {
    "en": "hut",
    "ko": "오두막",
    "kind": "phonics"
   },
   {
    "en": "big",
    "ko": "크다",
    "kind": "phonics"
   },
   {
    "en": "bed",
    "ko": "침대",
    "kind": "phonics"
   },
   {
    "en": "box",
    "ko": "상자",
    "kind": "phonics"
   },
   {
    "en": "run",
    "ko": "달리다",
    "kind": "phonics"
   },
   {
    "en": "see",
    "ko": "봐요",
    "kind": "phonics"
   },
   {
    "en": "love",
    "ko": "좋아해요",
    "kind": "phonics"
   },
   {
    "en": "hat",
    "ko": "모자",
    "kind": "phonics"
   },
   {
    "en": "octopus",
    "ko": "문어",
    "kind": "phonics"
   },
   {
    "en": "go",
    "ko": "가다",
    "kind": "sight"
   },
   {
    "en": "like",
    "ko": "좋아하다",
    "kind": "sight"
   },
   {
    "en": "it",
    "ko": "그것",
    "kind": "sight"
   },
   {
    "en": "in",
    "ko": "~안에",
    "kind": "sight"
   },
   {
    "en": "up",
    "ko": "위로",
    "kind": "sight"
   }
  ],
  "noEnglishNote": ""
 }
,
 {
  "id": "2026-12-24",
  "no": 6,
  "weekday": "목",
  "dateLabel": "2026년 12월 24일 목요일",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 우주 · 슈퍼문",
    "title": "크리스마스이브에 뜨는 슈퍼문!",
    "body": "오늘 12월 24일 밤, 8년 만에 가장 크고 밝은 보름달 '슈퍼문'이 떠요! 달은 지구 둘레를 타원 모양으로 돌기 때문에 가까워질 때도, 멀어질 때도 있어요. 오늘은 달이 약 35만 6천 km까지 가까워져 평소 보름달보다 크기는 약 7%, 밝기는 약 15% 더 커 보여요. 달은 오후 5시 19분에 동쪽 지평선에서 떠서 10분 뒤인 5시 29분에 가장 가깝고 크게 보여요. 다음에 이만큼 가까운 슈퍼문은 2028년 2월에 온대요!",
    "think": "오늘 밤 슈퍼문을 볼 수 있다면 어떤 소원을 빌까요?"
   },
   {
    "tag": "뉴스 2 · 우주 탐사",
    "title": "보이저 1호, 1광일까지 갔다!",
    "body": "1977년에 지구를 떠난 우주선 '보이저 1호'가 인류가 만든 물체 가운데 처음으로 지구에서 '1광일'만큼 먼 곳에 도착했어요. 1광일은 빛이 하루 동안 가는 거리로 약 259억 km나 돼요! 그런데 보이저 1호는 지난달 17일부터 관측 정보를 보내지 못했어요. 신호가 지구에 닿는 데만 하루가 걸려서, 과학자들은 한 달 가까이 차근차근 고쳐 최근 다시 과학 정보를 받았답니다. 원래 5년만 일하려고 만든 우주선이 이제 49년째 성간 공간을 날고 있어요!",
    "think": "보이저 1호에게 지구 소식을 한 줄로 보낸다면?"
   },
   {
    "tag": "뉴스 3 · 동물의 비밀",
    "title": "진짜 사슴도 빛을 낸다고?",
    "body": "크리스마스 이야기의 빨간 코 루돌프는 상상이지만, 진짜 사슴도 빛을 낸대요! 미국 조지아대학교 연구팀이 하얀꼬리사슴 48마리의 털과 샘을 살펴봤어요. 사슴은 반딧불이처럼 스스로 빛을 만드는 게 아니라, 햇빛에 든 눈에 안 보이는 '자외선'을 받아 다른 빛으로 다시 내보내요. 사람 눈에는 잘 안 보여도 사슴에게 잘 보이는 빛이라, 서로 신호를 보내는 데 쓸 수 있다고 해요. 사슴의 빛은 먹이를 많이 먹는 가을에 가장 밝고 겨울에는 어두워진대요. 꼬리와 발가락 사이가 특히 밝았어요!",
    "think": "사슴끼리만 보이는 빛으로 무슨 이야기를 나눌까요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 · 초등 교과 (우리 문화유산)",
    "title": "밤하늘을 보던 돌탑, 첨성대",
    "body": "경주에는 신라 선덕여왕 때 만든 '첨성대'가 있어요. 높이 약 9m로 돌을 27단 쌓고 맨 위에 '井' 모양 돌을 얹었어요. 옛 책에는 '사람이 가운데로 오르내리며 하늘을 관측했다'고 적혀 있어요. 동양에서 가장 오래된 천문대이고 국보랍니다."
   },
   {
    "tag": "세계사 · 초등 교과 (크리스마스 문화)",
    "title": "산타클로스의 진짜 이름, 니콜라오",
    "body": "산타클로스는 4세기 미라(지금의 튀르키예)의 주교 '성 니콜라오'에서 시작됐어요. 가난한 세 자매에게 몰래 금화 자루를 준 이야기가 전해져요. 네덜란드의 '신터클라스'가 미국에서 '산타클로스'가 됐답니다."
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "첫소리 / 끝소리 고르기",
    "instruction": "뜻을 보고 빈칸에 들어갈 첫소리나 끝소리 알파벳을 골라 보세요! (T~Z 새 소리)",
    "items": [
     {
      "id": "p1-0",
      "q": "① 호랑이 ( _ iger ) — 첫소리",
      "options": [
       "t",
       "p",
       "r"
      ],
      "answer": "t",
      "explain": "tiger(타이거)는 호랑이! 첫소리 t(트) 소리예요."
     },
     {
      "id": "p1-1",
      "q": "② 우산 ( _ mbrella ) — 첫소리",
      "options": [
       "u",
       "a",
       "o"
      ],
      "answer": "u",
      "explain": "umbrella(엄브렐러)는 우산! 첫소리 u(어) 소리예요."
     },
     {
      "id": "p1-2",
      "q": "③ 노란색 ( _ ellow ) — 첫소리",
      "options": [
       "y",
       "j",
       "w"
      ],
      "answer": "y",
      "explain": "yellow(옐로)는 노란색! 첫소리 y(이) 소리예요."
     },
     {
      "id": "p1-3",
      "q": "④ 얼룩말 ( _ ebra ) — 첫소리",
      "options": [
       "z",
       "s",
       "x"
      ],
      "answer": "z",
      "explain": "zebra(지브러)는 얼룩말! 첫소리 z(즈) 소리예요."
     },
     {
      "id": "p1-4",
      "q": "⑤ 여우 ( fo _ ) — 끝소리",
      "options": [
       "x",
       "s",
       "n"
      ],
      "answer": "x",
      "explain": "fox(폭스)는 여우! 끝소리 x(엑스) 소리예요."
     },
     {
      "id": "p1-5",
      "q": "⑥ 바이올린 ( _ iolin ) — 첫소리",
      "options": [
       "v",
       "b",
       "f"
      ],
      "answer": "v",
      "explain": "violin(바이올린)은 바이올린! 첫소리 v(브) 소리예요."
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "빈 모음 채우기 (a, e, i, o, u)",
    "instruction": "소리 내어 읽고 빈칸에 알맞은 모음을 골라 보세요! ★ net '넷'(e) ≠ nut '넛'(u) 복습",
    "items": [
     {
      "id": "p2-0",
      "q": "① t ___ ger  (호랑이)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "t + i + ger = tiger! '타이거' 소리, 호랑이예요."
     },
     {
      "id": "p2-1",
      "q": "② b ___ x  (상자)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "b + o + x = box! '박스' 소리, 상자예요."
     },
     {
      "id": "p2-2",
      "q": "③ f ___ x  (여우)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "f + o + x = fox! '폭스' 소리, 여우예요."
     },
     {
      "id": "p2-3",
      "q": "④ w ___ ter  (물)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "w + a + ter = water! '워터' 소리, 물이에요."
     },
     {
      "id": "p2-4",
      "q": "⑤ n ___ t  (그물)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "n + e + t = net! '넷' 소리, 그물이에요. 어제 배운 그물 단어 복습!"
     },
     {
      "id": "p2-5",
      "q": "⑥ n ___ t  (호두)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "n + u + t = nut! 입술을 오므려 '넛' 소리, 호두예요. net(넷)과 꼭 구별해요!"
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "라임(Rhyming) 짝꿍 찾기",
    "instruction": "끝소리가 비슷하게 들리는 짝꿍을 골라 보세요!",
    "items": [
     {
      "id": "p3-0",
      "q": "① fox (여우)와 끝소리가 같은 낱말은?",
      "options": [
       "box (상자)",
       "cat (고양이)",
       "sun (해)"
      ],
      "answer": "box (상자)",
      "explain": "fox와 box는 둘 다 '-ox(옥스)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② hat (모자)와 끝소리가 같은 낱말은?",
      "options": [
       "cat (고양이)",
       "bed (침대)",
       "pig (돼지)"
      ],
      "answer": "cat (고양이)",
      "explain": "hat과 cat은 둘 다 '-at(앳)' 소리로 끝나요. hat은 '햇', hut(오두막)과 헷갈리지 마세요!"
     },
     {
      "id": "p3-2",
      "q": "③ net (그물)와 끝소리가 같은 낱말은?",
      "options": [
       "wet (젖은)",
       "run (달리다)",
       "box (상자)"
      ],
      "answer": "wet (젖은)",
      "explain": "net과 wet은 둘 다 '-et(엣)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ sun (해)와 끝소리가 같은 낱말은?",
      "options": [
       "run (달리다)",
       "three (셋)",
       "wet (젖은)"
      ],
      "answer": "run (달리다)",
      "explain": "sun과 run은 둘 다 '-un(언)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ tree (나무)와 끝소리가 같은 낱말은?",
      "options": [
       "three (셋)",
       "cat (고양이)",
       "fox (여우)"
      ],
      "answer": "three (셋)",
      "explain": "tree와 three는 둘 다 '-ee(이)' 소리로 끝나요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "단어와 뜻 연결하기",
    "instruction": "단어를 소리 내어 읽고 알맞은 뜻을 골라 보세요! rabbit(R)·see vs love·hat/hut 복습",
    "items": [
     {
      "id": "p4-0",
      "q": "① rabbit (래빗) — 뜻은 무엇일까요?",
      "options": [
       "토끼",
       "여우",
       "얼룩말"
      ],
      "answer": "토끼",
      "explain": "rabbit(래빗)은 '토끼'! 어제 R 소리가 잠깐 헷갈렸지? r은 '르' 소리예요."
     },
     {
      "id": "p4-1",
      "q": "② see (씨) — 뜻은 무엇일까요?",
      "options": [
       "봐요",
       "좋아해요",
       "자요"
      ],
      "answer": "봐요",
      "explain": "see(씨)는 '봐요'! 'I see a star.' = 나는 별을 봐요."
     },
     {
      "id": "p4-2",
      "q": "③ love (러브) — 뜻은 무엇일까요?",
      "options": [
       "봐요",
       "좋아해요",
       "놀아요"
      ],
      "answer": "좋아해요",
      "explain": "love(러브)는 '좋아해요'! 'I love you.' = 너를 좋아해요. see(봐요)와 헷갈리지 마세요!"
     },
     {
      "id": "p4-3",
      "q": "④ hut (헛) — 뜻은 무엇일까요?",
      "options": [
       "모자",
       "오두막",
       "우산"
      ],
      "answer": "오두막",
      "explain": "hut(헛)은 '오두막'! hat(햇)은 '모자'예요."
     },
     {
      "id": "p4-4",
      "q": "⑤ tiger (타이거) — 뜻은 무엇일까요?",
      "options": [
       "사자",
       "호랑이",
       "토끼"
      ],
      "answer": "호랑이",
      "explain": "tiger(타이거)는 '호랑이'! 오늘 배운 T 첫소리 단어예요."
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "to",
    "meaning": "~에, ~로",
    "sentence": "I go to school.",
    "quiz": {
     "id": "sw-0",
     "q": "I go ___ school.",
     "options": [
      "to",
      "on",
      "this"
     ],
     "answer": "to",
     "explain": "to = ~에, ~로. '나는 학교에 가요!'"
    }
   },
   {
    "word": "you",
    "meaning": "너, 당신",
    "sentence": "I love you.",
    "quiz": {
     "id": "sw-1",
     "q": "I love ___.",
     "options": [
      "you",
      "to",
      "have"
     ],
     "answer": "you",
     "explain": "you = 너. '나는 너를 좋아해요!' see(봐요)와 love(좋아해요)도 기억나지?"
    }
   },
   {
    "word": "have",
    "meaning": "가지다",
    "sentence": "I have a red hat.",
    "quiz": {
     "id": "sw-2",
     "q": "I ___ a red hat.",
     "options": [
      "have",
      "on",
      "to"
     ],
     "answer": "have",
     "explain": "have = 가지다. '나는 빨간 모자를 가졌어요!'"
    }
   },
   {
    "word": "on",
    "meaning": "~위에",
    "sentence": "The cat is on the bed.",
    "quiz": {
     "id": "sw-3",
     "q": "The cat is ___ the bed.",
     "options": [
      "on",
      "to",
      "you"
     ],
     "answer": "on",
     "explain": "on = ~위에. '고양이가 침대 위에 있어요!'"
    }
   },
   {
    "word": "this",
    "meaning": "이것",
    "sentence": "This is my book.",
    "quiz": {
     "id": "sw-4",
     "q": "___ is my book.",
     "options": [
      "This",
      "On",
      "Have"
     ],
     "answer": "This",
     "explain": "this = 이것. '이것은 내 책이에요!'"
    }
   }
  ],
  "wordBank": [
   {
    "en": "tiger",
    "ko": "호랑이",
    "kind": "phonics"
   },
   {
    "en": "umbrella",
    "ko": "우산",
    "kind": "phonics"
   },
   {
    "en": "yellow",
    "ko": "노란색",
    "kind": "phonics"
   },
   {
    "en": "zebra",
    "ko": "얼룩말",
    "kind": "phonics"
   },
   {
    "en": "fox",
    "ko": "여우",
    "kind": "phonics"
   },
   {
    "en": "violin",
    "ko": "바이올린",
    "kind": "phonics"
   },
   {
    "en": "box",
    "ko": "상자",
    "kind": "phonics"
   },
   {
    "en": "water",
    "ko": "물",
    "kind": "phonics"
   },
   {
    "en": "hat",
    "ko": "모자",
    "kind": "phonics"
   },
   {
    "en": "net",
    "ko": "그물",
    "kind": "phonics"
   },
   {
    "en": "wet",
    "ko": "젖은",
    "kind": "phonics"
   },
   {
    "en": "sun",
    "ko": "해",
    "kind": "phonics"
   },
   {
    "en": "run",
    "ko": "달리다",
    "kind": "phonics"
   },
   {
    "en": "tree",
    "ko": "나무",
    "kind": "phonics"
   },
   {
    "en": "three",
    "ko": "셋",
    "kind": "phonics"
   },
   {
    "en": "rabbit",
    "ko": "토끼",
    "kind": "phonics"
   },
   {
    "en": "see",
    "ko": "봐요",
    "kind": "phonics"
   },
   {
    "en": "love",
    "ko": "좋아해요",
    "kind": "phonics"
   },
   {
    "en": "hut",
    "ko": "오두막",
    "kind": "phonics"
   },
   {
    "en": "to",
    "ko": "~에, ~로",
    "kind": "sight"
   },
   {
    "en": "you",
    "ko": "너, 당신",
    "kind": "sight"
   },
   {
    "en": "have",
    "ko": "가지다",
    "kind": "sight"
   },
   {
    "en": "on",
    "ko": "~위에",
    "kind": "sight"
   },
   {
    "en": "this",
    "ko": "이것",
    "kind": "sight"
   }
  ],
  "noEnglishNote": "",
  "newsQuiz": [
   {
    "q": "오늘 밤 뜨는 보름달은 왜 '슈퍼문'이라고 부를까요?",
    "options": [
     "달이 지구에 아주 가까워서",
     "달이 네모 모양이어서"
    ],
    "answer": 0,
    "explain": "달이 지구에 약 35만 6천 km까지 가까워져서 평소보다 크고 밝게 보여요!"
   },
   {
    "q": "보이저 1호가 지구에서 떨어진 '1광일'은 어떤 거리일까요?",
    "options": [
     "기차가 하루 동안 가는 거리",
     "빛이 하루 동안 가는 거리"
    ],
    "answer": 1,
    "explain": "빛이 하루 동안 가는 거리로, 약 259억 km나 되는 아주 먼 거리예요!"
   },
   {
    "q": "진짜 사슴은 어떤 빛을 받아서 반짝일까요?",
    "options": [
     "눈에 안 보이는 자외선",
     "손전등 파란 불빛"
    ],
    "answer": 0,
    "explain": "햇빛에 든 '자외선'을 받아 다른 빛으로 다시 내보내요. 사슴끼리 신호를 보내는 데 쓸 수 있대요!"
   }
  ],
  "proverb": {
   "text": "천 리 길도 한 걸음부터",
   "meaning": "아주 멀고 큰 일도 작은 첫 걸음부터 시작한다는 뜻이에요.",
   "example": "49년째 날아가는 보이저 1호처럼, 우리도 매일 한 걸음씩!"
  }
 }
,
 {
  "id": "2026-12-25",
  "no": 7,
  "weekday": "금",
  "dateLabel": "2026년 12월 25일 금요일",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 자연 · 크리스마스트리",
    "title": "‘원조 크리스마스트리’ 구상나무, 180년 숲 발견!",
    "body": "산림청이 12월 24일 경북 김천 수도산에서 아주 건강한 구상나무 숲을 새로 찾았어요! 구상나무는 우리나라에만 자라는 고유한 나무로, 크리스마스트리로 세계에서 사랑받아요. 이 숲에는 나이가 약 180년이나 된 나무부터 키 10cm도 안 되는 어린나무까지 1㏊에 약 1800그루나 자라고 있어요. 비결은 바위 위를 덮은 40cm 넘는 두툼한 이끼층이었어요. 산림청은 이곳 19㏊를 보호구역으로 지정했답니다.",
    "think": "오늘 크리스마스트리에 장식할 소원을 하나 적어 본다면?"
   },
   {
    "tag": "뉴스 2 · 동물 · 멸종위기",
    "title": "‘머라이어’와 ‘캐리’, 아프리카펭귄 쌍둥이!",
    "body": "영국 하트퍼드셔 동물원에서 멸종위기에 놓인 아프리카펭귄 새끼 두 마리가 태어났어요. 지난달 30일과 이달 3일 껍질을 깨고 나왔지요. 사육사들은 크리스마스 노래를 부른 가수 머라이어 캐리의 이름을 따서 두 펭귄에게 ‘머라이어’와 ‘캐리’라는 이름을 붙였어요. 지금 몸무게는 736g과 561g이고, 하루에 최대 50g씩 쑥쑥 큰대요. 내년 1월 1일에는 부화했을 때보다 최대 25배, 2월이면 부모 펭귄만큼 자란대요!",
    "think": "두 펭귄에게 크리스마스 선물을 준다면 무엇을 줄까요?"
   },
   {
    "tag": "뉴스 3 · 우주 · 허블",
    "title": "허블, 행성 대기가 별로 빨려가는 모습 처음 봤다!",
    "body": "미국 항공우주국(NASA)의 허블 우주망원경이 지구에서 약 140광년 떨어진 별 ‘DS 투카나에 A’ 둘레를 도는 행성을 관찰했어요. 행성이 별 앞을 지날 때, 행성의 수소 가스가 초속 100~400km라는 빠른 속도로 별 쪽으로 날아가는 것을 처음으로 찾아냈어요. 보통은 별에서 부는 바람에 대기가 바깥으로 밀려나는데, 이 행성은 반대로 별의 자기장에 붙잡혀 빨려 들어간 ‘자기 사이펀’이랍니다. 이 연구는 12월 24일 『네이처 천문학』에 실렸어요.",
    "think": "만약 지구의 대기가 사라진다면 우리 생활은 어떻게 될까요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 · 초등 교과 (우리 문화유산)",
    "title": "조선에 처음 온 크리스마스, 1887년",
    "body": "1884년 서울 정동에서 외국인들이 처음 크리스마스를 지냈어요. 1886년에는 이화학당 학생들이 처음으로 '성탄목'을 받았고, 1887년 12월 25일에는 베델예배당에서 한국 사람들을 위한 첫 성탄절 예배를 드렸답니다."
   },
   {
    "tag": "세계사 · 초등 교과 (평화의 크리스마스)",
    "title": "1914년 크리스마스, 총을 내려놓은 병사들",
    "body": "1914년 제1차 세계대전 중 크리스마스에 독일과 영국 병사들이 참호 밖으로 나와 노래를 부르고 초콜릿과 담배를 나눴어요. 곳곳에서 총을 내려놓은 '크리스마스 휴전'이 일어났지요. 하지만 모든 전선에서 한꺼번에 멈춘 건 아니었대요."
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "첫소리 / 끝소리 고르기",
    "instruction": "뜻을 보고 빈칸에 들어갈 첫소리나 끝소리 알파벳을 골라 보세요! (12/24 배울 T~Z 복습)",
    "items": [
     {
      "id": "p1-0",
      "q": "① 나무 ( _ ree ) — 첫소리",
      "options": [
       "t",
       "p",
       "r"
      ],
      "answer": "t",
      "explain": "tree(트리)는 나무! 첫소리 t(트) 소리예요."
     },
     {
      "id": "p1-1",
      "q": "② 위로 ( _ p ) — 첫소리",
      "options": [
       "u",
       "a",
       "o"
      ],
      "answer": "u",
      "explain": "up(업)은 위로! 첫소리 u(어) 소리예요."
     },
     {
      "id": "p1-2",
      "q": "③ 밴 ( _ an ) — 첫소리",
      "options": [
       "v",
       "b",
       "f"
      ],
      "answer": "v",
      "explain": "van(밴)은 승합차·밴! 첫소리 v(브) 소리예요."
     },
     {
      "id": "p1-3",
      "q": "④ 창문 ( _ indow ) — 첫소리",
      "options": [
       "w",
       "m",
       "n"
      ],
      "answer": "w",
      "explain": "window(윈도우)는 창문! 첫소리 w(우) 소리예요."
     },
     {
      "id": "p1-4",
      "q": "⑤ 상자 ( bo _ ) — 끝소리",
      "options": [
       "x",
       "s",
       "k"
      ],
      "answer": "x",
      "explain": "box(박스)는 상자! 끝소리 x(엑스) 소리예요."
     },
     {
      "id": "p1-5",
      "q": "⑥ 동물원 ( _ oo ) — 첫소리",
      "options": [
       "z",
       "s",
       "j"
      ],
      "answer": "z",
      "explain": "zoo(주)는 동물원! 첫소리 z(즈) 소리예요."
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "빈 모음 채우기 (a, e, i, o, u)",
    "instruction": "소리 내어 읽고 빈칸에 알맞은 모음을 골라 보세요! ★ 12/22 복습 N~S + 오늘 T~Z",
    "items": [
     {
      "id": "p2-0",
      "q": "① b ___ x  (상자)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "b + o + x = box! '박스' 소리, 상자예요."
     },
     {
      "id": "p2-1",
      "q": "② v ___ n  (밴)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "v + a + n = van! '밴' 소리, 승합차예요."
     },
     {
      "id": "p2-2",
      "q": "③ ___ p  (위로)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "u + p = up! '업' 소리, 위로예요."
     },
     {
      "id": "p2-3",
      "q": "④ n ___ ght  (밤)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "n + i + ght = night! '나이트' 소리, 밤이에요. 12/22에 배웠어요!"
     },
     {
      "id": "p2-4",
      "q": "⑤ r ___ d  (빨간)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "r + e + d = red! '레드' 소리, 빨간색이에요."
     },
     {
      "id": "p2-5",
      "q": "⑥ s ___ n  (해)",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "s + u + n = sun! '썬' 소리, 해예요."
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "라임(Rhyming) 짝꿍 찾기",
    "instruction": "끝소리가 비슷하게 들리는 짝꿍을 골라 보세요!",
    "items": [
     {
      "id": "p3-0",
      "q": "① van (밴)과 끝소리가 같은 낱말은?",
      "options": [
       "can (할 수 있다)",
       "fox (여우)",
       "tree (나무)"
      ],
      "answer": "can (할 수 있다)",
      "explain": "van과 can은 둘 다 '-an(앤)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② box (상자)와 끝소리가 같은 낱말은?",
      "options": [
       "fox (여우)",
       "green (초록)",
       "night (밤)"
      ],
      "answer": "fox (여우)",
      "explain": "box와 fox는 둘 다 '-ox(옥스)' 소리로 끝나요."
     },
     {
      "id": "p3-2",
      "q": "③ tree (나무)와 끝소리가 같은 낱말은?",
      "options": [
       "three (셋)",
       "can (할 수 있다)",
       "light (빛)"
      ],
      "answer": "three (셋)",
      "explain": "tree와 three는 둘 다 '-ee(이)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ night (밤)과 끝소리가 같은 낱말은?",
      "options": [
       "light (빛)",
       "queen (여왕)",
       "box (상자)"
      ],
      "answer": "light (빛)",
      "explain": "night와 light는 둘 다 '-ight(아이트)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ queen (여왕)과 끝소리가 같은 낱말은?",
      "options": [
       "green (초록)",
       "tree (나무)",
       "fox (여우)"
      ],
      "answer": "green (초록)",
      "explain": "queen과 green은 둘 다 '-een(인)' 소리로 끝나요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "단어와 뜻 연결하기",
    "instruction": "단어를 소리 내어 읽고 알맞은 뜻을 골라 보세요! (12/22 see 복습 + T~Z)",
    "items": [
     {
      "id": "p4-0",
      "q": "① tree (트리) — 뜻은 무엇일까요?",
      "options": [
       "나무",
       "창문",
       "상자"
      ],
      "answer": "나무",
      "explain": "tree(트리)는 '나무'! 오늘 기사에 나온 구상나무도 tree예요."
     },
     {
      "id": "p4-1",
      "q": "② window (윈도우) — 뜻은 무엇일까요?",
      "options": [
       "창문",
       "문",
       "지붕"
      ],
      "answer": "창문",
      "explain": "window(윈도우)는 '창문'! 12/24 그림책에 나온 낱말이에요."
     },
     {
      "id": "p4-2",
      "q": "③ box (박스) — 뜻은 무엇일까요?",
      "options": [
       "상자",
       "우산",
       "모자"
      ],
      "answer": "상자",
      "explain": "box(박스)는 '상자'! 'A red box is under the tree.'"
     },
     {
      "id": "p4-3",
      "q": "④ zoo (주) — 뜻은 무엇일까요?",
      "options": [
       "동물원",
       "공원",
       "병원"
      ],
      "answer": "동물원",
      "explain": "zoo(주)는 '동물원'! z 첫소리 단어예요."
     },
     {
      "id": "p4-4",
      "q": "⑤ see (씨) — 뜻은 무엇일까요?",
      "options": [
       "봐요",
       "좋아해요",
       "자요"
      ],
      "answer": "봐요",
      "explain": "see(씨)는 '봐요'! 12/22에 배운 see vs love 복습이에요."
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "a",
    "meaning": "하나의, 한",
    "sentence": "I see a yellow star.",
    "quiz": {
     "id": "sw-0",
     "q": "I see ___ yellow star.",
     "options": [
      "a",
      "at",
      "me"
     ],
     "answer": "a",
     "explain": "a = 하나의, 한. '나는 노란 별 하나를 봐요!'"
    }
   },
   {
    "word": "at",
    "meaning": "~에, ~에서",
    "sentence": "Look at the big tree.",
    "quiz": {
     "id": "sw-1",
     "q": "Look ___ the big tree.",
     "options": [
      "at",
      "with",
      "a"
     ],
     "answer": "at",
     "explain": "at = ~을(를) 향해. '큰 나무를 봐요!'"
    }
   },
   {
    "word": "me",
    "meaning": "나에게",
    "sentence": "Give me a red box.",
    "quiz": {
     "id": "sw-2",
     "q": "Give ___ a red box.",
     "options": [
      "me",
      "what",
      "at"
     ],
     "answer": "me",
     "explain": "me = 나에게. '나에게 빨간 상자를 줘!'"
    }
   },
   {
    "word": "with",
    "meaning": "~와 함께",
    "sentence": "I sing with my family.",
    "quiz": {
     "id": "sw-3",
     "q": "I sing ___ my family.",
     "options": [
      "with",
      "me",
      "a"
     ],
     "answer": "with",
     "explain": "with = ~와 함께. '나는 가족과 함께 노래해요!'"
    }
   },
   {
    "word": "what",
    "meaning": "무엇",
    "sentence": "What is in the box?",
    "quiz": {
     "id": "sw-4",
     "q": "___ is in the box?",
     "options": [
      "What",
      "With",
      "Me"
     ],
     "answer": "What",
     "explain": "what = 무엇. '상자 안에 무엇이 있니?'"
    }
   }
  ],
  "wordBank": [
   {
    "en": "tree",
    "ko": "나무",
    "kind": "phonics"
   },
   {
    "en": "up",
    "ko": "위로",
    "kind": "phonics"
   },
   {
    "en": "van",
    "ko": "밴",
    "kind": "phonics"
   },
   {
    "en": "window",
    "ko": "창문",
    "kind": "phonics"
   },
   {
    "en": "box",
    "ko": "상자",
    "kind": "phonics"
   },
   {
    "en": "yellow",
    "ko": "노란색",
    "kind": "phonics"
   },
   {
    "en": "zoo",
    "ko": "동물원",
    "kind": "phonics"
   },
   {
    "en": "fox",
    "ko": "여우",
    "kind": "phonics"
   },
   {
    "en": "three",
    "ko": "셋",
    "kind": "phonics"
   },
   {
    "en": "green",
    "ko": "초록",
    "kind": "phonics"
   },
   {
    "en": "can",
    "ko": "할 수 있다",
    "kind": "phonics"
   },
   {
    "en": "night",
    "ko": "밤",
    "kind": "phonics"
   },
   {
    "en": "light",
    "ko": "빛",
    "kind": "phonics"
   },
   {
    "en": "queen",
    "ko": "여왕",
    "kind": "phonics"
   },
   {
    "en": "sun",
    "ko": "해",
    "kind": "phonics"
   },
   {
    "en": "red",
    "ko": "빨간",
    "kind": "phonics"
   },
   {
    "en": "see",
    "ko": "봐요",
    "kind": "phonics"
   },
   {
    "en": "love",
    "ko": "좋아해요",
    "kind": "phonics"
   },
   {
    "en": "a",
    "ko": "하나의, 한",
    "kind": "sight"
   },
   {
    "en": "at",
    "ko": "~에, ~에서",
    "kind": "sight"
   },
   {
    "en": "me",
    "ko": "나에게",
    "kind": "sight"
   },
   {
    "en": "with",
    "ko": "~와 함께",
    "kind": "sight"
   },
   {
    "en": "what",
    "ko": "무엇",
    "kind": "sight"
   }
  ],
  "noEnglishNote": "",
  "newsQuiz": [
   {
    "q": "산림청이 12월 24일 경북 김천 수도산에서 새로 찾은, '원조 크리스마스트리'라고 불리는 나무는 무엇일까요?",
    "options": [
     "구상나무",
     "바나나 나무"
    ],
    "answer": 0,
    "explain": "우리나라에만 자라는 구상나무예요! 가장 오래된 나무의 나이가 약 180년이나 됐어요."
   },
   {
    "q": "영국 동물원에서 태어난 아프리카펭귄 새끼 두 마리의 이름 '머라이어'와 '캐리'는 어디서 따온 이름일까요?",
    "options": [
     "크리스마스 노래를 부른 가수 이름",
     "눈처럼 하얗다는 뜻"
    ],
    "answer": 0,
    "explain": "크리스마스 캐럴 'All I Want for Christmas Is You'를 부른 머라이어 캐리의 이름을 따서 지었어요."
   },
   {
    "q": "허블 망원경이 본 행성의 수소 가스는 어느 쪽으로 날아가고 있었을까요?",
    "options": [
     "별을 향해서",
     "우주 저 멀리 반대쪽으로"
    ],
    "answer": 0,
    "explain": "보통은 별바람에 바깥으로 밀려나는데, 이 행성은 별의 자기장에 붙잡혀 별 쪽으로 초속 100~400km로 빨려 들어갔어요."
   }
  ],
  "proverb": {
   "text": "티끌 모아 태산",
   "meaning": "작은 것도 하나하나 모으면 아주 커진다는 뜻이에요.",
   "example": "1㏊에 1800그루나 되는 어린 구상나무가 모여 180년 된 숲이 됐어요. 정말 티끌 모아 태산이죠!"
  }
 }
];
