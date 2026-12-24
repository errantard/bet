// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
  {
    round: "151",

    combos: {
      1: { odd: 8.1, betAmount: 5000 },
      2: { odd: 17.9, betAmount: 5000 },
      3: { odd: 41.5, betAmount: 4000 },
      4: { odd: 34.1, betAmount: 4000 },
      5: { odd: 174.0, betAmount: 2000 }
    },

    matches: [
      { id: "m1", time: "12.21 12:00", league: "NBA", type: "승무패", home: "LA 클리퍼스", away: "인디애나 페이서스", pickTarget: "away", odd: "1.40", combs: [1] },
      { id: "m2", time: "12.21 12:00", league: "NBA", type: "H+4.5", home: "LA 클리퍼스", away: "인디애나 페이서스", pickTarget: "away", odd: "1.76", combs: [2] },
      { id: "m3", time: "12.21 19:00", league: "KBL", type: "승무패", home: "부산KCC 이지스", away: "창원LG 세이커스", pickTarget: "away", odd: "1.49", combs: [1] },
      { id: "m4", time: "12.21 19:00", league: "KBL", type: "승5패", home: "부산KCC 이지스", away: "창원LG 세이커스", pickTarget: "away", odd: "2.06", combs: [2] },
      { id: "m5", time: "12.21 19:00", league: "WKBL", type: "승무패", home: "하나은행", away: "신한은행 에스버드", pickTarget: "home", odd: "1.99", combs: [1] },
      { id: "m6", time: "12.21 19:00", league: "WKBL", type: "승5패", home: "하나은행", away: "신한은행 에스버드", pickTarget: "draw", odd: "2.55", combs: [2] },
      { id: "m7", time: "12.22 05:00", league: "잉글랜드 프리미어리그", type: "승무패", home: "첼시", away: "애스턴 빌라", pickTarget: "home", odd: "1.93", combs: [1, 2] },
      { id: "m8", time: "12.23 05:00", league: "이탈리아 슈퍼컵", type: "H-1.0", home: "인테르 밀라노", away: "SS라치오", pickTarget: "draw", odd: "3.50", combs: [3, 4, 5] },
      { id: "m9", time: "12.23 18:30", league: "일본 FA컵", type: "승무패", home: "FC마치다 젤비아", away: "가시와 레이솔", pickTarget: "home", odd: "2.32", combs: [3, 4, 5] },
      { id: "m10", time: "12.23 18:30", league: "일본 FA컵", type: "승무패", home: "산프레체 히로시마", away: "감바 오사카", pickTarget: "away", odd: "4.20", combs: [4, 5] },
      { id: "m11", time: "12.23 19:00", league: "일본 FA컵", type: "승무패", home: "시미즈 에스펄스", away: "가시마 앤틀러스", pickTarget: "home", odd: "5.10", combs: [3, 5] }
    ]
  },

  {
    round: "152",

    combos: {
      1: { odd: 16.1, betAmount: 5000 },
      2: { odd: 9.8, betAmount: 5000 }
    },

    matches: [
      { id: "m1", time: "12.24 19:00", league: "KBL", type: "승무패", home: "수원KT 소닉붐", away: "안양정관장", pickTarget: "away", odd: "2.13", combs: [1] },
      { id: "m2", time: "12.25 14:00", league: "KBL", type: "승5패", home: "고양소노", away: "울산현대모비스", pickTarget: "home", odd: "2.12", combs: [1] },
      { id: "m3", time: "12.25 16:00", league: "WKBL", type: "승5패", home: "삼성생명", away: "신한은행 에스버드", pickTarget: "away", odd: "2.30", combs: [1, 2] },
      { id: "m4", time: "12.25 16:00", league: "KOVO 여자", type: "H+1.5", home: "정관장", away: "GS칼텍스", pickTarget: "home", odd: "1.55", combs: [1, 2] },
      { id: "m5", time: "12.25 16:30", league: "KBL", type: "승5패", home: "서울SK", away: "서울삼성", pickTarget: "draw", odd: "2.75", combs: [2] }
    ]
  }
];
