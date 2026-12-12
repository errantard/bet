// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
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
  },

  {
    round: "147",

    combos: {
      1: { odd: 34.4, betAmount: 10000 },
      2: { odd: 37.5, betAmount: 10000 },
      3: { odd: 139.7, betAmount: 5000 },
      4: { odd: 54.4, betAmount: 6000 },
      5: { odd: 32.9, betAmount: 10000 },
      6: { odd: 71.8, betAmount: 5000 }
    },

    matches: [
      { id: "m1", time: "12.11 19:45", league: "호주 A리그", type: "승무패", home: "퍼스 글로리", away: "멜버른 시티", pickTarget: "away", odd: "1.98", combs: [1] },
      { id: "m2", time: "12.11 19:45", league: "호주 A리그", type: "H+1.0", home: "퍼스 글로리", away: "멜버른 시티", pickTarget: "draw", odd: "3.50", combs: [2] },
      { id: "m3", time: "12.12 04:30", league: "독일 분데스리가", type: "승무패", home: "함부르크", away: "샬케04", pickTarget: "home", odd: "2.04", combs: [1, 2] },
      { id: "m8", time: "12.12 17:40", league: "호주 A리그", type: "승무패", home: "멜버른 빅토리", away: "뉴캐슬 제츠", pickTarget: "draw", odd: "3.70", combs: [3] },
      { id: "m9", time: "12.12 21:30", league: "잉글랜드 챔피언십", type: "H+1.0", home: "프레스턴 노스엔드", away: "미들즈브러", pickTarget: "draw", odd: "3.30", combs: [3, 6] },
      { id: "m4", time: "12.13 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "블랙번 로버스", away: "더비 카운티", pickTarget: "home", odd: "1.98", combs: [1, 2, 3, 5, 6] },
      { id: "m10", time: "12.13 00:00", league: "잉글랜드 챔피언십", type: "H-1.0", home: "블랙번 로버스", away: "더비 카운티", pickTarget: "draw", odd: "3.55", combs: [4] },
      { id: "m5", time: "12.13 00:00", league: "잉글랜드 챔피언십", type: "H-1.0", home: "울버햄튼 원더러스", away: "밀월", pickTarget: "home", odd: "2.18", combs: [1, 3, 4, 6] },
      { id: "m6", time: "12.13 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "포츠머스", away: "버밍엄 시티", pickTarget: "home", odd: "2.65", combs: [2, 3, 4, 6] },
      { id: "m7", time: "12.13 08:30", league: "미국 메이저리그사커", type: "승무패", home: "뉴잉글랜드 레벌루션", away: "샬럿FC", pickTarget: "home", odd: "1.97", combs: [1, 5, 6] },
      { id: "m11", time: "12.14 01:30", league: "독일 분데스리가", type: "H+1.0", home: "TSG1899 호펜하임", away: "바이에른 뮌헨", pickTarget: "away", odd: "2.65", combs: [4, 5] },
      { id: "m12", time: "12.14 01:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "코번트리 시티", away: "애스턴 빌라", pickTarget: "home", odd: "3.30", combs: [5] }
    ]
  }
];
