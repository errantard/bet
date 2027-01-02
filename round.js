// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
  {
    round: "155",

    combos: {
      1: { odd: 138.8, betAmount: 5000 },
      2: { odd: 44.7, betAmount: 5000 },
      3: { odd: 14.0, betAmount: 10000 },
      4: { odd: 19.9, betAmount: 10000 },
      5: { odd: 24.4, betAmount: 5000 },
      6: { odd: 16.2, betAmount: 10000 },
      7: { odd: 61.4, betAmount: 5000 },
      8: { odd: 49.1, betAmount: 5000 },
      9: { odd: 57.4, betAmount: 5000 }
    },

    matches: [
      { id: "m1", time: "12.30 17:40", league: "호주 A리그", type: "승무패", home: "브리즈번 로어", away: "퍼스 글로리", pickTarget: "home", odd: "1.78", combs: [2, 3, 4] },
      { id: "m2", time: "12.30 17:40", league: "호주 A리그", type: "H-1.0", home: "브리즈번 로어", away: "퍼스 글로리", pickTarget: "draw", odd: "3.50", combs: [1] },
      { id: "m3", time: "12.30 19:00", league: "KOVO 남자", type: "H-1.5", home: "한국전력 빅스톰", away: "OK저축은행 읏맨", pickTarget: "home", odd: "1.65", combs: [3] },
      { id: "m10", time: "12.31 04:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "코번트리 시티", away: "브렌트퍼드", pickTarget: "draw", odd: "3.75", combs: [5] },
      { id: "m4", time: "12.31 04:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "코번트리 시티", away: "브렌트퍼드", pickTarget: "home", odd: "3.80", combs: [2, 7, 8] },
      { id: "m5", time: "12.31 04:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "크리스털 팰리스", away: "AFC본머스", pickTarget: "draw", odd: "3.55", combs: [1, 9] },
      { id: "m12", time: "12.31 04:30", league: "잉글랜드 프리미어리그", type: "U/O 2.5", home: "크리스털 팰리스", away: "AFC본머스", pickTarget: "home", odd: "1.99", combs: [8] },
      { id: "m6", time: "12.31 04:30", league: "잉글랜드 프리미어리그", type: "H-1.0", home: "맨체스터 유나이티드", away: "선덜랜드", pickTarget: "home", odd: "2.45", combs: [1, 3, 4, 6, 7, 9] },
      { id: "m11", time: "12.31 04:30", league: "잉글랜드 프리미어리그", type: "H-1.0", home: "맨체스터 유나이티드", away: "선덜랜드", pickTarget: "draw", odd: "3.35", combs: [5] },
      { id: "m13", time: "12.31 04:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "맨체스터 유나이티드", away: "선덜랜드", pickTarget: "home", odd: "1.50", combs: [8] },
      { id: "m7", time: "12.31 04:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "뉴캐슬 유나이티드", away: "노팅엄 포리스트", pickTarget: "home", odd: "1.94", combs: [1, 2, 3, 4, 5, 6, 7, 8, 9] },
      { id: "m8", time: "12.31 05:15", league: "잉글랜드 프리미어리그", type: "승무패", home: "애스턴 빌라", away: "리버풀", pickTarget: "home", odd: "2.35", combs: [1, 4] },
      { id: "m14", time: "12.31 11:00", league: "NBA", type: "승패", home: "피닉스 선즈", away: "필라델피아 76s", pickTarget: "away", odd: "2.23", combs: [8] },
      { id: "m9", time: "12.31 17:00", league: "호주 A리그", type: "H+1.0", home: "센트럴코스트 매리너스", away: "멜버른 시티", pickTarget: "draw", odd: "3.40", combs: [2, 6, 7, 9] }
    ]
  },

  {
    round: "2",

    combos: {
      1: { odd: 123.8, betAmount: 5000 },
      2: { odd: 59.5, betAmount: 5000 },
      3: { odd: 57.7, betAmount: 5000 },
      4: { odd: 21.2, betAmount: 10000 },
      5: { odd: 43.0, betAmount: 10000 }
    },

    matches: [
      { id: "m1", time: "01.01 17:00", league: "호주 A리그", type: "승무패", home: "웨스턴시드니", away: "맥아서FC", pickTarget: "home", odd: "1.51", combs: [4] },
      { id: "m2", time: "01.02 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "버밍엄 시티", away: "포츠머스", pickTarget: "home", odd: "1.66", combs: [4] },
      { id: "m3", time: "01.02 00:00", league: "잉글랜드 챔피언십", type: "H-1.0", home: "버밍엄 시티", away: "포츠머스", pickTarget: "home", odd: "3.00", combs: [1, 2] },
      { id: "m4", time: "01.02 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "브리스톨 시티", away: "웨스트햄", pickTarget: "away", odd: "1.54", combs: [4] },
      { id: "m5", time: "01.02 00:00", league: "잉글랜드 챔피언십", type: "H+1.0", home: "브리스톨 시티", away: "웨스트햄", pickTarget: "away", odd: "2.60", combs: [1] },
      { id: "m6", time: "01.02 00:00", league: "잉글랜드 챔피언십", type: "H+1.0", home: "브리스톨 시티", away: "웨스트햄", pickTarget: "draw", odd: "3.30", combs: [2] },
      { id: "m7", time: "01.02 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "웨스트브로미치", away: "스토크 시티", pickTarget: "away", odd: "2.90", combs: [1, 2] },
      { id: "m8", time: "01.02 02:30", league: "잉글랜드 챔피언십", type: "승무패", home: "번리", away: "셰필드 유나이티드", pickTarget: "away", odd: "2.07", combs: [2] },
      { id: "m9", time: "01.02 05:00", league: "잉글랜드 프리미어리그", type: "승무패", home: "리즈 유나이티드", away: "에버턴", pickTarget: "home", odd: "1.71", combs: [1, 3, 4] },
      { id: "m10", time: "01.02 13:00", league: "호주 A리그", type: "승무패", home: "웰링턴 피닉스", away: "뉴캐슬 제츠", pickTarget: "home", odd: "1.86", combs: [3] },
      { id: "m11", time: "01.02 13:00", league: "호주 A리그", type: "H-1.0", home: "웰링턴 피닉스", away: "뉴캐슬 제츠", pickTarget: "home", odd: "3.20", combs: [1, 4] },
      { id: "m16", time: "01.02 22:00", league: "스페인 라리가", type: "H+1.0", home: "라요 바예카노", away: "AT 마드리드", pickTarget: "away", odd: "2.65", combs: [5] },
      { id: "m17", time: "01.02 23:00", league: "이탈리아 세리에A", type: "승무패", home: "토리노", away: "베네치아", pickTarget: "home", odd: "2.04", combs: [5] },
      { id: "m12", time: "01.03 05:00", league: "프랑스 리그1", type: "승무패", home: "AS모나코", away: "OGC니스", pickTarget: "home", odd: "1.79", combs: [3, 5] },
      { id: "m13", time: "01.03 05:00", league: "프랑스 리그1", type: "H-1.0", home: "툴루즈", away: "앙제SCO", pickTarget: "home", odd: "2.28", combs: [3] },
      { id: "m14", time: "01.03 23:00", league: "프랑스 리그1", type: "승무패", home: "르망FC", away: "올랭피크 리옹", pickTarget: "away", odd: "1.85", combs: [3, 5] },
      { id: "m15", time: "01.04 04:45", league: "프랑스 리그1", type: "H+1.0", home: "RC랑스", away: "파리 생제르맹", pickTarget: "away", odd: "2.40", combs: [3, 5] }
    ]
  }
];
