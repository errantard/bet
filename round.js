// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
  {
    round: "150",

    combos: {
      1: { odd: 64.3, betAmount: 7000 },
      2: { odd: 16.0, betAmount: 20000 },
      3: { odd: 18.7, betAmount: 20000 },
      4: { odd: 51.2, betAmount: 12000 },
      5: { odd: 104.3, betAmount: 10000 },
      6: { odd: 41.0, betAmount: 10000 },
      7: { odd: 1305.9, betAmount: 1000 },
      8: { odd: 27.3, betAmount: 10000 },
      9: { odd: 25.0, betAmount: 2500 },
      10: { odd: 32.6, betAmount: 5000 },
      11: { odd: 47.5, betAmount: 2500 },
      12: { odd: 21.4, betAmount: 5000 },
      13: { odd: 29.3, betAmount: 10000 },
      14: { odd: 16.3, betAmount: 10000 },
      15: { odd: 62.9, betAmount: 10000 },
      16: { odd: 96.5, betAmount: 5000 }
    },

    matches: [
      { id: "m1", time: "12.19 02:30", league: "이탈리아 세리에A", type: "승무패", home: "프로시노네", away: "SS라치오", pickTarget: "away", odd: "1.84", combs: [2] },
      { id: "m2", time: "12.19 05:00", league: "잉글랜드 챔피언십", type: "승무패", home: "웨스트브로미치", away: "셰필드 유나이티드", pickTarget: "home", odd: "1.93", combs: [2, 4, 5, 7] },
      { id: "m3", time: "12.19 05:00", league: "잉글랜드 챔피언십", type: "H-1.0", home: "웨스트브로미치", away: "셰필드 유나이티드", pickTarget: "draw", odd: "3.45", combs: [1] },
      { id: "m4", time: "12.19 13:00", league: "호주 A리그", type: "승무패", home: "웰링턴 피닉스", away: "오클랜드FC", pickTarget: "home", odd: "1.95", combs: [1, 2, 3, 4, 5, 7] },
      { id: "m5", time: "12.19 13:00", league: "일본 J1리그", type: "승무패", home: "제프 유나이티드", away: "세레소 오사카", pickTarget: "home", odd: "2.31", combs: [1, 2, 3, 4, 5, 7] },
      { id: "m6", time: "12.19 17:40", league: "호주 A리그", type: "승무패", home: "멜버른 시티", away: "멜버른 빅토리", pickTarget: "home", odd: "2.35", combs: [1, 3, 5] },
      { id: "m16", time: "12.19 21:30", league: "잉글랜드 챔피언십", type: "승무패", home: "왓포드", away: "볼턴 원더러스", pickTarget: "away", odd: "2.60", combs: [8] },
      { id: "m17", time: "12.20 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "번리", away: "스토크 시티", pickTarget: "away", odd: "2.45", combs: [8] },
      { id: "m18", time: "12.20 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "더비 카운티", away: "링컨 시티", pickTarget: "home", odd: "2.08", combs: [8] },
      { id: "m19", time: "12.20 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "노리치 시티", away: "울버햄튼 원더러스", pickTarget: "away", odd: "2.06", combs: [8] },
      { id: "m7", time: "12.20 02:30", league: "스페인 라리가", type: "승무패", home: "오사수나", away: "비야레알", pickTarget: "away", odd: "2.09", combs: [6] },
      { id: "m8", time: "12.20 02:30", league: "독일 분데스리가", type: "승무패", home: "RB라이프치히", away: "도르트문트", pickTarget: "away", odd: "2.90", combs: [5, 6, 7] },
      { id: "m9", time: "12.20 02:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "리버풀", away: "토트넘 홋스퍼", pickTarget: "home", odd: "1.72", combs: [6] },
      { id: "m23", time: "12.20 17:00", league: "호주 A리그", type: "H-1.0", home: "애들레이드 유나이티드", away: "뉴캐슬 제츠", pickTarget: "draw", odd: "4.05", combs: [13, 16] },
      { id: "m24", time: "12.20 17:00", league: "호주 A리그", type: "U/O 3.5", home: "애들레이드 유나이티드", away: "뉴캐슬 제츠", pickTarget: "home", odd: "1.72", combs: [14] },
      { id: "m10", time: "12.20 20:30", league: "이탈리아 세리에A", type: "승무패", home: "ACF피오렌티나", away: "볼로냐", pickTarget: "away", odd: "2.75", combs: [7, 10, 16] },
      { id: "m26", time: "12.20 22:30", league: "네덜란드 에레디비시", type: "승무패", home: "페에노르트", away: "트벤테", pickTarget: "away", odd: "2.90", combs: [15] },
      { id: "m25", time: "12.20 23:00", league: "이탈리아 세리에A", type: "승무패", home: "베네치아", away: "AC몬차", pickTarget: "away", odd: "2.75", combs: [12, 14, 16] },
      { id: "m11", time: "12.20 23:30", league: "독일 분데스리가", type: "승무패", home: "SC프라이부르크", away: "VfB슈투트가르트", pickTarget: "home", odd: "1.82", combs: [7, 9, 10, 11, 13, 14, 15] },
      { id: "m27", time: "12.20 23:30", league: "독일 분데스리가", type: "H-1.0", home: "SC프라이부르크", away: "VfB슈투트가르트", pickTarget: "home", odd: "3.15", combs: [16] },
      { id: "m12", time: "12.21 00:15", league: "스페인 라리가", type: "승무패", home: "RC셀타데비고", away: "아틀레티코 마드리드", pickTarget: "away", odd: "1.76", combs: [1, 3, 5, 6, 7, 9, 10, 13, 14, 15] },
      { id: "m22", time: "12.21 00:15", league: "스페인 라리가", type: "H+1.0", home: "RC셀타데비고", away: "아틀레티코 마드리드", pickTarget: "away", odd: "3.60", combs: [11] },
      { id: "m28", time: "12.21 01:30", league: "독일 분데스리가", type: "H+1.0", home: "우니온 베를린", away: "TSG1899 호펜하임", pickTarget: "draw", odd: "3.65", combs: [12] },
      { id: "m13", time: "12.21 02:00", league: "이탈리아 세리에A", type: "승무패", home: "제노아", away: "우디네세", pickTarget: "home", odd: "2.10", combs: [4, 7, 9, 10, 11, 13, 15] },
      { id: "m29", time: "12.21 02:30", league: "스페인 라리가", type: "H-1.0", home: "알라베스", away: "엘체", pickTarget: "home", odd: "3.00", combs: [15] },
      { id: "m14", time: "12.21 05:00", league: "스페인 라리가", type: "H+2.0", home: "데포르티보 아코루냐", away: "레알 마드리드", pickTarget: "home", odd: "2.23", combs: [6] },
      { id: "m15", time: "12.21 17:00", league: "호주 A리그", type: "H-1.0", home: "맥아서FC", away: "센트럴코스트 매리너스", pickTarget: "home", odd: "2.80", combs: [4, 7] },
      { id: "m20", time: "12.21 17:00", league: "호주 A리그", type: "H-1.0", home: "맥아서FC", away: "센트럴코스트 매리너스", pickTarget: "draw", odd: "3.45", combs: [9, 11] },
      { id: "m21", time: "12.21 17:00", league: "호주 A리그", type: "승무패", home: "맥아서FC", away: "센트럴코스트 매리너스", pickTarget: "home", odd: "1.64", combs: [10] },
      { id: "m30", time: "12.21 17:00", league: "호주 A리그", type: "U/O 2.5", home: "맥아서FC", away: "센트럴코스트 매리너스", pickTarget: "home", odd: "2.13", combs: [12] }
    ]
  },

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
  }
];
