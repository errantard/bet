// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
  {
    round: "153",

    combos: {
      1: { odd: 30.6, betAmount: 10000 },
      2: { odd: 30.2, betAmount: 10000 },
      3: { odd: 20.8, betAmount: 15000 },
      4: { odd: 17.7, betAmount: 15000 },
      5: { odd: 104.0, betAmount: 5000 },
      6: { odd: 44.2, betAmount: 10000 },
      7: { odd: 37.6, betAmount: 10000 },
      8: { odd: 43.2, betAmount: 10000 },
      9: { odd: 32.8, betAmount: 5000 },
      10: { odd: 54.0, betAmount: 5000 },
      11: { odd: 47.8, betAmount: 5000 },
      12: { odd: 16.1, betAmount: 10000 },
      13: { odd: 17.5, betAmount: 10000 }
    },

    matches: [
      { id: "m1", time: "12.26 17:40", league: "호주 A리그", type: "H-1.0", home: "웨스턴시드니 원더러스", away: "뉴캐슬 제츠", pickTarget: "home", odd: "2.45", combs: [3, 7] },
      { id: "m9", time: "12.26 17:40", league: "호주 A리그", type: "H-1.0", home: "웨스턴시드니 원더러스", away: "뉴캐슬 제츠", pickTarget: "draw", odd: "3.80", combs: [5] },
      { id: "m10", time: "12.26 17:40", league: "호주 A리그", type: "승무패", home: "웨스턴시드니 원더러스", away: "뉴캐슬 제츠", pickTarget: "home", odd: "1.58", combs: [6, 8] },
      { id: "m2", time: "12.26 21:30", league: "잉글랜드 챔피언십", type: "승무패", home: "볼턴 원더러스", away: "번리", pickTarget: "home", odd: "2.11", combs: [1, 2, 3, 4, 5, 6, 7, 8] },
      { id: "m3", time: "12.26 21:30", league: "잉글랜드 챔피언십", type: "승무패", home: "셰필드 유나이티드", away: "미들즈브러", pickTarget: "away", odd: "2.02", combs: [2, 3, 4, 7] },
      { id: "m4", time: "12.26 21:30", league: "잉글랜드 챔피언십", type: "H+1.0", home: "셰필드 유나이티드", away: "미들즈브러", pickTarget: "draw", odd: "3.60", combs: [1, 5, 6, 8] },
      { id: "m5", time: "12.26 21:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "애스턴 빌라", away: "리즈 유나이티드", pickTarget: "home", odd: "2.02", combs: [1] },
      { id: "m6", time: "12.27 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "카디프 시티", away: "밀월", pickTarget: "home", odd: "1.99", combs: [1, 2, 3, 4, 6] },
      { id: "m11", time: "12.27 00:00", league: "잉글랜드 챔피언십", type: "H-1.0", home: "카디프 시티", away: "밀월", pickTarget: "home", odd: "3.60", combs: [5, 7, 8] },
      { id: "m12", time: "12.27 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "링컨 시티", away: "웨스트브로미치", pickTarget: "away", odd: "1.85", combs: [6] },
      { id: "m7", time: "12.27 00:00", league: "잉글랜드 챔피언십", type: "H+1.0", home: "찰턴 애슬레틱", away: "사우샘프턴", pickTarget: "draw", odd: "3.55", combs: [2] },
      { id: "m8", time: "12.27 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "스토크 시티", away: "렉섬", pickTarget: "home", odd: "2.08", combs: [4] },
      { id: "m13", time: "12.27 13:10", league: "일본 FA컵", type: "승무패", home: "가시와 레이솔", away: "감바 오사카", pickTarget: "away", odd: "3.25", combs: [9, 10, 11] },
      { id: "m14", time: "12.27 15:05", league: "일본 FA컵", type: "H-1.0", home: "가시마 앤틀러스", away: "요코하마FC", pickTarget: "draw", odd: "3.30", combs: [9] },
      { id: "m15", time: "12.27 18:00", league: "호주 A리그", type: "승무패", home: "애들레이드 유나이티드", away: "센트럴코스트 매리너스", pickTarget: "draw", odd: "3.95", combs: [10] },
      { id: "m16", time: "12.27 23:00", league: "잉글랜드 프리미어리그", type: "승무패", home: "코번트리 시티", away: "첼시", pickTarget: "home", odd: "4.20", combs: [10, 11] },
      { id: "m19", time: "12.27 23:00", league: "잉글랜드 프리미어리그", type: "H+1.0", home: "코번트리 시티", away: "첼시", pickTarget: "draw", odd: "3.50", combs: [12] },
      { id: "m20", time: "12.28 01:00", league: "AFC 챔피언스리그 엘리트", type: "승무패", home: "알나스르", away: "알와슬", pickTarget: "home", odd: "2.65", combs: [13] },
      { id: "m17", time: "12.28 01:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "맨체스터 유나이티드", away: "노팅엄 포리스트", pickTarget: "away", odd: "3.05", combs: [9] },
      { id: "m21", time: "12.28 01:30", league: "잉글랜드 프리미어리그", type: "U/O 2.5", home: "맨체스터 유나이티드", away: "노팅엄 포리스트", pickTarget: "away", odd: "1.52", combs: [12] },
      { id: "m22", time: "12.28 01:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "맨체스터 유나이티드", away: "노팅엄 포리스트", pickTarget: "home", odd: "1.88", combs: [13] },
      { id: "m23", time: "12.28 08:00", league: "NBA", type: "H-7.5", home: "올랜도 매직", away: "밀워키 벅스", pickTarget: "home", odd: "1.75", combs: [12] },
      { id: "m24", time: "12.28 09:00", league: "NBA", type: "H-5.5", home: "샌안토니오 스퍼스", away: "애틀랜타 호크스", pickTarget: "home", odd: "1.73", combs: [12] },
      { id: "m18", time: "12.28 17:00", league: "호주 A리그", type: "H-1.0", home: "시드니FC", away: "맥아서FC", pickTarget: "draw", odd: "3.50", combs: [11, 13] }
    ]
  },

  {
    round: "154",

    combos: {
      1: { odd: 25.2, betAmount: 10000 },
      2: { odd: 34.1, betAmount: 10000 },
      3: { odd: 59.3, betAmount: 5000 },
      4: { odd: 32.8, betAmount: 6900 },
      5: { odd: 39.3, betAmount: 5000 },
      6: { odd: 30.2, betAmount: 9000 },
      7: { odd: 220.1, betAmount: 1000 },
      8: { odd: 56.6, betAmount: 10000 }
    },

    matches: [
      { id: "m1", time: "12.28 17:00", league: "호주 A리그", type: "승무패", home: "시드니FC", away: "맥아서FC", pickTarget: "home", odd: "1.77", combs: [1, 2] },
      { id: "m8", time: "12.28 17:00", league: "호주 A리그", type: "H-1.0", home: "시드니FC", away: "맥아서FC", pickTarget: "draw", odd: "3.50", combs: [3] },
      { id: "m11", time: "12.29 12:30", league: "NBA", type: "H-5.5", home: "덴버 너게츠", away: "미네소타 팀버울브스", pickTarget: "home", odd: "1.76", combs: [5] },
      { id: "m9", time: "12.29 17:45", league: "호주 A리그", type: "승무패", home: "멜버른 빅토리", away: "웰링턴 피닉스", pickTarget: "away", odd: "2.60", combs: [3, 4, 6] },
      { id: "m2", time: "12.30 03:00", league: "잉글랜드 챔피언십", type: "승무패", home: "렉섬", away: "블랙번 로버스", pickTarget: "home", odd: "1.66", combs: [1, 4, 7] },
      { id: "m3", time: "12.30 03:00", league: "잉글랜드 챔피언십", type: "H-1.0", home: "렉섬", away: "블랙번 로버스", pickTarget: "home", odd: "3.00", combs: [2, 3, 6] },
      { id: "m4", time: "12.30 04:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "토트넘", away: "브라이턴", pickTarget: "away", odd: "2.22", combs: [1, 5] },
      { id: "m12", time: "12.30 04:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "헐 시티", away: "리즈 유나이티드", pickTarget: "home", odd: "4.00", combs: [7] },
      { id: "m5", time: "12.30 04:45", league: "잉글랜드 챔피언십", type: "승무패", home: "브리스톨 시티", away: "스토크 시티", pickTarget: "away", odd: "2.17", combs: [1, 3, 4, 5, 6, 7, 8] },
      { id: "m6", time: "12.30 04:45", league: "잉글랜드 챔피언십", type: "H+1.0", home: "브리스톨 시티", away: "스토크 시티", pickTarget: "draw", odd: "3.60", combs: [2] },
      { id: "m13", time: "12.30 04:45", league: "잉글랜드 챔피언십", type: "H+1.0", home: "더비 카운티", away: "셰필드 유나이티드", pickTarget: "draw", odd: "3.60", combs: [8] },
      { id: "m14", time: "12.30 04:45", league: "잉글랜드 챔피언십", type: "승무패", home: "스완지 시티", away: "퀸즈파크 레인저스", pickTarget: "home", odd: "2.07", combs: [8] },
      { id: "m15", time: "12.30 04:45", league: "잉글랜드 챔피언십", type: "H+1.0", home: "왓포드", away: "울버햄튼", pickTarget: "draw", odd: "3.30", combs: [7] },
      { id: "m16", time: "12.30 05:15", league: "잉글랜드 프리미어리그", type: "H+1.0", home: "에버턴", away: "맨체스터 시티", pickTarget: "away", odd: "2.60", combs: [5, 7] },
      { id: "m7", time: "12.30 17:40", league: "호주 A리그", type: "승무패", home: "브리즈번 로어", away: "퍼스 글로리", pickTarget: "home", odd: "1.78", combs: [1, 2, 5, 6, 7] },
      { id: "m10", time: "12.30 17:40", league: "호주 A리그", type: "H-1.0", home: "브리즈번 로어", away: "퍼스 글로리", pickTarget: "draw", odd: "3.50", combs: [4, 8] }
    ]
  }
];
