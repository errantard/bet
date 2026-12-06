// ===== 프로토 회차 데이터 (회차 작업은 이 파일만 수정) =====
// ROUNDS: 진행중 회차 목록 (최근 2개 유지 — 새 회차 추가 시 바로 앞 회차는 그대로 두고 그 이전 회차는 삭제)
// 회차마다 { round, combos, matches } / 경기 id는 회차 안에서만 고유 (결과는 Supabase에 회차별로 따로 저장)
// combos: 조합번호: { odd: 총배당, betAmount: 구매금액 }  ← 조합 번호 = 구매 순서
// matches: 킥오프 순서 / type: "승무패" | "H-1.0" | "H+1.0" | "U/O 3.5"(언더오버: home=언더, away=오버)
// pickTarget: "home"(승) | "draw"(무) | "away"(패) / combs: 이 경기가 들어간 조합 번호들
window.ROUNDS = [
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
  },

  {
    round: "144",

    // ※ 회차 중간 추가분은 기존 id 유지 + 새 경기 m20~m24(1차 추가), m25~m30(2차 추가) (이미 입력한 결과 보존용)

    combos: {
      1: { odd: 38.0, betAmount: 20000 },
      2: { odd: 49.3, betAmount: 7500 },
      3: { odd: 50.1, betAmount: 10000 },
      4: { odd: 53.8, betAmount: 10000 },
      5: { odd: 39.3, betAmount: 7500 },
      6: { odd: 28.0, betAmount: 10000 },
      7: { odd: 20.3, betAmount: 25000 },
      8: { odd: 56.8, betAmount: 10000 },
      9: { odd: 44.2, betAmount: 5000 },
      10: { odd: 111.8, betAmount: 5000 },
      11: { odd: 27.6, betAmount: 10000 },
      12: { odd: 29.2, betAmount: 15000 },
      13: { odd: 36.4, betAmount: 15000 },
      14: { odd: 27.1, betAmount: 10000 },
      15: { odd: 19.6, betAmount: 10000 }
    },

    matches: [
      { id: "m1", time: "12.04 18:30", league: "일본 J1리그", type: "U/O 3.5", home: "FC도쿄", away: "가와사키 프론탈레", pickTarget: "home", odd: "1.53", combs: [1] },
      { id: "m21", time: "12.04 18:30", league: "일본 J1리그", type: "H-1.0", home: "FC도쿄", away: "가와사키 프론탈레", pickTarget: "draw", odd: "3.45", combs: [10] },
      { id: "m2", time: "12.05 04:45", league: "이탈리아 세리에A", type: "H+1.0", home: "볼로냐", away: "AS로마", pickTarget: "away", odd: "2.60", combs: [4] },
      { id: "m20", time: "12.05 04:45", league: "이탈리아 세리에A", type: "승무패", home: "볼로냐", away: "AS로마", pickTarget: "away", odd: "1.54", combs: [9, 10, 12] },
      { id: "m3", time: "12.05 13:00", league: "일본 J1리그", type: "승무패", home: "제프 유나이티드", away: "가시마 앤틀러스", pickTarget: "home", odd: "4.30", combs: [2, 10] },
      { id: "m4", time: "12.05 14:00", league: "일본 J1리그", type: "승무패", home: "도쿄 베르디", away: "교토 상가FC", pickTarget: "away", odd: "2.33", combs: [2, 3, 4, 6, 8, 9, 10, 12] },
      { id: "m5", time: "12.05 15:00", league: "일본 J1리그", type: "승무패", home: "세레소 오사카", away: "미토 홀리호크", pickTarget: "away", odd: "3.45", combs: [5, 9] },
      { id: "m22", time: "12.05 16:30", league: "K리그2", type: "승무패", home: "서울 이랜드", away: "대구FC", pickTarget: "home", odd: "2.10", combs: [9, 10] },
      { id: "m6", time: "12.05 22:00", league: "스페인 라리가", type: "승무패", home: "라싱 산탄데르", away: "데포르티보 아코루냐", pickTarget: "home", odd: "2.11", combs: [3] },
      { id: "m7", time: "12.05 23:30", league: "독일 분데스리가", type: "승무패", home: "RB라이프치히", away: "FSV마인츠05", pickTarget: "home", odd: "1.43", combs: [6] },
      { id: "m8", time: "12.05 23:30", league: "독일 분데스리가", type: "H-1.0", home: "RB라이프치히", away: "FSV마인츠05", pickTarget: "home", odd: "2.14", combs: [3, 7, 8] },
      { id: "m9", time: "12.05 23:30", league: "독일 분데스리가", type: "승무패", home: "SC프라이부르크", away: "TSG1899 호펜하임", pickTarget: "home", odd: "1.70", combs: [2, 3, 5, 7, 8, 9, 12, 13] },
      { id: "m10", time: "12.05 23:30", league: "독일 분데스리가", type: "H-1.0", home: "SC프라이부르크", away: "TSG1899 호펜하임", pickTarget: "home", odd: "2.90", combs: [6, 11] },
      { id: "m11", time: "12.05 23:30", league: "독일 분데스리가", type: "승무패", home: "아우크스부르크", away: "쾰른", pickTarget: "home", odd: "1.89", combs: [2, 6] },
      { id: "m12", time: "12.06 00:00", league: "잉글랜드 챔피언십", type: "승무패", home: "스토크 시티", away: "퀸즈파크 레인저스", pickTarget: "home", odd: "2.20", combs: [5, 8, 11, 12, 13] },
      { id: "m13", time: "12.06 04:00", league: "네덜란드 에레디비시", type: "승무패", home: "AZ알크마르", away: "PSV에인트호번", pickTarget: "away", odd: "1.99", combs: [5, 7, 8, 11] },
      { id: "m23", time: "12.06 09:30", league: "미국 메이저리그사커", type: "승무패", home: "뉴잉글랜드 레볼루션", away: "콜럼버스 크루", pickTarget: "home", odd: "2.17", combs: [11, 12, 13] },
      { id: "m25", time: "12.06 15:00", league: "호주 A리그", type: "승무패", home: "시드니FC", away: "멜버른 빅토리", pickTarget: "home", odd: "2.12", combs: [15] },
      { id: "m26", time: "12.06 15:00", league: "일본 J1리그", type: "승무패", home: "감바 오사카", away: "요코하마 F마리노스", pickTarget: "home", odd: "2.05", combs: [14, 15] },
      { id: "m27", time: "12.06 16:00", league: "일본 J1리그", type: "승무패", home: "가시와 레이솔", away: "아비스파 후쿠오카", pickTarget: "home", odd: "1.40", combs: [14] },
      { id: "m28", time: "12.06 16:00", league: "일본 J1리그", type: "H-1.0", home: "가시와 레이솔", away: "아비스파 후쿠오카", pickTarget: "home", odd: "2.31", combs: [15] },
      { id: "m29", time: "12.06 20:30", league: "이탈리아 세리에A", type: "승무패", home: "제노아", away: "토리노", pickTarget: "home", odd: "1.95", combs: [14, 15] },
      { id: "m14", time: "12.06 23:00", league: "이탈리아 세리에A", type: "승무패", home: "SS라치오", away: "아탈란타BC", pickTarget: "home", odd: "1.81", combs: [1, 4] },
      { id: "m15", time: "12.06 23:30", league: "독일 분데스리가", type: "승무패", home: "샬케04", away: "도르트문트", pickTarget: "away", odd: "1.53", combs: [2, 3, 4, 5, 6, 7, 8] },
      { id: "m16", time: "12.06 23:30", league: "독일 분데스리가", type: "H+1.0", home: "샬케04", away: "도르트문트", pickTarget: "away", odd: "2.50", combs: [1] },
      { id: "m17", time: "12.07 01:30", league: "잉글랜드 프리미어리그", type: "승무패", home: "토트넘 홋스퍼", away: "아스널", pickTarget: "away", odd: "1.83", combs: [1, 3, 4, 7, 13, 14] },
      { id: "m18", time: "12.07 04:45", league: "프랑스 리그1", type: "승무패", home: "올랭피크드 마르세유", away: "OGC니스", pickTarget: "home", odd: "1.75", combs: [4, 14] },
      { id: "m19", time: "12.07 04:45", league: "프랑스 리그1", type: "H-1.0", home: "올랭피크드 마르세유", away: "OGC니스", pickTarget: "home", odd: "3.00", combs: [1] },
      { id: "m30", time: "12.07 05:00", league: "스페인 라리가", type: "승무패", home: "아틀레티코 마드리드", away: "레알 베티스", pickTarget: "home", odd: "1.51", combs: [14] },
      { id: "m24", time: "12.07 05:00", league: "스페인 라리가", type: "H-1.0", home: "아틀레티코 마드리드", away: "레알 베티스", pickTarget: "home", odd: "2.45", combs: [13] }
    ]
  }
];
