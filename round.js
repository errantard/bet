// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
  {
    round: "142",

    combos: {
      1: { odd: 5.3, betAmount: 30000 },
      2: { odd: 6.1, betAmount: 30000 },
      3: { odd: 15.8, betAmount: 20000 },
      4: { odd: 6.4, betAmount: 20000 }
    },

    // ※ 회차 중간 추가분은 기존 id(m1~m3) 유지 + 새 경기 m4~m7 (이미 입력한 결과 보존용)
    // ※ m2 조합2는 구매 배당 1.87 (조합 총배당 6.1로 당첨금 계산)

    matches: [
      { id: "m1", time: "11.30 10:30", league: "NBA", type: "H-2.5", home: "골든스테이트 워리어스", away: "LA 클리퍼스", pickTarget: "home", odd: "1.66", combs: [1] },
      { id: "m2", time: "11.30 19:00", league: "WKBL", type: "승패", home: "우리은행 우리WON", away: "신한은행 에스버드", pickTarget: "away", odd: "1.59", combs: [1, 2] },
      { id: "m5", time: "11.30 19:00", league: "WKBL", type: "승5패", home: "우리은행 우리WON", away: "신한은행 에스버드", pickTarget: "away", odd: "2.90", combs: [3] },
      { id: "m7", time: "12.01 10:00", league: "NBA", type: "승패", home: "댈러스 매버릭스", away: "보스턴 셀틱스", pickTarget: "home", odd: "1.97", combs: [4] },
      { id: "m3", time: "12.02 05:00", league: "잉글랜드 프리미어리그", type: "승무패", home: "코번트리 시티", away: "입스위치 타운", pickTarget: "home", odd: "2.01", combs: [1, 2, 3, 4] },
      { id: "m4", time: "12.02 19:00", league: "K리그2", type: "승무패", home: "서울 이랜드", away: "부산 아이파크", pickTarget: "home", odd: "1.61", combs: [2, 4] },
      { id: "m6", time: "12.02 19:00", league: "K리그2", type: "H-1.0", home: "서울 이랜드", away: "부산 아이파크", pickTarget: "home", odd: "2.70", combs: [3] }
    ]
  },

  {
    round: "143",

    // ※ 회차 중간 추가분은 기존 id(m1~m14) 유지 + 새 경기 m15~m18 (이미 입력한 결과 보존용)

    combos: {
      1: { odd: 20.9, betAmount: 20000 },
      2: { odd: 24.9, betAmount: 20000 },
      3: { odd: 68.9, betAmount: 10000 },
      4: { odd: 30.0, betAmount: 10000 },
      5: { odd: 37.5, betAmount: 10000 },
      6: { odd: 15.6, betAmount: 20000 },
      7: { odd: 127.2, betAmount: 10000 },
      8: { odd: 27.7, betAmount: 5000 },
      9: { odd: 17.4, betAmount: 10000 }
    },

    matches: [
      { id: "m1", time: "12.02 19:00", league: "K리그2", type: "H-1.0", home: "서울 이랜드", away: "부산 아이파크", pickTarget: "home", odd: "2.70", combs: [1] },
      { id: "m2", time: "12.02 19:00", league: "AFC 챔피언스리그2", type: "H-1.0", home: "FC서울", away: "멜버른 빅토리", pickTarget: "home", odd: "2.26", combs: [6] },
      { id: "m3", time: "12.03 02:00", league: "독일 FA컵", type: "승무패", home: "바이어04 레버쿠젠", away: "RB라이프치히", pickTarget: "away", odd: "2.85", combs: [5, 7] },
      { id: "m4", time: "12.03 03:00", league: "스페인 라리가", type: "H+1.0", home: "레알 소시에다드", away: "레알 마드리드", pickTarget: "away", odd: "1.93", combs: [1] },
      { id: "m5", time: "12.03 04:30", league: "잉글랜드 프리미어리그", type: "H-1.0", home: "첼시", away: "크리스털 팰리스", pickTarget: "home", odd: "2.30", combs: [3] },
      { id: "m6", time: "12.03 04:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "헐 시티", away: "노팅엄 포리스트", pickTarget: "home", odd: "3.40", combs: [7] },
      { id: "m7", time: "12.03 04:45", league: "독일 FA컵", type: "H+1.0", home: "프랑크푸르트", away: "도르트문트", pickTarget: "draw", odd: "3.90", combs: [3, 4] },
      { id: "m8", time: "12.03 05:15", league: "잉글랜드 프리미어리그", type: "승무패", home: "AFC본머스", away: "브라이턴&호브 앨비언", pickTarget: "home", odd: "1.98", combs: [2, 3, 4, 5, 6, 7] },
      { id: "m9", time: "12.03 05:15", league: "잉글랜드 프리미어리그", type: "승무패", home: "뉴캐슬 유나이티드", away: "맨체스터 유나이티드", pickTarget: "home", odd: "2.05", combs: [3, 4] },
      { id: "m10", time: "12.03 09:00", league: "미국 메이저리그사커", type: "승무패", home: "뉴잉글랜드 레볼루션", away: "필라델피아 유니언", pickTarget: "home", odd: "2.55", combs: [1, 2, 5, 7] },
      { id: "m11", time: "12.03 10:30", league: "미국 메이저리그사커", type: "승무패", home: "세인트루이스 시티SC", away: "LAFC", pickTarget: "away", odd: "2.21", combs: [6] },
      { id: "m12", time: "12.03 12:00", league: "미국 메이저리그사커", type: "승무패", home: "새너제이 어스퀘이크스", away: "휴스턴 다이너모FC", pickTarget: "home", odd: "1.89", combs: [2, 3, 4] },
      { id: "m15", time: "12.03 19:00", league: "KBL", type: "승5패", home: "창원LG 세이커스", away: "안양정관장 레드부스터스", pickTarget: "away", odd: "2.80", combs: [8, 9] },
      { id: "m16", time: "12.04 05:00", league: "이탈리아 FA컵", type: "H-1.0", home: "유벤투스", away: "US사수올로", pickTarget: "home", odd: "1.80", combs: [8, 9] },
      { id: "m17", time: "12.04 05:00", league: "잉글랜드 프리미어리그", type: "승무패", home: "토트넘 홋스퍼", away: "풀럼", pickTarget: "home", odd: "1.59", combs: [8] },
      { id: "m13", time: "12.04 18:30", league: "일본 J1리그", type: "승무패", home: "FC도쿄", away: "가와사키 프론탈레", pickTarget: "home", odd: "1.57", combs: [1, 6] },
      { id: "m14", time: "12.04 18:30", league: "일본 J1리그", type: "H-1.0", home: "FC도쿄", away: "가와사키 프론탈레", pickTarget: "home", odd: "2.60", combs: [2, 5, 7] },
      { id: "m18", time: "12.04 18:30", league: "일본 J1리그", type: "H-1.0", home: "FC도쿄", away: "가와사키 프론탈레", pickTarget: "draw", odd: "3.45", combs: [8, 9] }
    ]
  }
];
