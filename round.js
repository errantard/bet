// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
  {
    round: "147",

    combos: {
      1: { odd: 34.4, betAmount: 10000 },
      2: { odd: 37.5, betAmount: 10000 },
      3: { odd: 139.7, betAmount: 5000 },
      4: { odd: 54.4, betAmount: 6000 },
      5: { odd: 32.9, betAmount: 10000 },
      6: { odd: 71.8, betAmount: 5000 },
      7: { odd: 29.3, betAmount: 5000 },
      8: { odd: 64.2, betAmount: 10000 },
      9: { odd: 48.9, betAmount: 10000 },
      10: { odd: 72.9, betAmount: 5000 }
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
      { id: "m13", time: "12.13 22:00", league: "스페인 라리가", type: "H-1.0", home: "아틀레티코 마드리드", away: "발렌시아", pickTarget: "home", odd: "1.93", combs: [7, 8, 9, 10] },
      { id: "m14", time: "12.13 22:30", league: "네덜란드 에레디비시", type: "H+1.0", home: "흐로닝언", away: "페예노르트", pickTarget: "draw", odd: "3.75", combs: [9, 10] },
      { id: "m15", time: "12.13 22:30", league: "네덜란드 에레디비시", type: "승무패", home: "흐로닝언", away: "페예노르트", pickTarget: "away", odd: "1.80", combs: [7] },
      { id: "m16", time: "12.13 23:30", league: "독일 분데스리가", type: "승무패", home: "FSV마인츠05", away: "SC프라이부르크", pickTarget: "away", odd: "2.55", combs: [7, 8, 9, 10] },
      { id: "m17", time: "12.14 00:45", league: "네덜란드 에레디비시", type: "승무패", home: "AZ알크마르", away: "NEC네이메헌", pickTarget: "away", odd: "3.95", combs: [8, 10] },
      { id: "m11", time: "12.14 01:30", league: "독일 분데스리가", type: "H+1.0", home: "TSG1899 호펜하임", away: "바이에른 뮌헨", pickTarget: "away", odd: "2.65", combs: [4, 5, 9] },
      { id: "m12", time: "12.14 01:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "코번트리 시티", away: "애스턴 빌라", pickTarget: "home", odd: "3.30", combs: [5, 7, 8] }
    ]
  },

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
  }
];
