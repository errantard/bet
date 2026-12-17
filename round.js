// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
  {
    round: "148",

    combos: {
      1: { odd: 34.4, betAmount: 7500 },
      2: { odd: 29.3, betAmount: 15000 },
      3: { odd: 68.2, betAmount: 7500 },
      4: { odd: 10.0, betAmount: 5000 },
      5: { odd: 11.4, betAmount: 10000 },
      6: { odd: 26.8, betAmount: 5000 }
    },

    matches: [
      { id: "m1", time: "12.15 04:45", league: "이탈리아 세리에A", type: "H-1.0", home: "유벤투스", away: "AC몬차", pickTarget: "home", odd: "2.03", combs: [2] },
      { id: "m2", time: "12.15 05:00", league: "스페인 라리가", type: "승무패", home: "RCD에스파뇰", away: "RC셀타데비고", pickTarget: "home", odd: "2.26", combs: [1, 3] },
      { id: "m3", time: "12.15 05:00", league: "스페인 라리가", type: "H-1.0", home: "RCD에스파뇰", away: "RC셀타데비고", pickTarget: "draw", odd: "3.65", combs: [2] },
      { id: "m4", time: "12.15 05:00", league: "잉글랜드 프리미어리그", type: "승무패", home: "헐 시티", away: "토트넘 홋스퍼", pickTarget: "home", odd: "3.85", combs: [1, 3] },
      { id: "m8", time: "12.16 05:00", league: "잉글랜드 리그컵", type: "H-2.0", home: "맨체스터 시티", away: "브래드퍼드 시티", pickTarget: "home", odd: "1.73", combs: [4, 5] },
      { id: "m9", time: "12.16 05:00", league: "잉글랜드 리그컵", type: "H-3.0", home: "맨체스터 시티", away: "브래드퍼드 시티", pickTarget: "home", odd: "2.75", combs: [6] },
      { id: "m10", time: "12.16 10:00", league: "NBA", type: "H+4.5", home: "클리블랜드 캐벌리어스", away: "샌안토니오 스퍼스", pickTarget: "away", odd: "1.74", combs: [4, 5] },
      { id: "m5", time: "12.16 19:00", league: "일본 J1리그", type: "승무패", home: "가시마 앤틀러스", away: "FC마치다 젤비아", pickTarget: "home", odd: "2.27", combs: [1, 2, 3] },
      { id: "m11", time: "12.16 19:00", league: "일본 J1리그", type: "승무패", home: "가시마 앤틀러스", away: "FC마치다 젤비아", pickTarget: "draw", odd: "2.95", combs: [6] },
      { id: "m12", time: "12.16 19:00", league: "일본 J1리그", type: "U/O 2.5", home: "가시마 앤틀러스", away: "FC마치다 젤비아", pickTarget: "away", odd: "1.89", combs: [5] },
      { id: "m6", time: "12.16 19:00", league: "일본 J1리그", type: "승무패", home: "감바 오사카", away: "가시와 레이솔", pickTarget: "away", odd: "1.74", combs: [1, 2] },
      { id: "m13", time: "12.16 19:00", league: "일본 J1리그", type: "승무패", home: "감바 오사카", away: "가시와 레이솔", pickTarget: "home", odd: "3.30", combs: [4] },
      { id: "m7", time: "12.16 19:00", league: "일본 J1리그", type: "H+1.0", home: "감바 오사카", away: "가시와 레이솔", pickTarget: "draw", odd: "3.45", combs: [3, 6] },
      { id: "m14", time: "12.16 19:00", league: "일본 J1리그", type: "U/O 2.5", home: "감바 오사카", away: "가시와 레이솔", pickTarget: "home", odd: "2.00", combs: [5] }
    ]
  },

  {
    round: "149",

    combos: {
      1: { odd: 71.1, betAmount: 7000 },
      2: { odd: 43.3, betAmount: 10000 }
    },

    matches: [
      { id: "m1", time: "12.18 05:00", league: "UEFA 컨퍼런스리그", type: "승무패", home: "AFC아약스", away: "헤타페", pickTarget: "away", odd: "5.50", combs: [1] },
      { id: "m2", time: "12.18 05:00", league: "UEFA 컨퍼런스리그", type: "H-1.0", home: "AFC아약스", away: "헤타페", pickTarget: "draw", odd: "3.35", combs: [2] },
      { id: "m3", time: "12.18 05:00", league: "UEFA 컨퍼런스리그", type: "H-1.0", home: "미트월란", away: "HNK하이두크 스플리트", pickTarget: "home", odd: "2.40", combs: [1, 2] },
      { id: "m4", time: "12.18 05:00", league: "UEFA 컨퍼런스리그", type: "승무패", home: "파포스FC", away: "하트오브 미들로디언", pickTarget: "home", odd: "2.07", combs: [1, 2] },
      { id: "m5", time: "12.18 05:00", league: "UEFA 컨퍼런스리그", type: "H-1.0", home: "CSKA소피아", away: "FC툰", pickTarget: "home", odd: "2.60", combs: [1, 2] }
    ]
  }
];
