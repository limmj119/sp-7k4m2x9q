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
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter!",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ oon  (first sound)",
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
      "q": "② _ un  (first sound)",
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
      "q": "③ _ at  (first sound)",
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
      "q": "④ _ og  (first sound)",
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
      "q": "⑤ _ ish  (first sound)",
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
      "q": "⑥ _ at  (first sound)",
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
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊, listen to the word, and pick the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① c  ___  t",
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
      "q": "② b  ___  d",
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
      "q": "③ p  ___  g",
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
      "q": "④ d  ___  g",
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
      "q": "⑤ s  ___  n",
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
      "q": "⑥ h  ___  t",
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
    "title": "Rhyming Pairs",
    "instruction": "Pick the word that rhymes!",
    "items": [
     {
      "id": "p3-0",
      "q": "① Which word rhymes with cat?",
      "options": [
       "bat",
       "red",
       "big"
      ],
      "answer": "bat",
      "explain": "cat과 bat는 둘 다 '-at(앳)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② Which word rhymes with bed?",
      "options": [
       "red",
       "run",
       "mat"
      ],
      "answer": "red",
      "explain": "bed와 red는 둘 다 '-ed(엣)' 소리로 끝나요."
     },
     {
      "id": "p3-2",
      "q": "③ Which word rhymes with pig?",
      "options": [
       "big",
       "run",
       "mat"
      ],
      "answer": "big",
      "explain": "pig와 big은 둘 다 '-ig(잇)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ Which word rhymes with sun?",
      "options": [
       "run",
       "bat",
       "red"
      ],
      "answer": "run",
      "explain": "sun과 run은 둘 다 '-un(언)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ Which word rhymes with hat?",
      "options": [
       "mat",
       "big",
       "red"
      ],
      "answer": "mat",
      "explain": "hat과 mat는 둘 다 '-at(앳)' 소리로 끝나요. bat는 cat의 짝이라서 hat은 mat와 짝꿍!"
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Match",
    "instruction": "Read the English word and choose the matching meaning!",
    "items": [
     {
      "id": "p4-0",
      "q": "① moon — What does it mean?",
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
      "q": "② sun — What does it mean?",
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
      "q": "③ cat — What does it mean?",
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
      "q": "④ red — What does it mean?",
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
      "q": "⑤ big — What does it mean?",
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
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter!",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ ap  (first sound)",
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
      "q": "② he _  (ending sound)",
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
      "q": "③ _ am  (first sound)",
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
      "q": "④ cu _  (ending sound)",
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
      "q": "⑤ _ oat  (first sound)",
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
      "q": "⑥ fo _  (ending sound)",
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
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊, listen to the word, and pick the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① h ___ t",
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
      "q": "② h ___ t",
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
      "q": "③ b ___ g",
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
      "q": "④ p ___ n",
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
      "q": "⑤ s ___ x",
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
      "q": "⑥ b ___ x",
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
    "title": "Rhyming Pairs",
    "instruction": "Pick the word that rhymes!",
    "items": [
     {
      "id": "p3-0",
      "q": "① Which word rhymes with map?",
      "options": [
       "cap",
       "pen",
       "mix"
      ],
      "answer": "cap",
      "explain": "map과 cap은 둘 다 '-ap(앱)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② Which word rhymes with hen?",
      "options": [
       "cap",
       "pen",
       "fox"
      ],
      "answer": "pen",
      "explain": "hen과 pen은 둘 다 '-en(엔)' 소리로 끝나요."
     },
     {
      "id": "p3-2",
      "q": "③ Which word rhymes with six?",
      "options": [
       "mix",
       "pup",
       "pen"
      ],
      "answer": "mix",
      "explain": "six와 mix는 둘 다 '-ix(익스)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ Which word rhymes with box?",
      "options": [
       "fox",
       "cap",
       "pup"
      ],
      "answer": "fox",
      "explain": "box와 fox는 둘 다 '-ox(옥스)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ Which word rhymes with cup?",
      "options": [
       "pup",
       "mix",
       "pen"
      ],
      "answer": "pup",
      "explain": "cup과 pup은 둘 다 '-up(업)' 소리로 끝나요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Match",
    "instruction": "Read the English word and choose the matching meaning!",
    "items": [
     {
      "id": "p4-0",
      "q": "① see — What does it mean?",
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
      "q": "② love — What does it mean?",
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
      "q": "③ hat — What does it mean?",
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
      "q": "④ hut — What does it mean?",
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
      "q": "⑤ map — What does it mean?",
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
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter!",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ ight  (first sound)",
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
      "q": "② _ ig  (first sound)",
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
      "q": "③ _ ueen  (first sound)",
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
      "q": "④ _ abbit  (first sound)",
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
      "q": "⑤ su _  (ending sound)",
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
      "q": "⑥ sta _  (ending sound)",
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
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊, listen to the word, and pick the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① n ___ t",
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
      "q": "② n ___ t",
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
      "q": "③ p ___ n",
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
      "q": "④ r ___ d",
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
      "q": "⑤ ___ x",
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
      "q": "⑥ s ___ n",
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
    "title": "Rhyming Pairs",
    "instruction": "Pick the word that rhymes!",
    "items": [
     {
      "id": "p3-0",
      "q": "① Which word rhymes with nut?",
      "options": [
       "hut",
       "pig",
       "red"
      ],
      "answer": "hut",
      "explain": "nut과 hut은 둘 다 '-ut(엇)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② Which word rhymes with pig?",
      "options": [
       "big",
       "box",
       "sun"
      ],
      "answer": "big",
      "explain": "pig와 big은 둘 다 '-ig(익)' 소리로 끝나요."
     },
     {
      "id": "p3-2",
      "q": "③ Which word rhymes with red?",
      "options": [
       "bed",
       "run",
       "nut"
      ],
      "answer": "bed",
      "explain": "red와 bed는 둘 다 '-ed(에드)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ Which word rhymes with sun?",
      "options": [
       "run",
       "big",
       "box"
      ],
      "answer": "run",
      "explain": "sun과 run은 둘 다 '-un(언)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ Which word rhymes with ox?",
      "options": [
       "box",
       "bed",
       "hut"
      ],
      "answer": "box",
      "explain": "ox와 box는 둘 다 '-ox(옥스)' 소리로 끝나요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Match",
    "instruction": "Read the English word and choose the matching meaning!",
    "items": [
     {
      "id": "p4-0",
      "q": "① see — What does it mean?",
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
      "q": "② love — What does it mean?",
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
      "q": "③ hat — What does it mean?",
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
      "q": "④ rabbit — What does it mean?",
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
      "q": "⑤ octopus — What does it mean?",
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
 },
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
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter!",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ iger  (first sound)",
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
      "q": "② _ mbrella  (first sound)",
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
      "q": "③ _ ellow  (first sound)",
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
      "q": "④ _ ebra  (first sound)",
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
      "q": "⑤ fo _  (ending sound)",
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
      "q": "⑥ _ iolin  (first sound)",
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
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊, listen to the word, and pick the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① t ___ ger",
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
      "q": "② b ___ x",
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
      "q": "③ f ___ x",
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
      "q": "④ w ___ ter",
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
      "q": "⑤ n ___ t",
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
      "q": "⑥ n ___ t",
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
    "title": "Rhyming Pairs",
    "instruction": "Pick the word that rhymes!",
    "items": [
     {
      "id": "p3-0",
      "q": "① Which word rhymes with fox?",
      "options": [
       "box",
       "cat",
       "sun"
      ],
      "answer": "box",
      "explain": "fox와 box는 둘 다 '-ox(옥스)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② Which word rhymes with hat?",
      "options": [
       "cat",
       "bed",
       "pig"
      ],
      "answer": "cat",
      "explain": "hat과 cat은 둘 다 '-at(앳)' 소리로 끝나요. hat은 '햇', hut(오두막)과 헷갈리지 마세요!"
     },
     {
      "id": "p3-2",
      "q": "③ Which word rhymes with net?",
      "options": [
       "wet",
       "run",
       "box"
      ],
      "answer": "wet",
      "explain": "net과 wet은 둘 다 '-et(엣)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ Which word rhymes with sun?",
      "options": [
       "run",
       "three",
       "wet"
      ],
      "answer": "run",
      "explain": "sun과 run은 둘 다 '-un(언)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ Which word rhymes with tree?",
      "options": [
       "three",
       "cat",
       "fox"
      ],
      "answer": "three",
      "explain": "tree와 three는 둘 다 '-ee(이)' 소리로 끝나요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Match",
    "instruction": "Read the English word and choose the matching meaning!",
    "items": [
     {
      "id": "p4-0",
      "q": "① rabbit — What does it mean?",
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
      "q": "② see — What does it mean?",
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
      "q": "③ love — What does it mean?",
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
      "q": "④ hut — What does it mean?",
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
      "q": "⑤ tiger — What does it mean?",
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
 },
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
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter!",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ ree  (first sound)",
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
      "q": "② _ p  (first sound)",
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
      "q": "③ _ an  (first sound)",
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
      "q": "④ _ indow  (first sound)",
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
      "q": "⑤ bo _  (ending sound)",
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
      "q": "⑥ _ oo  (first sound)",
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
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊, listen to the word, and pick the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① b ___ x",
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
      "q": "② v ___ n",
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
      "q": "③ ___ p",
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
      "q": "④ n ___ ght",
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
      "q": "⑤ r ___ d",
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
      "q": "⑥ s ___ n",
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
    "title": "Rhyming Pairs",
    "instruction": "Pick the word that rhymes!",
    "items": [
     {
      "id": "p3-0",
      "q": "① Which word rhymes with van?",
      "options": [
       "can",
       "fox",
       "tree"
      ],
      "answer": "can",
      "explain": "van과 can은 둘 다 '-an(앤)' 소리로 끝나요. 라임 짝꿍!"
     },
     {
      "id": "p3-1",
      "q": "② Which word rhymes with box?",
      "options": [
       "fox",
       "green",
       "night"
      ],
      "answer": "fox",
      "explain": "box와 fox는 둘 다 '-ox(옥스)' 소리로 끝나요."
     },
     {
      "id": "p3-2",
      "q": "③ Which word rhymes with tree?",
      "options": [
       "three",
       "can",
       "light"
      ],
      "answer": "three",
      "explain": "tree와 three는 둘 다 '-ee(이)' 소리로 끝나요."
     },
     {
      "id": "p3-3",
      "q": "④ Which word rhymes with night?",
      "options": [
       "light",
       "queen",
       "box"
      ],
      "answer": "light",
      "explain": "night와 light는 둘 다 '-ight(아이트)' 소리로 끝나요."
     },
     {
      "id": "p3-4",
      "q": "⑤ Which word rhymes with queen?",
      "options": [
       "green",
       "tree",
       "fox"
      ],
      "answer": "green",
      "explain": "queen과 green은 둘 다 '-een(인)' 소리로 끝나요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Match",
    "instruction": "Read the English word and choose the matching meaning!",
    "items": [
     {
      "id": "p4-0",
      "q": "① tree — What does it mean?",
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
      "q": "② window — What does it mean?",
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
      "q": "③ box — What does it mean?",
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
      "q": "④ zoo — What does it mean?",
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
      "q": "⑤ see — What does it mean?",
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
 },
 {
  "id": "2026-12-28",
  "no": 8,
  "weekday": "월",
  "dateLabel": "2026년 12월 28일 (월)",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 우주 · NASA 탐사선",
    "title": "초승달 지구 바다, 햇빛이 반짝!",
    "body": "NASA의 우주 탐사선 ‘오시리스-아펙스’가 지구에서 약 1,600만 km 떨어진 곳에서 지구를 찍었어요. 지구가 초승달처럼 한쪽만 밝게 보일 때, 바다에 부딪힌 햇빛이 거울처럼 반사돼 반짝이는 모습을 포착했답니다! 이 연구는 12월 16일 유명한 과학책 〈네이처〉에 실렸어요. 멀리 있는 외계 행성에도 바다가 있는지 찾을 수 있는 멋진 힌트가 돼요.",
    "think": "생각해 봐요: 햇빛이 쨍쨍한 낮과 구름 낀 날 중, 바다는 언제 더 반짝일까요?"
   },
   {
    "tag": "뉴스 2 · 동물 · 신기한 몸",
    "title": "오징어는 온몸으로 물결을 느껴요!",
    "body": "우리 귀 속에는 소리를 듣는 아주 작은 털 다발 ‘유모세포’가 있어요. 그런데 과학자들이 아메리카창꼴뚜기를 3차원 현미경으로 자세히 봤더니, 머리와 팔뿐만 아니라 몸통에도 유모세포가 잔뜩 퍼져 있었어요! 몸통 털 다발은 머리보다 5분의 1이나 작지만, 물결이 어디서 오는지 온몸으로 느껴요. 사람 귀 건강을 연구하는 데도 큰 도움이 된대요.",
    "think": "생각해 봐요: 온몸으로 물결을 느낄 수 있다면 바다에서 어떤 점이 좋을까요?"
   },
   {
    "tag": "뉴스 3 · 환경 · 우리 바다",
    "title": "우리 바다 보호생물 95종으로 늘었어요!",
    "body": "해양수산부가 2027년 1월 1일부터 우리 바다에서 꼭 지켜야 할 ‘해양보호생물’ 4종을 새로 더해요. 이름은 분홍염주마디풀, 돌묵상어, 붉은갯도요, 붉은어깨도요예요! 이제 모두 91종에서 95종으로 늘어나요. 보호생물은 잡거나 해치면 안 돼요. 2030년에는 120종까지 늘려서 소중한 바다 친구들을 지킬 계획이에요.",
    "think": "생각해 봐요: 갯벌을 쉬어 가는 철새를 위해 우리가 할 수 있는 일은 무엇일까요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 한 컷 · 12월 28일",
    "title": "나석주 의사의 용기(1926)",
    "body": "1926년 12월 28일, 독립운동가 나석주 의사가 우리 땅과 재산을 빼앗던 동양척식주식회사에 맞서 용감하게 나섰어요. 나라의 자유를 지키려 애쓴 마음을 기억해요."
   },
   {
    "tag": "세계사 한 컷 · 12월 28일",
    "title": "첫 영화 상영(1895)",
    "body": "1895년 12월 28일, 프랑스 파리에서 뤼미에르 형제가 세계 최초로 사람들에게 ‘영화’를 보여 줬어요. 기차가 화면에 다가오자 관객들이 깜짝 놀랐대요!"
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter!",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ ish  (first sound)",
      "options": [
       "f",
       "b",
       "p"
      ],
      "answer": "f",
      "explain": "fish(피시)는 물고기! 첫소리 f(프) 소리예요."
     },
     {
      "id": "p1-1",
      "q": "② _ ater  (first sound)",
      "options": [
       "w",
       "m",
       "n"
      ],
      "answer": "w",
      "explain": "water(워터)는 물! 첫소리 w(우) 소리예요."
     },
     {
      "id": "p1-2",
      "q": "③ _ ight  (first sound)",
      "options": [
       "l",
       "r",
       "t"
      ],
      "answer": "l",
      "explain": "light(라이트)는 빛! 첫소리 l(을) 소리예요."
     },
     {
      "id": "p1-3",
      "q": "④ _ tar  (first sound)",
      "options": [
       "s",
       "c",
       "f"
      ],
      "answer": "s",
      "explain": "star(스타)는 별! 첫소리 s(스) 소리예요."
     },
     {
      "id": "p1-4",
      "q": "⑤ cu _  (ending sound)",
      "options": [
       "p",
       "b",
       "d"
      ],
      "answer": "p",
      "explain": "cup(컵)은 컵! 끝소리 p(프) 소리예요."
     },
     {
      "id": "p1-5",
      "q": "⑥ ne _  (ending sound)",
      "options": [
       "t",
       "n",
       "m"
      ],
      "answer": "t",
      "explain": "net(넷)은 그물! 끝소리 t(트) 소리예요."
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊 and choose the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① f ___ sh",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "f + i + sh = fish! 물고기예요."
     },
     {
      "id": "p2-1",
      "q": "② w ___ t",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "w + e + t = wet! 젖은 거예요."
     },
     {
      "id": "p2-2",
      "q": "③ c ___ p",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "c + u + p = cup! 컵이에요."
     },
     {
      "id": "p2-3",
      "q": "④ m ___ p",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "m + a + p = map! 지도예요."
     },
     {
      "id": "p2-4",
      "q": "⑤ s ___ x",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "s + i + x = six! 숫자 6이에요."
     },
     {
      "id": "p2-5",
      "q": "⑥ f ___ x",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "f + o + x = fox! 여우예요."
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "Rhyming Pairs",
    "instruction": "Tap 🔊 and pick the word with the same ending sound!",
    "items": [
     {
      "id": "p3-0",
      "q": "① Which word rhymes with fish?",
      "options": [
       "wish",
       "sun",
       "cup"
      ],
      "answer": "wish",
      "explain": "fish와 wish는 둘 다 '-ish(이시)' 소리로 끝나요!"
     },
     {
      "id": "p3-1",
      "q": "② Which word rhymes with sun?",
      "options": [
       "run",
       "map",
       "six"
      ],
      "answer": "run",
      "explain": "sun과 run은 둘 다 '-un(언)' 소리로 끝나요!"
     },
     {
      "id": "p3-2",
      "q": "③ Which word rhymes with wet?",
      "options": [
       "net",
       "fox",
       "dog"
      ],
      "answer": "net",
      "explain": "wet과 net은 둘 다 '-et(엣)' 소리로 끝나요!"
     },
     {
      "id": "p3-3",
      "q": "④ Which word rhymes with map?",
      "options": [
       "cap",
       "bed",
       "nut"
      ],
      "answer": "cap",
      "explain": "map과 cap은 둘 다 '-ap(앱)' 소리로 끝나요!"
     },
     {
      "id": "p3-4",
      "q": "⑤ Which word rhymes with six?",
      "options": [
       "mix",
       "bag",
       "top"
      ],
      "answer": "mix",
      "explain": "six와 mix는 둘 다 '-ix(익스)' 소리로 끝나요!"
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Match",
    "instruction": "Tap 🔊, read the English word, and match its meaning!",
    "items": [
     {
      "id": "p4-0",
      "q": "① water — What does it mean?",
      "options": [
       "물",
       "별",
       "달"
      ],
      "answer": "물",
      "explain": "water(워터)는 '물'! 오늘 바다 기사에도 물이 나와요."
     },
     {
      "id": "p4-1",
      "q": "② fish — What does it mean?",
      "options": [
       "물고기",
       "빛",
       "컵"
      ],
      "answer": "물고기",
      "explain": "fish(피시)는 '물고기'!"
     },
     {
      "id": "p4-2",
      "q": "③ light — What does it mean?",
      "options": [
       "빛",
       "지도",
       "그물"
      ],
      "answer": "빛",
      "explain": "light(라이트)는 '빛'! 바다에 반짝이는 햇빛도 light예요."
     },
     {
      "id": "p4-3",
      "q": "④ moon — What does it mean?",
      "options": [
       "달",
       "여우",
       "물고기"
      ],
      "answer": "달",
      "explain": "moon(문)은 '달'! 초승달 모양 지구 기사 기억나죠?"
     },
     {
      "id": "p4-4",
      "q": "⑤ star — What does it mean?",
      "options": [
       "별",
       "물",
       "빛"
      ],
      "answer": "별",
      "explain": "star(스타)는 '별'! 밤하늘에서 반짝여요."
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "he",
    "meaning": "그는",
    "sentence": "He sees a big fish.",
    "quiz": {
     "id": "sw-0",
     "q": "___ sees a big fish.",
     "options": [
      "he",
      "she",
      "do"
     ],
     "answer": "he",
     "explain": "he = 그는. '그는 큰 물고기를 봐요!'"
    }
   },
   {
    "word": "she",
    "meaning": "그녀는",
    "sentence": "She has a red cup.",
    "quiz": {
     "id": "sw-1",
     "q": "___ has a red cup.",
     "options": [
      "she",
      "for",
      "are"
     ],
     "answer": "she",
     "explain": "she = 그녀는. '그녀는 빨간 컵을 가지고 있어요!'"
    }
   },
   {
    "word": "for",
    "meaning": "~을 위해",
    "sentence": "This light is for me.",
    "quiz": {
     "id": "sw-2",
     "q": "This light is ___ me.",
     "options": [
      "for",
      "he",
      "do"
     ],
     "answer": "for",
     "explain": "for = ~을 위해. '이 빛은 나를 위한 거예요!'"
    }
   },
   {
    "word": "are",
    "meaning": "~이다/있다",
    "sentence": "We are at the zoo.",
    "quiz": {
     "id": "sw-3",
     "q": "We ___ at the zoo.",
     "options": [
      "are",
      "she",
      "for"
     ],
     "answer": "are",
     "explain": "are = ~이다/있다. '우리는 동물원에 있어요!'"
    }
   },
   {
    "word": "do",
    "meaning": "하다/~하니?",
    "sentence": "Do you see the star?",
    "quiz": {
     "id": "sw-4",
     "q": "___ you see the star?",
     "options": [
      "do",
      "are",
      "he"
     ],
     "answer": "do",
     "explain": "do = 하다/~하니?. '별이 보이니?'"
    }
   }
  ],
  "wordBank": [
   {
    "en": "fish",
    "ko": "물고기",
    "kind": "phonics"
   },
   {
    "en": "water",
    "ko": "물",
    "kind": "phonics"
   },
   {
    "en": "light",
    "ko": "빛",
    "kind": "phonics"
   },
   {
    "en": "star",
    "ko": "별",
    "kind": "phonics"
   },
   {
    "en": "moon",
    "ko": "달",
    "kind": "phonics"
   },
   {
    "en": "cup",
    "ko": "컵",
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
    "en": "map",
    "ko": "지도",
    "kind": "phonics"
   },
   {
    "en": "six",
    "ko": "6(여섯)",
    "kind": "phonics"
   },
   {
    "en": "fox",
    "ko": "여우",
    "kind": "phonics"
   },
   {
    "en": "he",
    "ko": "그는",
    "kind": "sight"
   },
   {
    "en": "she",
    "ko": "그녀는",
    "kind": "sight"
   },
   {
    "en": "for",
    "ko": "~을 위해",
    "kind": "sight"
   },
   {
    "en": "are",
    "ko": "~이다/있다",
    "kind": "sight"
   },
   {
    "en": "do",
    "ko": "하다/~하니?",
    "kind": "sight"
   }
  ],
  "noEnglishNote": "",
  "newsQuiz": [
   {
    "q": "NASA 탐사선 오시리스-아펙스가 우주에서 찍은 지구 바다의 무엇을 포착했나요?",
    "options": [
     "햇빛의 반짝임",
     "얼음 눈사람"
    ],
    "answer": 0,
    "explain": "지구가 초승달처럼 보일 때 바다에 부딪힌 햇빛이 거울처럼 반사돼 반짝이는 모습을 포착했어요!"
   },
   {
    "q": "아메리카창꼴뚜기의 유모세포(감각세포)는 어디까지 퍼져 있었나요?",
    "options": [
     "꼬리지느러미 끝만",
     "머리와 팔, 몸통까지 온몸"
    ],
    "answer": 1,
    "explain": "과학자들이 3차원 현미경으로 살펴보니 머리와 팔뿐만 아니라 몸통까지 온몸에 유모세포가 있었어요!"
   },
   {
    "q": "2027년 1월 1일부터 우리나라 해양보호생물은 모두 몇 종이 되나요?",
    "options": [
     "95종",
     "50종"
    ],
    "answer": 0,
    "explain": "기존 91종에 4종(분홍염주마디풀·돌묵상어·붉은갯도요·붉은어깨도요)이 더해져 총 95종이 돼요!"
   }
  ],
  "proverb": {
   "text": "작은 고추가 맵다",
   "meaning": "몸집이 작아도 아주 똑똑하거나 대단한 힘을 가졌다는 뜻이에요.",
   "example": "오징어의 몸통 털 다발은 2.8㎛로 아주 작지만 물결을 똑똑하게 느껴요. 정말 작은 고추가 맵죠!"
  }
 },
 {
  "id": "2026-12-29",
  "no": 9,
  "weekday": "화",
  "dateLabel": "2026년 12월 29일 (화)",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 우주 · 우주항공청",
    "title": "우주에서 오는 ‘전자 비’를 미리 알려요!",
    "body": "12월 28일부터 우주항공청이 ‘고에너지 전자 경보서비스’를 시작했어요. 태양풍이 지구 자기장과 부딪히면 지구를 둘러싼 방사선대의 전자가 빛처럼 빨라지거든요. 이 전자는 위성 껍데기를 뚫고 들어가 부품을 망가뜨리거나 방전을 일으켜요. 그래서 높이 약 3만 6천 km의 정지궤도 위성이 특히 위험해요. 전자가 1,000pfu보다 많은 날씨가 15분 넘게 이어지면 휴대전화 문자로 경보를 보내 줘요!",
    "think": "생각해 봐요: 일기예보를 미리 보고 우산을 챙기듯, 우주 날씨 경보가 있으면 무엇이 좋을까요?"
   },
   {
    "tag": "뉴스 2 · 생태 · 기후변화",
    "title": "봄 알리던 도롱뇽, 12월에 알을 낳았어요!",
    "body": "보통 2월 초에 알을 낳는 고리도롱뇽이 올해는 12월 20일쯤, 추위가 이어지는 부산 금정산 금강공원 연못에 알을 낳았어요. 최근 10년 관측 중 가장 빠른 거예요! 전문가들은 계속 오르는 기온과 많은 겨울비를 원인으로 봐요. 그런데 연못에 얼음이 얼 만큼 추우면 알이 얼었다 녹았다를 반복해 죽을 수 있고, 깨어난 새끼도 겨울엔 먹이인 미생물이 적어요.",
    "think": "생각해 봐요: 도롱뇽이 너무 일찍 알을 낳으면 왜 위험할까요?"
   },
   {
    "tag": "뉴스 3 · 해양 · 생체모방",
    "title": "참조기 소리로 바닷속 비밀 통신!",
    "body": "겨울 제철 생선 참조기는 ‘뚝뚝’ 일정한 간격으로 짧은 소리를 내요. 한양대 연구팀은 실제 바다에서 녹음한 참조기 소리 381개를 모아 96% 닮은 소리를 만들었어요. 참조기는 평균 63.6ms마다 우는데, 박자가 앞뒤로 약 0.004초씩 들쭉날쭉해요. 연구팀은 이 작은 박자 오차 속에 0과 1 정보를 숨겨, 통영 앞바다 450m 이상 떨어진 곳에서도 남몰래 통신에 성공했답니다!",
    "think": "생각해 봐요: 우리 소리로 위장해 비밀 메시지를 보낸다면 어떤 동물 소리를 쓰고 싶나요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 한 컷 · 12월 29일",
    "title": "우리나라 첫 국립공원, 지리산(1967)",
    "body": "1967년 12월 29일, 지리산이 우리나라 제1호 국립공원으로 지정됐어요. 아름다운 자연과 문화재를 지키려던 구례 군민들의 노력으로 이뤄진 결정이었답니다."
   },
   {
    "tag": "세계사 한 컷 · 12월 29일",
    "title": "쑨원, 임시대총통에 뽑히다(1911)",
    "body": "1911년 12월 29일, 중국 난징에서 17개 성 대표들이 모여 쑨원을 새 공화국 중화민국의 임시대총통으로 뽑았어요. 이듬해 1월 1일 취임하며 아시아 최초의 민주 공화국이 문을 열었어요."
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter!",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ ug  (first sound)",
      "options": [
       "b",
       "d",
       "p"
      ],
      "answer": "b",
      "explain": "bug(버그)는 벌레! 첫소리 b(브) 소리예요."
     },
     {
      "id": "p1-1",
      "q": "② _ eg  (first sound)",
      "options": [
       "l",
       "r",
       "t"
      ],
      "answer": "l",
      "explain": "leg(레그)는 다리! 첫소리 l(을) 소리예요."
     },
     {
      "id": "p1-2",
      "q": "③ _ ot  (first sound)",
      "options": [
       "p",
       "h",
       "n"
      ],
      "answer": "p",
      "explain": "pot(팟)은 냄비! 첫소리 p(프) 소리예요."
     },
     {
      "id": "p1-3",
      "q": "④ bu _  (ending sound)",
      "options": [
       "s",
       "t",
       "n"
      ],
      "answer": "s",
      "explain": "bus(버스)는 버스! 끝소리 s(스) 소리예요."
     },
     {
      "id": "p1-4",
      "q": "⑤ hi _  (ending sound)",
      "options": [
       "t",
       "p",
       "m"
      ],
      "answer": "t",
      "explain": "hit(힛)은 치다! 끝소리 t(트) 소리예요."
     },
     {
      "id": "p1-5",
      "q": "⑥ pi _  (ending sound)",
      "options": [
       "n",
       "m",
       "l"
      ],
      "answer": "n",
      "explain": "pin(핀)은 핀! 끝소리 n(느) 소리예요."
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊 and choose the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① b ___ g",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "b + u + g = bug! 벌레예요."
     },
     {
      "id": "p2-1",
      "q": "② m ___ p",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "m + o + p = mop! 걸레예요."
     },
     {
      "id": "p2-2",
      "q": "③ l ___ g",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "l + e + g = leg! 다리예요."
     },
     {
      "id": "p2-3",
      "q": "④ f ___ n",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "f + a + n = fan! 선풍기예요."
     },
     {
      "id": "p2-4",
      "q": "⑤ l ___ d",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "l + i + d = lid! 뚜껑이에요."
     },
     {
      "id": "p2-5",
      "q": "⑥ g ___ m",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "g + u + m = gum! 껌이에요."
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "Rhyming Pairs",
    "instruction": "Tap 🔊 and pick the word with the same ending sound!",
    "items": [
     {
      "id": "p3-0",
      "q": "① Which word rhymes with bug?",
      "options": [
       "mug",
       "sun",
       "leg"
      ],
      "answer": "mug",
      "explain": "bug와 mug는 둘 다 '-ug(어그)' 소리로 끝나요!"
     },
     {
      "id": "p3-1",
      "q": "② Which word rhymes with mop?",
      "options": [
       "hop",
       "pin",
       "bus"
      ],
      "answer": "hop",
      "explain": "mop과 hop은 둘 다 '-op(압)' 소리로 끝나요!"
     },
     {
      "id": "p3-2",
      "q": "③ Which word rhymes with leg?",
      "options": [
       "egg",
       "pot",
       "fan"
      ],
      "answer": "egg",
      "explain": "leg와 egg는 둘 다 '-eg(에그)' 소리로 끝나요!"
     },
     {
      "id": "p3-3",
      "q": "④ Which word rhymes with fan?",
      "options": [
       "man",
       "lid",
       "gum"
      ],
      "answer": "man",
      "explain": "fan과 man은 둘 다 '-an(앤)' 소리로 끝나요!"
     },
     {
      "id": "p3-4",
      "q": "⑤ Which word rhymes with lid?",
      "options": [
       "kid",
       "pot",
       "hit"
      ],
      "answer": "kid",
      "explain": "lid와 kid는 둘 다 '-id(이드)' 소리로 끝나요!"
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Match",
    "instruction": "Tap 🔊, read the English word, and match its meaning!",
    "items": [
     {
      "id": "p4-0",
      "q": "① bug — What does it mean?",
      "options": [
       "벌레",
       "버스",
       "다리"
      ],
      "answer": "벌레",
      "explain": "bug(버그)는 '벌레'! 오늘 도롱뇽 기사에도 작은 벌레가 먹이로 나와요."
     },
     {
      "id": "p4-1",
      "q": "② leg — What does it mean?",
      "options": [
       "다리",
       "냄비",
       "벌레"
      ],
      "answer": "다리",
      "explain": "leg(레그)는 '다리'!"
     },
     {
      "id": "p4-2",
      "q": "③ bus — What does it mean?",
      "options": [
       "버스",
       "선풍기",
       "냄비"
      ],
      "answer": "버스",
      "explain": "bus(버스)는 '버스'!"
     },
     {
      "id": "p4-3",
      "q": "④ fan — What does it mean?",
      "options": [
       "선풍기",
       "벌레",
       "다리"
      ],
      "answer": "선풍기",
      "explain": "fan(팬)은 '선풍기'! 손 부채도 fan이에요."
     },
     {
      "id": "p4-4",
      "q": "⑤ pot — What does it mean?",
      "options": [
       "냄비",
       "버스",
       "선풍기"
      ],
      "answer": "냄비",
      "explain": "pot(팟)은 '냄비'!"
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "that",
    "meaning": "저것, 그것은",
    "sentence": "That is a red bus.",
    "quiz": {
     "id": "sw-0",
     "q": "___ is a red bus.",
     "options": [
      "that",
      "they",
      "said"
     ],
     "answer": "that",
     "explain": "that = 저것/그것. '저것은 빨간 버스예요!'"
    }
   },
   {
    "word": "they",
    "meaning": "그들은",
    "sentence": "They see a big bug.",
    "quiz": {
     "id": "sw-1",
     "q": "___ see a big bug.",
     "options": [
      "they",
      "that",
      "was"
     ],
     "answer": "they",
     "explain": "they = 그들은. '그들은 큰 벌레를 봐요!'"
    }
   },
   {
    "word": "from",
    "meaning": "~로부터",
    "sentence": "This card is from my mom.",
    "quiz": {
     "id": "sw-2",
     "q": "This card is ___ my mom.",
     "options": [
      "from",
      "said",
      "was"
     ],
     "answer": "from",
     "explain": "from = ~로부터. '이 카드는 엄마가 보내 주신 거예요!'"
    }
   },
   {
    "word": "was",
    "meaning": "~이었다",
    "sentence": "The bus was very big.",
    "quiz": {
     "id": "sw-3",
     "q": "The bus ___ very big.",
     "options": [
      "was",
      "are",
      "they"
     ],
     "answer": "was",
     "explain": "was = ~이었다(과거). '그 버스는 아주 컸어요!'"
    }
   },
   {
    "word": "said",
    "meaning": "말했다",
    "sentence": "Mom said it is time for bed.",
    "quiz": {
     "id": "sw-4",
     "q": "Mom ___ it is time for bed.",
     "options": [
      "said",
      "do",
      "from"
     ],
     "answer": "said",
     "explain": "said = 말했다(과거). '엄마가 잠잘 시간이라고 말했어요!'"
    }
   }
  ],
  "wordBank": [
   {
    "en": "bug",
    "ko": "벌레",
    "kind": "phonics"
   },
   {
    "en": "leg",
    "ko": "다리",
    "kind": "phonics"
   },
   {
    "en": "pot",
    "ko": "냄비",
    "kind": "phonics"
   },
   {
    "en": "bus",
    "ko": "버스",
    "kind": "phonics"
   },
   {
    "en": "hit",
    "ko": "치다",
    "kind": "phonics"
   },
   {
    "en": "pin",
    "ko": "핀",
    "kind": "phonics"
   },
   {
    "en": "mop",
    "ko": "걸레",
    "kind": "phonics"
   },
   {
    "en": "fan",
    "ko": "선풍기",
    "kind": "phonics"
   },
   {
    "en": "lid",
    "ko": "뚜껑",
    "kind": "phonics"
   },
   {
    "en": "gum",
    "ko": "껌",
    "kind": "phonics"
   },
   {
    "en": "mug",
    "ko": "머그컵",
    "kind": "phonics"
   },
   {
    "en": "hop",
    "ko": "깡충 뛰다",
    "kind": "phonics"
   },
   {
    "en": "man",
    "ko": "남자",
    "kind": "phonics"
   },
   {
    "en": "kid",
    "ko": "아이",
    "kind": "phonics"
   },
   {
    "en": "that",
    "ko": "저것, 그것은",
    "kind": "sight"
   },
   {
    "en": "they",
    "ko": "그들은",
    "kind": "sight"
   },
   {
    "en": "from",
    "ko": "~로부터",
    "kind": "sight"
   },
   {
    "en": "was",
    "ko": "~이었다",
    "kind": "sight"
   },
   {
    "en": "said",
    "ko": "말했다",
    "kind": "sight"
   }
  ],
  "noEnglishNote": "",
  "newsQuiz": [
   {
    "q": "오늘부터 우주항공청이 고에너지 전자가 많아질 때 보내 주는 것은?",
    "options": [
     "휴대전화 문자(SMS) 경보",
     "택배 알림"
    ],
    "answer": 0,
    "explain": "전자가 1,000pfu보다 많은 상태가 15분 넘게 이어지면 SMS로 경보를 보내 줘요!"
   },
   {
    "q": "금정산 금강공원 고리도롱뇽이 보통 알을 낳는 때는 언제인가요?",
    "options": [
     "겨울 한가운데인 12월",
     "봄이 시작되는 2월 초"
    ],
    "answer": 1,
    "explain": "보통 2월 초에 산란하는데, 올해는 기온 상승 등으로 12월 20일쯤 일찍 낳았어요!"
   },
   {
    "q": "한양대 연구팀이 참조기 소리에 숨겨 보낸 것은 무엇인가요?",
    "options": [
     "0과 1로 된 디지털 정보",
     "봄이 오는 날짜"
    ],
    "answer": 0,
    "explain": "참조기 박자 오차 속에 0과 1 정보를 숨겨 450m 이상 떨어진 곳에서도 보내고 받았어요!"
   }
  ],
  "proverb": {
   "text": "호미로 막을 것을 가래로 막는다",
   "meaning": "작은 일을 그때그때 막지 않으면 나중에 큰 힘과 큰 도구가 든다는 뜻이에요.",
   "example": "우주청은 위험한 전자가 오기 전에 미리 문자로 알려 주고, 도롱뇽이 너무 일찍 알을 낳는 변화도 미리 살펴야 해요. 정말 호미로 막을 것을 가래로 막지 않아야겠죠!"
  }
 },
 {
  "id": "2026-12-30",
  "no": 10,
  "weekday": "수",
  "dateLabel": "2026년 12월 30일 (수)",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 우주 · 천문연",
    "title": "1,400광년 먼 행성의 공기를 국산 장비로 읽었어요!",
    "body": "한국천문연구원 연구팀이 하와이 제미니 8.1m 망원경에 단 국산 적외선 분광기 ‘IGRINS-2’로, 1,400광년 떨어진 외계행성 ‘WASP-12 b’의 대기를 살폈어요. 별빛을 받는 낮면 대기에서 수증기와 일산화탄소 신호를 콕 구별해 낸 결과, 산소 원자 100개당 탄소 원자가 약 72개로 산소가 더 많았어요. 2011년부터 15년 동안 이어진 논쟁을 풀었답니다. 다른 팀은 WASP-33 b에서 광물 구름의 흔적을 찾지 못했어요.",
    "think": "생각해 봐요: 1,400광년은 빛이 1,400년 걸려야 닿는 먼 거리예요. 다른 행성의 공기를 ‘빛의 지문’ 같은 분광 신호로 알아낼 수 있는 까닭은 무엇일까요?"
   },
   {
    "tag": "뉴스 2 · 우주생물 · 극한생물",
    "title": "남극 검은 곰팡이, 아주 센 우주 방사선을 견뎠어요!",
    "body": "연구팀이 남극 맥머도 건조 계곡에서 찾은 검은 곰팡이(Cryomyces antarcticus)를 화성 흙 모의토와 독한 소금 ‘과염소산염’이 든 배지에 길렀어요. 화성 표면에서 약 150만 년 동안 받을 만큼 센 감마선(117kGy)도 쬐었지요. 그랬더니 물기가 있던 곰팡이는 대사 활동이 대조군의 약 11%, 말려 잠든 곰팡이는 약 47%나 남았어요. 다만 25℃ 공기에서 한 실험이고, 막은 상하고 긴 DNA는 끊겼어요. 화성에 생명이 산다는 뜻은 아니랍니다!",
    "think": "생각해 봐요: 사람이 화성에 갈 때 지구의 작은 미생물이 함께 가면 어떤 문제가 생길까요?"
   },
   {
    "tag": "뉴스 3 · 바다 · 신종 발견",
    "title": "40년 만에 다시 찾은 분홍 줄무늬 해조류, ‘콘월 캔디 케인’!",
    "body": "약 40년 전 크리스틴 매그스 교수가 처음 발견했지만 오랫동안 보이지 않던 아주 작은 분홍색 줄무늬 해조류를, 영국 콘월 해안의 마엘 해초 군락을 조사하던 잠수부들이 다시 찾아냈어요. 자연사박물관에 보관된 표본의 DNA를 분석했더니 지금까지 몰랐던 완전히 새로운 종이었어요! 영국 내추럴 잉글랜드의 이름 공모에 120건 넘게 모였고, 크리스마스 지팡이 사탕을 닮아 ‘콘월 캔디 케인’이라는 이름이 정해졌답니다.",
    "think": "생각해 봐요: 아주 작은 해조류 한 종을 새로 찾는 일이 바다 생태계를 지키는 데 어떤 도움이 될까요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 한 컷 · 12월 30일",
    "title": "별을 노래한 시인 윤동주 태어나다(1917)",
    "body": "1917년 12월 30일, 시인 윤동주가 중국 북간도 명동촌(지금의 지린성 룽징)에서 태어났어요. 〈서시〉, 〈별 헤는 밤〉 같은 시를 남겼고, 1945년 2월 일본 후쿠오카의 감옥에서 세상을 떠났답니다."
   },
   {
    "tag": "세계사 한 컷 · 12월 30일",
    "title": "허블, 안드로메다가 또 다른 은하임을 밝히다(1924)",
    "body": "1924년 12월 30일, 에드윈 허블이 안드로메다 성운이 우리 은하 밖의 또 다른 은하임을 밝혔어요. 그때까지 우주는 우리 은하뿐이라 생각했지만, 이 발견으로 우주가 훨씬 넓다는 걸 알게 됐답니다."
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter!",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ urtle  (first sound)",
      "options": [
       "t",
       "d",
       "p"
      ],
      "answer": "t",
      "explain": "turtle(터틀)는 거북이! 첫소리 t(트) 소리예요."
     },
     {
      "id": "p1-1",
      "q": "② _ nder  (first sound)",
      "options": [
       "u",
       "a",
       "e"
      ],
      "answer": "u",
      "explain": "under(언더)는 ~아래! 첫소리 u(어) 소리예요."
     },
     {
      "id": "p1-2",
      "q": "③ _ ase  (first sound)",
      "options": [
       "v",
       "f",
       "b"
      ],
      "answer": "v",
      "explain": "vase(베이스)는 꽃병! 첫소리 v(브) 소리예요."
     },
     {
      "id": "p1-3",
      "q": "④ _ atch  (first sound)",
      "options": [
       "w",
       "h",
       "y"
      ],
      "answer": "w",
      "explain": "watch(워치)는 손목시계! 첫소리 w(우) 소리예요."
     },
     {
      "id": "p1-4",
      "q": "⑤ _ ell  (first sound)",
      "options": [
       "y",
       "j",
       "w"
      ],
      "answer": "y",
      "explain": "yell(옐)은 소리치다! 첫소리 y(여) 소리예요."
     },
     {
      "id": "p1-5",
      "q": "⑥ zi _  (ending sound)",
      "options": [
       "p",
       "b",
       "m"
      ],
      "answer": "p",
      "explain": "zip(집)은 지퍼! 끝소리 p(프) 소리예요."
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊 and choose the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① w ___ b",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "w + e + b = web! 거미줄이에요."
     },
     {
      "id": "p2-1",
      "q": "② w ___ g",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "w + i + g = wig! 가발이에요."
     },
     {
      "id": "p2-2",
      "q": "③ v ___ t",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "v + e + t = vet! 수의사(동물 의사)예요."
     },
     {
      "id": "p2-3",
      "q": "④ w ___ x",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "w + a + x = wax! 밀랍(초를 만드는 재료)이에요."
     },
     {
      "id": "p2-4",
      "q": "⑤ y ___ m",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "y + a + m = yam! 고구마예요."
     },
     {
      "id": "p2-5",
      "q": "⑥ h ___ t",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "h + a + t = hat! 모자예요. hut(오두막)과 소리를 꼭 구별해요!"
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "Rhyming Pairs",
    "instruction": "Tap 🔊 and pick the word with the same ending sound!",
    "items": [
     {
      "id": "p3-0",
      "q": "① Which word rhymes with hat?",
      "options": [
       "mat",
       "hut",
       "top"
      ],
      "answer": "mat",
      "explain": "hat과 mat는 둘 다 '-at(앳)' 소리로 끝나요! hut(오두막)은 '-ut(엇)' 소리예요."
     },
     {
      "id": "p3-1",
      "q": "② Which word rhymes with hut?",
      "options": [
       "nut",
       "hat",
       "hen"
      ],
      "answer": "nut",
      "explain": "hut과 nut은 둘 다 '-ut(엇)' 소리로 끝나요!"
     },
     {
      "id": "p3-2",
      "q": "③ Which word rhymes with tree?",
      "options": [
       "bee",
       "zip",
       "vase"
      ],
      "answer": "bee",
      "explain": "tree와 bee는 둘 다 '-ee(이)' 소리로 끝나요!"
     },
     {
      "id": "p3-3",
      "q": "④ Which word rhymes with zip?",
      "options": [
       "lip",
       "zoo",
       "web"
      ],
      "answer": "lip",
      "explain": "zip과 lip은 둘 다 '-ip(입)' 소리로 끝나요!"
     },
     {
      "id": "p3-4",
      "q": "⑤ Which word rhymes with watch?",
      "options": [
       "match",
       "wagon",
       "yes"
      ],
      "answer": "match",
      "explain": "watch와 match는 둘 다 '-atch(애치)' 소리로 끝나요!"
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Match",
    "instruction": "Tap 🔊, read the English word, and match its meaning!",
    "items": [
     {
      "id": "p4-0",
      "q": "① hat — What does it mean?",
      "options": [
       "모자",
       "오두막",
       "지퍼"
      ],
      "answer": "모자",
      "explain": "hat(햇)은 '모자'! 입을 크게 벌려 '-at(앳)' 소리로 읽어요."
     },
     {
      "id": "p4-1",
      "q": "② hut — What does it mean?",
      "options": [
       "오두막",
       "모자",
       "밤"
      ],
      "answer": "오두막",
      "explain": "hut(헛)은 '오두막'! hat(햇)과 꼭 구별해요."
     },
     {
      "id": "p4-2",
      "q": "③ night — What does it mean?",
      "options": [
       "밤",
       "낮",
       "해"
      ],
      "answer": "밤",
      "explain": "night(나이트)는 '밤'! 첫소리 n(느) 소리예요."
     },
     {
      "id": "p4-3",
      "q": "④ sun — What does it mean?",
      "options": [
       "해",
       "달",
       "별"
      ],
      "answer": "해",
      "explain": "sun(선)은 '해'! 첫소리 s(스) 소리예요."
     },
     {
      "id": "p4-4",
      "q": "⑤ zip — What does it mean?",
      "options": [
       "지퍼",
       "거북이",
       "꽃병"
      ],
      "answer": "지퍼",
      "explain": "zip(집)은 '지퍼'! 끝소리 p(프) 소리예요."
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "am",
    "meaning": "~이다",
    "sentence": "I am a happy kid.",
    "quiz": {
     "id": "sw-0",
     "q": "I ___ a happy kid.",
     "options": [
      "am",
      "is",
      "are"
     ],
     "answer": "am",
     "explain": "am = ~이다. 'I am'은 '나는 ~이에요'라는 뜻이에요!"
    }
   },
   {
    "word": "not",
    "meaning": "~아니다",
    "sentence": "The box is not big.",
    "quiz": {
     "id": "sw-1",
     "q": "The box is ___ big.",
     "options": [
      "not",
      "no",
      "am"
     ],
     "answer": "not",
     "explain": "not = ~아니다. '상자가 크지 않아요!'"
    }
   },
   {
    "word": "his",
    "meaning": "그의",
    "sentence": "This is his red cap.",
    "quiz": {
     "id": "sw-2",
     "q": "This is ___ red cap.",
     "options": [
      "his",
      "her",
      "he"
     ],
     "answer": "his",
     "explain": "his = 그의(남자). '이건 그의 빨간 모자예요!'"
    }
   },
   {
    "word": "her",
    "meaning": "그녀의",
    "sentence": "The red cap is her hat.",
    "quiz": {
     "id": "sw-3",
     "q": "The red cap is ___ hat.",
     "options": [
      "her",
      "his",
      "she"
     ],
     "answer": "her",
     "explain": "her = 그녀의(여자). his(그의)와 짝을 이뤄요!"
    }
   },
   {
    "word": "one",
    "meaning": "하나, 한",
    "sentence": "I see one big sun.",
    "quiz": {
     "id": "sw-4",
     "q": "I see ___ big sun.",
     "options": [
      "one",
      "two",
      "on"
     ],
     "answer": "one",
     "explain": "one = 하나. '나는 큰 해 하나가 보여요!'"
    }
   }
  ],
  "wordBank": [
   {
    "en": "turtle",
    "ko": "거북이",
    "kind": "phonics"
   },
   {
    "en": "under",
    "ko": "~아래",
    "kind": "phonics"
   },
   {
    "en": "vase",
    "ko": "꽃병",
    "kind": "phonics"
   },
   {
    "en": "watch",
    "ko": "손목시계",
    "kind": "phonics"
   },
   {
    "en": "yell",
    "ko": "소리치다",
    "kind": "phonics"
   },
   {
    "en": "zip",
    "ko": "지퍼",
    "kind": "phonics"
   },
   {
    "en": "web",
    "ko": "거미줄",
    "kind": "phonics"
   },
   {
    "en": "wig",
    "ko": "가발",
    "kind": "phonics"
   },
   {
    "en": "vet",
    "ko": "수의사",
    "kind": "phonics"
   },
   {
    "en": "wax",
    "ko": "밀랍",
    "kind": "phonics"
   },
   {
    "en": "yam",
    "ko": "고구마",
    "kind": "phonics"
   },
   {
    "en": "hat",
    "ko": "모자",
    "kind": "phonics"
   },
   {
    "en": "mat",
    "ko": "깔개, 매트",
    "kind": "phonics"
   },
   {
    "en": "nut",
    "ko": "견과류",
    "kind": "phonics"
   },
   {
    "en": "bee",
    "ko": "꿀벌",
    "kind": "phonics"
   },
   {
    "en": "lip",
    "ko": "입술",
    "kind": "phonics"
   },
   {
    "en": "match",
    "ko": "성냥",
    "kind": "phonics"
   },
   {
    "en": "hut",
    "ko": "오두막",
    "kind": "phonics"
   },
   {
    "en": "night",
    "ko": "밤",
    "kind": "phonics"
   },
   {
    "en": "sun",
    "ko": "해",
    "kind": "phonics"
   },
   {
    "en": "am",
    "ko": "~이다",
    "kind": "sight"
   },
   {
    "en": "not",
    "ko": "~아니다",
    "kind": "sight"
   },
   {
    "en": "his",
    "ko": "그의",
    "kind": "sight"
   },
   {
    "en": "her",
    "ko": "그녀의",
    "kind": "sight"
   },
   {
    "en": "one",
    "ko": "하나, 한",
    "kind": "sight"
   }
  ],
  "noEnglishNote": "",
  "newsQuiz": [
   {
    "q": "1,400광년 떨어진 외계행성 WASP-12 b의 낮면 대기에서 더 많은 원소는?",
    "options": [
     "산소",
     "탄소"
    ],
    "answer": 0,
    "explain": "산소 원자 100개당 탄소 원자 약 72개로 산소가 더 많았어요!"
   },
   {
    "q": "117kGy 감마선 뒤 대사 활동이 더 많이 남은 쪽은?",
    "options": [
     "물기 있던 곰팡이",
     "말린 곰팡이"
    ],
    "answer": 1,
    "explain": "물기 있던 곰팡이는 약 11%, 말려 잠든 곰팡이는 약 47%나 남았어요!"
   },
   {
    "q": "40년 만에 다시 찾은 분홍 줄무늬 해조류의 이름은?",
    "options": [
     "콘월 바다 베이컨",
     "콘월 캔디 케인"
    ],
    "answer": 1,
    "explain": "이름 공모 120건 넘게 접수된 끝에 크리스마스 지팡이 사탕을 닮은 ‘콘월 캔디 케인’으로 정해졌어요!"
   }
  ],
  "proverb": {
   "text": "열 번 찍어 안 넘어가는 나무 없다",
   "meaning": "한 번에 안 되더라도 끈기 있게 계속하면 결국 이루어진다는 뜻이에요.",
   "example": "40년을 기다린 해조류 연구와 15년 논쟁을 푼 천문학자들처럼, 우리도 한 번에 안 된다고 포기하지 말고 다시 도전해 봐요! 정말 열 번 찍어 안 넘어가는 나무는 없으니까요!"
  }
 },
 {
  "id": "2026-12-31",
  "no": 11,
  "weekday": "목",
  "dateLabel": "2026년 12월 31일 (목)",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 우주 · 달 통신망",
    "title": "달과 지구를 잇는 위성 605기, ‘루나링크’ 추진!",
    "body": "우주 기업 스페이스X가 12월 28일(미국 시간) 미국 연방통신위원회(FCC)에 달과 지구를 잇는 위성 통신망 ‘루나링크’ 면허를 신청했어요. 달 표면에서 쓰는 달 궤도 위성 288기와, 지구와 달 사이 ‘시스루나’ 구간에 징검다리처럼 놓는 위성 317기, 모두 605기예요. 위성은 최대 5년 동안 쓰고 달 표면을 실시간으로 보여 주는 카메라도 달았어요. 발사 시기는 아직 정하지 않았답니다.",
    "think": "생각해 봐요: 달에 간 우주비행사가 지구와 바로 영상 통화를 하려면 어떤 위성이 필요할까요?"
   },
   {
    "tag": "뉴스 2 · 지구 · 인공지능",
    "title": "AI로 전 세계 식물의 ‘광합성’을 1시간마다 계산!",
    "body": "울산과학기술원(UNIST) 임정호 교수팀이 12월 22일, 세계 식물이 광합성으로 흡수하는 탄소량을 1시간마다 계산하는 AI ‘어댑트(ADAPT)’를 발표했어요. 인공위성이 본 식물 정보와 최근 15일의 기온·습도를 딥러닝으로 배우고, 2001~2024년 세계 316개 관측탑의 813만 건 자료로 연습했지요. 기존 자료 3종보다 오차가 26~32% 줄었고, 폭염·가뭄 때 식물이 탄소를 덜 흡수하는 모습도 찾아냈어요.",
    "think": "생각해 봐요: 한낮에 더위를 먹은 식물이 광합성을 덜 하면 공기 속 이산화탄소는 어떻게 될까요?"
   },
   {
    "tag": "뉴스 3 · 우주 · 생물",
    "title": "1mm 미니 벌레, 7개월 우주 여행 마치고 귀환!",
    "body": "영국 우주국의 지원으로 레스터대가 만들고 엑서터대가 이끈 초소형 우주 실험실 ‘페트리 포드’가 국제우주정거장(ISS) 바깥에 로봇 팔로 달려 7개월 동안 원격 실험을 했어요. 그 안에서 1mm 크기의 선충 ‘예쁜꼬마선충(C. elegans)’이 우주 방사선과 무중력을 견뎠지요. 4월 11일 우주로 떠나 수천만 마일을 날아간 뒤 12월 중순 태평양에 무사히 내렸어요. 이 실험은 달·화성에 오래 머무는 우주비행사의 건강을 지키는 데 쓰인답니다.",
    "think": "생각해 봐요: 우주비행사가 오래 우주에 있으면 뼈와 근육에 어떤 일이 생길까요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 한 컷 · 12월 31일",
    "title": "KBS TV, 채널 9번으로 첫 방송(1961)",
    "body": "1961년 12월 31일 KBS TV가 채널 9번으로 정식 개국했어요. 12월 24일 시험 방송 뒤 새해 전날 정규 방송을 시작했지요. 흑백 화면으로 TV 방송 시대를 열었답니다."
   },
   {
    "tag": "세계사 한 컷 · 12월 31일",
    "title": "뉴욕 타임스스퀘어 첫 ‘볼 드롭’(1907)",
    "body": "1907년 12월 31일 자정, 뉴욕 타임스스퀘어에서 새해를 알리는 공을 처음 내렸어요. 《뉴욕타임스》 발행인 아돌프 옥스가 시작한 이 행사는 지금도 이어진답니다."
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter! (Review: v, y, z, b, x)",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ an  (first sound)",
      "options": [
       "v",
       "f",
       "b"
      ],
      "answer": "v",
      "explain": "van(밴)은 승합차! 윗니로 아랫입술을 살짝 물며 v(브) 소리를 내요."
     },
     {
      "id": "p1-1",
      "q": "② _ ellow  (first sound)",
      "options": [
       "y",
       "j",
       "w"
      ],
      "answer": "y",
      "explain": "yellow(옐로)는 노란색! y(여) 소리로 시작해요."
     },
     {
      "id": "p1-2",
      "q": "③ _ oo  (first sound)",
      "options": [
       "z",
       "s",
       "j"
      ],
      "answer": "z",
      "explain": "zoo(주)는 동물원! 벌이 나는 ‘즈’ 소리 z예요."
     },
     {
      "id": "p1-3",
      "q": "④ _ ox  (first sound)",
      "options": [
       "b",
       "d",
       "p"
      ],
      "answer": "b",
      "explain": "box(박스)는 상자! 첫소리는 b(브)예요."
     },
     {
      "id": "p1-4",
      "q": "⑤ bo _  (ending sound)",
      "options": [
       "x",
       "s",
       "k"
      ],
      "answer": "x",
      "explain": "같은 box(박스)의 끝소리는 x(크스)! 첫소리 b와 끝소리 x를 꼭 구별해요."
     },
     {
      "id": "p1-5",
      "q": "⑥ _ ebra  (first sound)",
      "options": [
       "z",
       "s",
       "j"
      ],
      "answer": "z",
      "explain": "zebra(지브라)는 얼룩말! z(즈) 소리예요."
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊 and choose the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① b ___ x",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "b + o + x = box! 상자예요. box의 첫소리 b, 끝소리 x도 기억해요!"
     },
     {
      "id": "p2-1",
      "q": "② v ___ n",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "v + a + n = van! 승합차예요."
     },
     {
      "id": "p2-2",
      "q": "③ f ___ x",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "f + o + x = fox! 여우예요."
     },
     {
      "id": "p2-3",
      "q": "④ t ___ n",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "t + e + n = ten! 열(10)이에요."
     },
     {
      "id": "p2-4",
      "q": "⑤ r ___ n",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "r + u + n = run! 달리다예요."
     },
     {
      "id": "p2-5",
      "q": "⑥ z ___ p",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "z + i + p = zip! 지퍼예요."
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "Rhyming Pairs",
    "instruction": "Tap 🔊 and pick the word with the same ending sound!",
    "items": [
     {
      "id": "p3-0",
      "q": "① Which word rhymes with van?",
      "options": [
       "fan",
       "zoo",
       "box"
      ],
      "answer": "fan",
      "explain": "van과 fan은 둘 다 '-an(앤)' 소리로 끝나요!"
     },
     {
      "id": "p3-1",
      "q": "② Which word rhymes with box?",
      "options": [
       "fox",
       "van",
       "bee"
      ],
      "answer": "fox",
      "explain": "box와 fox는 둘 다 '-ox(옥스)' 소리예요!"
     },
     {
      "id": "p3-2",
      "q": "③ Which word rhymes with zoo?",
      "options": [
       "too",
       "see",
       "fox"
      ],
      "answer": "too",
      "explain": "zoo와 too는 둘 다 '-oo(우)' 소리로 끝나요!"
     },
     {
      "id": "p3-3",
      "q": "④ Which word rhymes with see?",
      "options": [
       "bee",
       "box",
       "van"
      ],
      "answer": "bee",
      "explain": "see와 bee는 둘 다 '-ee(이)' 소리예요!"
     },
     {
      "id": "p3-4",
      "q": "⑤ Which word rhymes with feel?",
      "options": [
       "heel",
       "fan",
       "fox"
      ],
      "answer": "heel",
      "explain": "feel과 heel은 둘 다 '-eel(일)' 소리로 끝나요! feel은 ‘느끼다’, see는 ‘보다’예요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Choose",
    "instruction": "Tap 🔊, read the sentence or word, and pick the right one!",
    "items": [
     {
      "id": "p4-0",
      "q": "① I ___ a dog.",
      "options": [
       "see",
       "feel"
      ],
      "answer": "see",
      "explain": "see는 ‘봐요’, feel은 ‘느껴요’! 강아지를 눈으로 보니까 I see a dog예요."
     },
     {
      "id": "p4-1",
      "q": "② A red box ___ under the tree.",
      "options": [
       "is",
       "are"
      ],
      "answer": "is",
      "explain": "‘빨간 상자가 나무 아래에 있어요’는 A red box is under the tree! 작은 단어 is를 꼭 넣어요."
     },
     {
      "id": "p4-2",
      "q": "③ I look ___ at the window.",
      "options": [
       "up",
       "down"
      ],
      "answer": "up",
      "explain": "‘나는 위쪽 창문을 올려다봐요’는 I look up at the window! up을 빼먹지 않아요."
     },
     {
      "id": "p4-3",
      "q": "④ box — What does it mean?",
      "options": [
       "상자",
       "승합차",
       "동물원"
      ],
      "answer": "상자",
      "explain": "box(박스)는 ‘상자’! 첫소리 b, 끝소리 x예요."
     },
     {
      "id": "p4-4",
      "q": "⑤ van — What does it mean?",
      "options": [
       "승합차",
       "노란색",
       "동물원"
      ],
      "answer": "승합차",
      "explain": "van(밴)은 ‘승합차’! v(브) 소리로 시작해요."
     },
     {
      "id": "p4-5",
      "q": "⑥ zoo — What does it mean?",
      "options": [
       "동물원",
       "상자",
       "여우"
      ],
      "answer": "동물원",
      "explain": "zoo(주)는 ‘동물원’! z(즈) 소리로 시작해요."
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "come",
    "meaning": "~오다",
    "sentence": "Come here, please.",
    "quiz": {
     "id": "sw-0",
     "q": "___ here, please.",
     "options": [
      "Come",
      "Go",
      "See"
     ],
     "answer": "Come",
     "explain": "come = ~오다. '이리 와 주세요!'"
    }
   },
   {
    "word": "here",
    "meaning": "여기",
    "sentence": "Here is my red box.",
    "quiz": {
     "id": "sw-1",
     "q": "___ is my red box.",
     "options": [
      "Here",
      "Where",
      "There"
     ],
     "answer": "Here",
     "explain": "here = 여기. '여기 내 빨간 상자가 있어요!'"
    }
   },
   {
    "word": "where",
    "meaning": "어디에",
    "sentence": "Where is my yellow van?",
    "quiz": {
     "id": "sw-2",
     "q": "___ is my yellow van?",
     "options": [
      "Where",
      "Here",
      "Now"
     ],
     "answer": "Where",
     "explain": "where = 어디에. '내 노란 승합차는 어디에 있나요?'"
    }
   },
   {
    "word": "there",
    "meaning": "저기",
    "sentence": "The zoo is over there.",
    "quiz": {
     "id": "sw-3",
     "q": "The zoo is over ___.",
     "options": [
      "there",
      "here",
      "where"
     ],
     "answer": "there",
     "explain": "there = 저기. '동물원은 저기 있어요!'"
    }
   },
   {
    "word": "now",
    "meaning": "지금",
    "sentence": "I can see it now.",
    "quiz": {
     "id": "sw-4",
     "q": "I can see it ___.",
     "options": [
      "now",
      "not",
      "new"
     ],
     "answer": "now",
     "explain": "now = 지금. '나는 지금 그것이 보여요!'"
    }
   }
  ],
  "wordBank": [
   {
    "en": "van",
    "ko": "승합차",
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
    "en": "box",
    "ko": "상자",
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
    "en": "ten",
    "ko": "열(10)",
    "kind": "phonics"
   },
   {
    "en": "run",
    "ko": "달리다",
    "kind": "phonics"
   },
   {
    "en": "zip",
    "ko": "지퍼",
    "kind": "phonics"
   },
   {
    "en": "fan",
    "ko": "부채, 선풍기",
    "kind": "phonics"
   },
   {
    "en": "too",
    "ko": "또한, 너무",
    "kind": "phonics"
   },
   {
    "en": "bee",
    "ko": "꿀벌",
    "kind": "phonics"
   },
   {
    "en": "see",
    "ko": "보다, 봐요",
    "kind": "phonics"
   },
   {
    "en": "feel",
    "ko": "느끼다",
    "kind": "phonics"
   },
   {
    "en": "heel",
    "ko": "발뒤꿈치",
    "kind": "phonics"
   },
   {
    "en": "tree",
    "ko": "나무",
    "kind": "phonics"
   },
   {
    "en": "window",
    "ko": "창문",
    "kind": "phonics"
   },
   {
    "en": "dog",
    "ko": "강아지",
    "kind": "phonics"
   },
   {
    "en": "is",
    "ko": "~이다",
    "kind": "phonics"
   },
   {
    "en": "up",
    "ko": "위로",
    "kind": "phonics"
   },
   {
    "en": "come",
    "ko": "~오다",
    "kind": "sight"
   },
   {
    "en": "here",
    "ko": "여기",
    "kind": "sight"
   },
   {
    "en": "where",
    "ko": "어디에",
    "kind": "sight"
   },
   {
    "en": "there",
    "ko": "저기",
    "kind": "sight"
   },
   {
    "en": "now",
    "ko": "지금",
    "kind": "sight"
   }
  ],
  "noEnglishNote": "",
  "newsQuiz": [
   {
    "q": "스페이스X가 FCC에 신청한 달·지구 통신망 ‘루나링크’의 위성은 모두 몇 기일까요?",
    "options": [
     "288기",
     "605기"
    ],
    "answer": 1,
    "explain": "달 궤도 288기 + 시스루나 구간 317기 = 모두 605기예요!"
   },
   {
    "q": "UNIST의 AI ‘어댑트’가 식물 광합성량을 계산하는 시간 간격은?",
    "options": [
     "1시간",
     "1년"
    ],
    "answer": 0,
    "explain": "1시간마다 계산해 2001~2024년 24년치 자료를 만들었어요!"
   },
   {
    "q": "7개월 우주 실험을 마치고 돌아온 1mm 선충이 있던 실험실 이름은?",
    "options": [
     "페트리 포드",
     "루나링크"
    ],
    "answer": 0,
    "explain": "12개 실험 방이 있는 ‘페트리 포드(Petri Pod)’예요. 루나링크는 스페이스X의 달 통신망이에요!"
   }
  ],
  "proverb": {
   "text": "시작이 반이다",
   "meaning": "무슨 일이든 일단 시작하면 이미 절반은 이룬 것과 같다는 뜻이에요.",
   "example": "2027년 새해를 앞두고 스페이스X도, UNIST 연구팀도 첫걸음을 뗐어요. 우리도 새해 계획을 오늘 ‘시작’해 봐요! 정말 시작이 반이니까요!"
  }
 },
 {
  "id": "2027-01-01",
  "no": 12,
  "weekday": "금",
  "dateLabel": "2027년 1월 1일 (금)",
  "complete": true,
  "news": [
   {
    "tag": "뉴스 1 · 우주 · 망원경",
    "title": "허블보다 100배 넓은 ‘로먼 망원경’ 첫 사진!",
    "body": "NASA가 12월 7일 새 우주망원경 ‘낸시 그레이스 로먼’이 찍은 첫 사진 7장을 공개했어요. 지구에서 160만 km 떨어진 곳에서 허블보다 100배 넓은 하늘, 제임스 웹보다 50배 큰 사진을 찍을 수 있답니다. 별이 태어나는 ‘카리나 성운’의 넓은 하늘을 단 9시간 만에 찍었고, 우리은하 중심의 별 3억 개도 한 장에 담았어요. 보이지 않는 암흑물질의 비밀을 푸는 데 쓰인대요.",
    "think": "넓은 하늘을 한 번에 찍는 우주 카메라가 있으면 어떤 좋은 점이 있을까요?"
   },
   {
    "tag": "뉴스 2 · 우주 · 소행성",
    "title": "소행성 ‘베누’ 먼지에서 생명 재료가 나왔어요!",
    "body": "NASA의 오시리스-렉스 탐사선이 2023년 지구로 가져온 소행성 ‘베누’의 먼지에서 생명을 이루는 중요한 재료인 ‘인산에스테르’와 ‘폴리인산염’이 처음 발견됐어요. 이 물질들은 우리 몸의 설계도인 DNA와 에너지를 만드는 데 꼭 필요한 재료랍니다. 옛날 소행성의 물이 마르면서 진한 소금물 속에 모였다가 바위에 그대로 남은 거래요.",
    "think": "지구 밖 소행성에도 생명의 재료가 있다면, 다른 별에도 생명이 있을까요?"
   },
   {
    "tag": "뉴스 3 · 우주 · 토성의 달",
    "title": "토성의 달 타이탄에서 ‘메탄이민’ 첫 발견!",
    "body": "과학자들이 칠레의 거대한 전파망원경 ‘ALMA’로 토성의 가장 큰 달 타이탄의 하늘을 살펴보다가 ‘메탄이민’이라는 분자를 처음 찾아냈어요. 메탄이민은 탄소·수소·질소로 이뤄져 있는데, 우리 몸을 만드는 단백질의 재료(아미노산)로 바뀌기 바로 전 단계 물질이에요. 생명 그 자체는 아니지만, 생명이 생기는 첫걸음을 보여 주는 소중한 단서랍니다.",
    "think": "우주에서 아주 작은 분자 신호를 찾아내려면 어떤 도구가 필요할까요?"
   }
  ],
  "history": [
   {
    "tag": "한국사 한 컷 · 1월 1일",
    "title": "조선, 양력(태양력)을 처음 쓴 날(1896)",
    "body": "1896년 1월 1일 조선이 음력 대신 지금 우리가 쓰는 양력(태양력)을 공식 달력으로 쓰기 시작했어요. 이때부터 ‘건양’이라는 연호도 함께 썼답니다."
   },
   {
    "tag": "세계사 한 컷 · 1월 1일",
    "title": "최초의 왜행성 ‘세레스’ 발견(1801)",
    "body": "1801년 1월 1일 이탈리아 천문학자 주세페 피아치가 화성과 목성 사이에서 작은 행성 ‘세레스’를 처음 찾았어요. 지금은 왜행성으로 불린답니다."
   },
   {
    "tag": "초1 교과 연계 & 오늘의 속담",
    "title": "천 리 길도 한 걸음부터",
    "body": "국어(새해 다짐)·통합(달력과 계절). 로먼 망원경도 첫 사진으로 큰 우주 연구를 시작했어요. 작은 약속 하나부터 한 걸음씩 시작해 봐요!"
   }
  ],
  "phonics": [
   {
    "id": "p1",
    "badge": "파닉스 1",
    "title": "First & Ending Sounds",
    "instruction": "Tap 🔊, listen to the word, and choose the missing letter! (Review: v, y, z, b, x, s)",
    "items": [
     {
      "id": "p1-0",
      "q": "① _ an  (first sound)",
      "options": [
       "v",
       "f",
       "b"
      ],
      "answer": "v",
      "explain": "van(밴)은 승합차! 윗니로 아랫입술을 살짝 물며 v(브) 소리를 내요."
     },
     {
      "id": "p1-1",
      "q": "② _ ellow  (first sound)",
      "options": [
       "y",
       "j",
       "w"
      ],
      "answer": "y",
      "explain": "yellow(옐로)는 노란색! y(여) 소리로 시작해요."
     },
     {
      "id": "p1-2",
      "q": "③ _ ip  (first sound)",
      "options": [
       "z",
       "s",
       "j"
      ],
      "answer": "z",
      "explain": "zip(집)은 지퍼! 벌이 나는 ‘즈’ 소리 z예요."
     },
     {
      "id": "p1-3",
      "q": "④ _ ox  (first sound)",
      "options": [
       "b",
       "d",
       "p"
      ],
      "answer": "b",
      "explain": "box(박스)는 상자! 첫소리는 b(브)예요."
     },
     {
      "id": "p1-4",
      "q": "⑤ fo _  (ending sound)",
      "options": [
       "x",
       "s",
       "k"
      ],
      "answer": "x",
      "explain": "fox(폭스)는 여우! 끝소리는 x(크스)예요."
     },
     {
      "id": "p1-5",
      "q": "⑥ _ tar  (first sound)",
      "options": [
       "s",
       "z",
       "f"
      ],
      "answer": "s",
      "explain": "star(스타)는 별! s(스) 소리로 시작해요."
     }
    ]
   },
   {
    "id": "p2",
    "badge": "파닉스 2",
    "title": "Missing Vowel (a, e, i, o, u)",
    "instruction": "Tap 🔊 and choose the missing vowel!",
    "items": [
     {
      "id": "p2-0",
      "q": "① b ___ x",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "b + o + x = box! 상자예요."
     },
     {
      "id": "p2-1",
      "q": "② s ___ n",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "u",
      "explain": "s + u + n = sun! 해(태양)예요."
     },
     {
      "id": "p2-2",
      "q": "③ v ___ n",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "a",
      "explain": "v + a + n = van! 승합차예요."
     },
     {
      "id": "p2-3",
      "q": "④ b ___ g",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "i",
      "explain": "b + i + g = big! 큰(크다)이에요."
     },
     {
      "id": "p2-4",
      "q": "⑤ r ___ d",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "e",
      "explain": "r + e + d = red! 빨간색이에요."
     },
     {
      "id": "p2-5",
      "q": "⑥ t ___ p",
      "options": [
       "a",
       "e",
       "i",
       "o",
       "u"
      ],
      "answer": "o",
      "explain": "t + o + p = top! 꼭대기·팽이예요."
     }
    ]
   },
   {
    "id": "p3",
    "badge": "파닉스 3",
    "title": "Rhyming Pairs",
    "instruction": "Tap 🔊 and choose the word that ends with the same sound!",
    "items": [
     {
      "id": "p3-0",
      "q": "① star →",
      "options": [
       "car",
       "box",
       "van"
      ],
      "answer": "car",
      "explain": "star(별) - car(자동차)! 끝이 -ar 소리로 똑같아요."
     },
     {
      "id": "p3-1",
      "q": "② box →",
      "options": [
       "fox",
       "sun",
       "zoo"
      ],
      "answer": "fox",
      "explain": "box(상자) - fox(여우)! 끝이 -ox 소리로 똑같아요."
     },
     {
      "id": "p3-2",
      "q": "③ van →",
      "options": [
       "pan",
       "big",
       "red"
      ],
      "answer": "pan",
      "explain": "van(승합차) - pan(프라이팬)! 끝이 -an 소리로 똑같아요."
     },
     {
      "id": "p3-3",
      "q": "④ sun →",
      "options": [
       "run",
       "car",
       "see"
      ],
      "answer": "run",
      "explain": "sun(해) - run(달리다)! 끝이 -un 소리로 똑같아요."
     },
     {
      "id": "p3-4",
      "q": "⑤ see →",
      "options": [
       "bee",
       "top",
       "box"
      ],
      "answer": "bee",
      "explain": "see(보다) - bee(벌)! 끝이 -ee(이~) 소리로 똑같아요."
     }
    ]
   },
   {
    "id": "p4",
    "badge": "파닉스 4",
    "title": "Read & Choose",
    "instruction": "Read each sentence and choose the best word!",
    "items": [
     {
      "id": "p4-0",
      "q": "① I ___ a big star in the sky.",
      "options": [
       "see",
       "feel"
      ],
      "answer": "see",
      "explain": "눈으로 별을 ‘보다’는 see! (feel은 마음·몸으로 ‘느끼다’예요.)"
     },
     {
      "id": "p4-1",
      "q": "② A red box ___ under the tree.",
      "options": [
       "is",
       "are"
      ],
      "answer": "is",
      "explain": "상자가 하나(A red box)일 때는 is를 써요!"
     },
     {
      "id": "p4-2",
      "q": "③ I look ___ at the yellow sun.",
      "options": [
       "up",
       "down"
      ],
      "answer": "up",
      "explain": "하늘의 해를 볼 때는 ‘위로(up)’ 올려다봐요!"
     },
     {
      "id": "p4-3",
      "q": "④ I ___ happy on New Year's Day!",
      "options": [
       "feel",
       "see"
      ],
      "answer": "feel",
      "explain": "기분이 행복하다고 ‘느끼다’는 feel!"
     },
     {
      "id": "p4-4",
      "q": "⑤ star",
      "options": [
       "별",
       "상자",
       "승합차"
      ],
      "answer": "별",
      "explain": "star는 밤하늘에 반짝이는 ‘별’이에요."
     },
     {
      "id": "p4-5",
      "q": "⑥ sky",
      "options": [
       "하늘",
       "바다",
       "동물원"
      ],
      "answer": "하늘",
      "explain": "sky는 구름과 해, 별이 있는 ‘하늘’이에요."
     }
    ]
   }
  ],
  "sightWords": [
   {
    "word": "new",
    "ko": "새로운",
    "sentence": "Happy New Year!"
   },
   {
    "word": "big",
    "ko": "큰",
    "sentence": "I see a big star."
   },
   {
    "word": "look",
    "ko": "보다",
    "sentence": "Look up at the sky."
   },
   {
    "word": "good",
    "ko": "좋은",
    "sentence": "Have a good day!"
   },
   {
    "word": "jump",
    "ko": "뛰다",
    "sentence": "I can jump up high."
   }
  ],
  "wordBank": [
   {
    "en": "van",
    "ko": "승합차",
    "kind": "phonics"
   },
   {
    "en": "yellow",
    "ko": "노란색",
    "kind": "phonics"
   },
   {
    "en": "zip",
    "ko": "지퍼",
    "kind": "phonics"
   },
   {
    "en": "box",
    "ko": "상자",
    "kind": "phonics"
   },
   {
    "en": "fox",
    "ko": "여우",
    "kind": "phonics"
   },
   {
    "en": "star",
    "ko": "별",
    "kind": "phonics"
   },
   {
    "en": "sun",
    "ko": "해(태양)",
    "kind": "phonics"
   },
   {
    "en": "red",
    "ko": "빨간색",
    "kind": "phonics"
   },
   {
    "en": "top",
    "ko": "꼭대기",
    "kind": "phonics"
   },
   {
    "en": "car",
    "ko": "자동차",
    "kind": "phonics"
   },
   {
    "en": "pan",
    "ko": "프라이팬",
    "kind": "phonics"
   },
   {
    "en": "run",
    "ko": "달리다",
    "kind": "phonics"
   },
   {
    "en": "see",
    "ko": "보다",
    "kind": "phonics"
   },
   {
    "en": "feel",
    "ko": "느끼다",
    "kind": "phonics"
   },
   {
    "en": "bee",
    "ko": "벌",
    "kind": "phonics"
   },
   {
    "en": "sky",
    "ko": "하늘",
    "kind": "phonics"
   },
   {
    "en": "is",
    "ko": "~이다",
    "kind": "phonics"
   },
   {
    "en": "up",
    "ko": "위로",
    "kind": "phonics"
   },
   {
    "en": "new",
    "ko": "새로운",
    "kind": "sight"
   },
   {
    "en": "big",
    "ko": "큰",
    "kind": "sight"
   },
   {
    "en": "look",
    "ko": "보다",
    "kind": "sight"
   },
   {
    "en": "good",
    "ko": "좋은",
    "kind": "sight"
   },
   {
    "en": "jump",
    "ko": "뛰다",
    "kind": "sight"
   }
  ],
  "noEnglishNote": "",
  "newsQuiz": [
   {
    "q": "로먼 우주망원경은 허블 망원경보다 하늘을 몇 배나 더 넓게 찍을 수 있을까요?",
    "options": [
     "10배",
     "100배"
    ],
    "answer": 1,
    "explain": "로먼 우주망원경은 허블보다 무려 100배 넓은 하늘, 제임스 웹보다 50배 큰 사진을 찍을 수 있어요!"
   },
   {
    "q": "NASA 탐사선이 소행성 ‘베누’에서 가져온 먼지에서 무엇의 재료가 발견됐을까요?",
    "options": [
     "생명(DNA·에너지)",
     "장난감 자동차"
    ],
    "answer": 0,
    "explain": "DNA·RNA의 뼈대를 이루는 인산에스테르와 세포 에너지 ATP의 재료인 폴리인산염이 발견됐어요!"
   },
   {
    "q": "토성의 달 ‘타이탄’ 대기에서 처음 찾은 ‘메탄이민’은 어떤 망원경으로 보았을까요?",
    "options": [
     "ALMA 전파망원경",
     "돋보기"
    ],
    "answer": 0,
    "explain": "칠레 아타카마 사막에 있는 거대한 ALMA 전파망원경으로 고유한 3개 스펙트럼 신호를 찾아냈어요!"
   }
  ],
  "proverb": {
   "text": "천 리 길도 한 걸음부터",
   "meaning": "아무리 크고 먼 일이라도 첫걸음을 내디뎌야 이룰 수 있다는 뜻이에요.",
   "example": "새해 첫날이에요! 로먼 망원경도 우주에서 첫 사진을 찍으며 큰 연구를 시작했듯, 우리도 오늘 작은 약속 하나부터 한 걸음씩 시작해 봐요!"
  }
 }
];
