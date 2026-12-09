// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
  {
    round: "145",

    // ※ 회차 중간 추가분은 기존 id(m1~m4) 유지 + 새 경기 m5~m8 (이미 입력한 결과 보존용)

    combos: {
      1: { odd: 39.7, betAmount: 17500 },
      2: { odd: 35.2, betAmount: 10000 },
      3: { odd: 19.5, betAmount: 20000 },
      4: { odd: 19.9, betAmount: 20000 }
    },

    matches: [
      { id: "m1", time: "12.08 04:45", league: "이탈리아 세리에A", type: "승무패", home: "ACF피오렌티나", away: "칼리아리", pickTarget: "away", odd: "4.10", combs: [1] },
      { id: "m2", time: "12.09 02:45", league: "UEFA 챔피언스리그", type: "승무패", home: "비킹FK", away: "페예노르트", pickTarget: "home", odd: "2.17", combs: [1, 2, 3, 4] },
      { id: "m5", time: "12.09 04:45", league: "잉글랜드 챔피언십", type: "H+1.0", home: "퀸즈파크 레인저스", away: "울버햄튼 원더러스", pickTarget: "draw", odd: "3.55", combs: [2] },
      { id: "m8", time: "12.09 04:45", league: "잉글랜드 챔피언십", type: "승무패", home: "퀸즈파크 레인저스", away: "울버햄튼 원더러스", pickTarget: "away", odd: "2.01", combs: [3, 4] },
      { id: "m3", time: "12.09 04:45", league: "잉글랜드 챔피언십", type: "H-1.0", home: "웨스트브로미치", away: "카디프 시티", pickTarget: "home", odd: "2.45", combs: [1, 3] },
      { id: "m6", time: "12.09 04:45", league: "잉글랜드 챔피언십", type: "승무패", home: "웨스트브로미치", away: "카디프 시티", pickTarget: "home", odd: "1.52", combs: [2, 4] },
      { id: "m4", time: "12.09 05:00", league: "UEFA 챔피언스리그", type: "승무패", home: "바르셀로나", away: "맨체스터 시티", pickTarget: "home", odd: "1.82", combs: [1, 3] },
      { id: "m7", time: "12.09 05:00", league: "UEFA 챔피언스리그", type: "H-1.0", home: "바르셀로나", away: "맨체스터 시티", pickTarget: "home", odd: "3.00", combs: [2, 4] }
    ]
  },

  {
    round: "146",

    combos: {
      1: { odd: 53.2, betAmount: 10000 }
    },

    matches: [
      { id: "m1", time: "12.10 04:45", league: "잉글랜드 챔피언십", type: "승무패", home: "링컨 시티", away: "스토크 시티", pickTarget: "away", odd: "2.07", combs: [1] },
      { id: "m2", time: "12.10 05:00", league: "UEFA 챔피언스리그", type: "승무패", home: "PSV에인트호번", away: "아틀레티코 마드리드", pickTarget: "away", odd: "1.75", combs: [1] },
      { id: "m3", time: "12.11 02:45", league: "UEFA 컨퍼런스리그", type: "H-1.0", home: "SC프라이부르크", away: "파나티나이코스", pickTarget: "home", odd: "3.00", combs: [1] },
      { id: "m4", time: "12.11 02:45", league: "UEFA 유로파리그", type: "승무패", home: "올랭피크드 마르세유", away: "RC셀타데비고", pickTarget: "home", odd: "2.08", combs: [1] },
      { id: "m5", time: "12.11 17:40", league: "호주 A리그", type: "승무패", home: "애들레이드 유나이티드", away: "맥아서FC", pickTarget: "away", odd: "2.35", combs: [1] }
    ]
  }
];
