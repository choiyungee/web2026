// ============================================================================
// 부산광역시 2027년 예산안 인터랙티브 웹 리포트 (MBE Pastel Neo-Memphis Edition)
// Data Source: 11-9(월) 보도자료_요약_시각화.pdf & 11-9(월) 보도자료_요약.md
// ============================================================================

const SUMMARY_PDF_URL = './assets/11-9(%EC%9B%94)%20%EB%B3%B4%EB%8F%84%EC%9E%90%EB%A3%8C_%EC%9A%94%EC%95%BD_%EC%8B%9C%EA%B0%81%ED%99%94.pdf';
const SUMMARY_PDF_FILENAME = '11-9(월)_보도자료_요약_시각화.pdf';

// 1. Waterfall Bridge Data (Page 1)
const waterfallSteps = [
  {
    id: 'base',
    label: '2026 당초',
    tag: '17조 9,311억',
    heightPct: 58,
    offsetBottomPct: 0,
    color: '#E5E7EB',
    desc: '2026년 당초 예산 총계 17조 9,311억 원에서 출발합니다.'
  },
  {
    id: 'gen',
    label: '일반회계 증',
    tag: '+1조 1,230억',
    heightPct: 26,
    offsetBottomPct: 58,
    color: '#F7B4C6',
    desc: '일반회계가 14조 4,046억 → 15조 5,276억 원으로 +1조 1,230억 원(+7.8%) 확대되었습니다.'
  },
  {
    id: 'etc',
    label: '기타특별 증',
    tag: '+3,245억',
    heightPct: 11,
    offsetBottomPct: 84,
    color: '#B5B6E6',
    desc: '기타 특별회계가 2조 6,051억 → 2조 9,296억 원으로 +3,245억 원(+12.5%) 증가했습니다.'
  },
  {
    id: 'pub',
    label: '공기업 감',
    tag: '-273억',
    heightPct: 4,
    offsetBottomPct: 91,
    color: '#EAC6D0',
    desc: '공기업 특별회계는 9,214억 → 8,941억 원으로 -273억 원(-3.0%) 조정되었습니다.'
  },
  {
    id: 'final',
    label: '2027 예산안',
    tag: '19조 3,513억',
    heightPct: 91,
    offsetBottomPct: 0,
    color: '#101010',
    textLight: true,
    desc: '순증 +1조 4,202억 원(+7.9%)을 기록하며 총 19조 3,513억 원 규모의 2027년 예산안이 편성되었습니다.'
  }
];

// 2. Donut Slices (Page 2)
const accountSlices = [
  {
    id: 'general',
    name: '일반회계',
    share: 80.2,
    amountText: '15조 5,276억',
    deltaText: '+7.8% (+1조 1,230억)',
    color: '#F7B4C6',
    note: '전체 예산의 80.2%를 차지하며 해양수도·민생경제·시민행복 핵심 사업을 뒷받침합니다.'
  },
  {
    id: 'special-etc',
    name: '기타특별회계',
    share: 15.2,
    amountText: '2조 9,296억',
    deltaText: '+12.5% (+3,245억)',
    color: '#B5B6E6',
    note: '전년 대비 +12.5% 증가하여 광역교통·도시재생·특화회계 투자를 확대합니다.'
  },
  {
    id: 'special-pub',
    name: '공기업특별회계',
    share: 4.6,
    amountText: '8,941억',
    deltaText: '-3.0% (-273억)',
    color: '#EAC6D0',
    note: '상·하수도 및 지역개발 등 공기업 특별회계로 건전 재정 기조 아래 효율화했습니다.'
  }
];

// 3. 16대 중점추진과제 데이터 (Page 3)
const sixteenTasks = [
  { id: 1, cat: '혁신경제', catKey: 'econ', name: '청년이 모여드는 미래도시', growth: 69.6, budgetEok: 1089, budgetStr: '1,089억', deltaEok: 447, deltaStr: '+447억', detail: '부산청년 첫경력 보장(공공 84억·민간 177억), 청년 자산형성 지원 확대(187억, 7천 명), 월세플러스 월 20만 원(25억), 중소기업 근속장려금(35억)' },
  { id: 2, cat: '혁신경제', catKey: 'econ', name: '민생경제 활력 제고', growth: 58.2, budgetEok: 3858, budgetStr: '3,858억', deltaEok: 1420, deltaStr: '+1,420억', detail: '동백전 총 1.5조 원 발행(연중 10% 캐시백, 예산 1,200억), 소상공인특별자금(663억)·중기운전자금(465억) 이차보전, 1만 원 임대료 빈점포 50곳(5억)' },
  { id: 3, cat: '해양수도', catKey: 'marine', name: '해양 AI 대전환 선도도시', growth: 52.5, budgetEok: 1040, budgetStr: '1,040억', deltaEok: 358, deltaStr: '+358억', detail: 'K-해양 AI벨트(5억), 명지녹산 에코마린 AX 실증산단(26억)·엣지 AI 데이터 실증센터(21억), 중소기업·소상공인 AI 에이전트(10억), 지능형 교통 신호체계(19억)' },
  { id: 4, cat: '해양수도', catKey: 'marine', name: '해양수도 핵심기반 구축', growth: 49.8, budgetEok: 2645, budgetStr: '2,645억', deltaEok: 879, deltaStr: '+879억', detail: '유치기업 보조금(377억)·지방투자촉진(343억), 해운기업 이전(20억), 수산식품 클러스터(262억), 암남동 방재호안 2단계(250억), 북극항로 시범운항·함정 MRO(38억)' },
  { id: 5, cat: '해양수도', catKey: 'marine', name: '시민 체감 스포츠 도시', growth: 28.1, budgetEok: 2376, budgetStr: '2,376억', deltaEok: 521, deltaStr: '+521억', detail: '전국(장애인) 생활체육대축전(93억), 유휴 공공용지 생활체육시설(80억), 반다비 체육센터(66억), 화명 야외수영장 사계절 시설(31억), 낙동강 파크골프 통합예약제(19억)' },
  { id: 6, cat: '균형성장', catKey: 'balance', name: '저탄소 그린·파크시티', growth: 28.0, budgetEok: 4570, budgetStr: '4,570억', deltaEok: 1001, deltaStr: '+1,001억', detail: '전기자동차 9,400대 구매지원(903억), 동천본류 비점오염 저감(133억), 시민 기후보험 가입 지원(8억), 사상숲체험 교육관(33억), 동물원 시설 개선(30억)' },
  { id: 7, cat: '균형성장', catKey: 'balance', name: '현장중심 스마트 안전도시', growth: 27.8, budgetEok: 2009, budgetStr: '2,009억', deltaEok: 437, deltaStr: '+437억', detail: '공장·창고 화재안전 실태조사(24억, 9,083동), 소방차량 16대(55억)·특수구급차 21대(38억), 자연재해위험지 16곳·풍수해 3곳·붕괴위험지 3곳 정비' },
  { id: 8, cat: '해양수도', catKey: 'marine', name: '라이프스타일 관광도시', growth: 18.0, budgetEok: 4028, budgetStr: '4,028억', deltaEok: 615, deltaStr: '+615억', detail: '벡스코 제3전시장 착공(190억), 관광수용태세 개선(120억), 노후 숙박 밸류업 1,000억 대출 이차보전, 아미산 낙조(34억)·화명에코파크(24억), 크루즈 마케팅(27억)' },
  { id: 9, cat: '시민행복', catKey: 'welfare', name: '두터운 복지 상생도시', growth: 15.8, budgetEok: 43438, budgetStr: '4조 3,438억', deltaEok: 5928, deltaStr: '+5,928억', detail: '장애인연금 3급 단일장애 확대(1,212억), 우선드림긴급복지 신설(긴급복지 372억), 부산형 통합돌봄 2만 명 확대(160억), 전세피해 월세 지원 3년 연장(16억)' },
  { id: 10, cat: '시민행복', catKey: 'welfare', name: '건강한 삶 안심도시', growth: 11.3, budgetEok: 2923, budgetStr: '2,923억', deltaEok: 296, deltaStr: '+296억', detail: '산모신생아 건강관리(171억, 1.1만 명), 부산 어린이병원 건립(100억), 24시간 소아응급 2곳·해돋이 어린이병원 2곳(4억), 계약형 지역필수의사제 26명(13억)' },
  { id: 11, cat: '시민행복', catKey: 'welfare', name: '활기찬 내일 행복도시', growth: 8.3, budgetEok: 30332, budgetStr: '3조 332억', deltaEok: 2317, deltaStr: '+2,317억', detail: '기초연금 34.9만→38만 원 확대(2조 3,931억), 보훈명예수당 월 5→6만 원 인상(45억), 노인요양 종사자 복지수당 확대(29억), 50+복합지원센터(19억)' },
  { id: 12, cat: '시민행복', catKey: 'welfare', name: '따뜻한 가정 돌봄도시', growth: 8.2, budgetEok: 13847, budgetStr: '1조 3,847억', deltaEok: 1053, deltaStr: '+1,053억', detail: '아동수당 만 10세 미만 확대(1,976억), 교사 대 아동비율 개선(341억), 아이맞이지원금 신설(330억), 아동기본수당 신설(133억), 혼인지원금 100만 원(118억)' },
  { id: 13, cat: '혁신경제', catKey: 'econ', name: '지역산업 혁신생태계', growth: 7.6, budgetEok: 1343, budgetStr: '1,343억', deltaEok: 95, deltaStr: '+95억', detail: '전력반도체 특화단지 테스트베드(151억), 해양수도 벤처펀드(50억), 그린스타트업타운(30억)·글로벌 창업허브(20억) 마무리, SMR 제작지원센터(24억)' },
  { id: 14, cat: '균형성장', catKey: 'balance', name: '지속가능 시민교통 체계', growth: 6.0, budgetEok: 7034, budgetStr: '7,034억', deltaEok: 401, deltaStr: '+401억', detail: '2027년 5월 동백패스·K-패스를 ‘부산형 대중교통 통합패스’로 일원화(환급 555억·통합할인제 200억), 도시철도 양산선 개통 및 2호선 연결 운영(38억)' },
  { id: 15, cat: '균형성장', catKey: 'balance', name: '미래지향적 도시공간 혁신', growth: 3.9, budgetEok: 3906, budgetStr: '3,906억', deltaEok: 146, deltaStr: '+146억', detail: '중앙대로 확장공사 마무리(558억), 엄궁대교(530억)·승학터널(286억) 건설, 수정산터널 통행료 무료화 지원(186억, 27.4월~), 노후 주거지 도시재생 12곳' },
  { id: 16, cat: '혁신경제', catKey: 'econ', name: '미래성장 인재·연구혁신', growth: 1.1, budgetEok: 3742, budgetStr: '3,742억', deltaEok: 40, deltaStr: '+40억', detail: '지역성장 인재양성체계 구축(1,440억), 동남권 공유대학 운영(45억), 동남권 자율 R&D(15억), 부산청년미래인재학교(15억), 탄성소재연구소·중입자치료센터 개소' }
];

// 4. 분야별 심층 시각화 데이터 (Page 4 & Page 5)
const deepDiveData = {
  marine: {
    badge: '➊ 해양수도',
    title: '세계를 연결하는 해양수도 (1조 89억 원, +30.7%)',
    tag: '해양기반 · AI · 관광 · 스포츠',
    maxVal: 400,
    projects: [
      { name: '유치기업 보조금 (11개 기업)', v26: 200, v27: 377, badge: '확대', prevText: '전년 200억' },
      { name: '지방투자촉진 보조금 (4개사)', v26: 205, v27: 343, badge: '확대', prevText: '전년 205억' },
      { name: '수산식품산업 클러스터 조성', v26: 100, v27: 262, badge: '+162%', prevText: '전년 100억' },
      { name: '암남동 방재호안 2단계 정비', v26: 50, v27: 250, badge: '+400%', prevText: '전년 50억' },
      { name: '벡스코 제3전시장 본공사 착공', v26: 240, v27: 190, badge: '착공', prevText: '전년 240억' },
      { name: '관광수용태세 개선사업 지원', v26: 1, v27: 120, badge: '대폭확대', prevText: '전년 1억' },
      { name: '전국(장애인) 생활체육대축전', v26: 0, v27: 93, badge: '신규', prevText: '전년 -' },
      { name: '방산혁신클러스터 함정 MRO', v26: 0, v27: 38, badge: '신규', prevText: '전년 -' }
    ],
    cards: [
      { title: '해운·북극항로 거점', body: '해운기업 이주정착금(1인 200만 원, 20억), 북극항로 친환경 유류비(5억)·연관산업(5억), 부울경 광역급행열차 TRX 타당성(7억)' },
      { title: '해양 AI 대전환', body: 'K-해양 AI벨트(5억), 명지녹산 AX 실증산단(26억)·엣지 데이터센터(21억), 중소기업·소상공인 AI 에이전트 보급(10억)' },
      { title: '체류형 관광·마이스', body: '노후 숙박 밸류업(대출 1,000억 이차보전), 크루즈 유치·수용태세(27억), 세계항구도시협회 총회(14억)·세계유산 포럼(20억)' },
      { title: '생활체육·스포츠', body: '유휴 공공용지 체육시설 10개소(80억), 반다비 체육센터(66억), 화명 4계절 수영장(31억), 낙동강 파크골프 통합예약제(19억)' }
    ]
  },
  econ: {
    badge: '➋ 혁신경제도시',
    title: '미래를 열어가는 혁신경제도시 (1조 32억 원, +24.9%)',
    tag: '민생 · 첨단산업 · 인재 · 청년',
    maxVal: 1250,
    lavender: true,
    projects: [
      { name: '지역사랑상품권 인센티브 (1.5조 발행)', v26: 500, v27: 1200, badge: '+140%', prevText: '전년 500억' },
      { name: '소상공인특별자금 이차보전금', v26: 236, v27: 663, badge: '+181%', prevText: '전년 236억' },
      { name: '중소기업운전자금 이차보전금', v26: 230, v27: 465, badge: '+102%', prevText: '전년 230억' },
      { name: '부산청년 첫경력 보장 (공공+민간)', v26: 0, v27: 261, badge: '신규', prevText: '전년 -' },
      { name: '청년 자산형성 지원 (6천→7천 명)', v26: 133, v27: 187, badge: '확대', prevText: '전년 133억' },
      { name: '전력반도체 특화단지 테스트베드', v26: 52, v27: 151, badge: '+190%', prevText: '전년 52억' },
      { name: '해양수도 벤처펀드 조성', v26: 0, v27: 50, badge: '신규', prevText: '전년 -' },
      { name: '동남권 공유대학 운영 (부산대)', v26: 0, v27: 45, badge: '신규', prevText: '전년 -' }
    ],
    cards: [
      { title: '민생·금융 버팀목', body: '동백전 연중 10% 캐시백(월 50만 한도), 신규 정책자금 1조 3,220억 원 이차보전, 신용보증재단 출연 52억, 1만 원 빈점포 50곳' },
      { title: '첨단산업·창업허브', body: '그린스타트업타운(30억)·글로벌창업허브 부산(20억) 조성 마무리, SMR 보조기기 센터(24억), 서부산스마트밸리(15억)' },
      { title: '지역 R&D·인재양성', body: '지역성장 인재양성체계(1,440억), 동남권 자율 R&D(15억), 탄성소재연구소(8억)·중입자치료센터(2억) 개소, 청년미래인재학교(15억)' },
      { title: '부산형 청년 뉴딜', body: '미취업 청년 1,000명 1년 일경험(공공 300·민간 700), 3년 근속장려금 최대 240만 원(35억), 청년 월세플러스 월 20만 원(25억)' }
    ]
  },
  balance: {
    badge: '➌ 균형성장도시',
    title: '어디나 살기좋은 균형성장도시 (1조 7,519억 원, +12.8%)',
    tag: '도시공간 · 안전 · 기후 · 교통',
    maxVal: 950,
    projects: [
      { name: '전기자동차 구매지원 (9,400대)', v26: 794, v27: 903, badge: '확대', prevText: '전년 794억' },
      { name: '중앙대로 확장공사 (27.6. 준공)', v26: 710, v27: 558, badge: '마무리', prevText: '전년 710억' },
      { name: '대중교통비 환급 지원 (통합패스)', v26: 450, v27: 555, badge: '확대', prevText: '전년 450억' },
      { name: '엄궁대교 건설 (2.91km, 6차로)', v26: 385, v27: 530, badge: '확대', prevText: '전년 385억' },
      { name: '승학터널 민간투자사업 (7.69km)', v26: 127, v27: 286, badge: '+125%', prevText: '전년 127억' },
      { name: '수정산터널 재정지원 (통행 무료화)', v26: 126, v27: 186, badge: '무료화', prevText: '전년 126억' },
      { name: '동천본류 비점오염 저감 (27.12. 준공)', v26: 80, v27: 133, badge: '마무리', prevText: '전년 80억' }
    ],
    cards: [
      { title: '미래지향 도시공간', body: '중앙대로 확장 마무리, 엄궁대교·승학터널 확충, 2027년 4월 수정산터널 무료화, 망미·부곡3지구 등 도시재생 12곳 생활환경 개선' },
      { title: '스마트 안전도시', body: '공장·창고 9,083동 화재안전 조사(24억), 특수구급차 21대·소방차 16대 보강, 민락1·반여1·영선3 등 재해위험지 22곳 정비' },
      { title: '저탄소 그린·파크', body: '시민 기후보험 신규 지원(온열·한랭 진단비 10만·사망위로금 300만 원), 전기차 9,400대 보급, 사상숲체험 교육관·어린이대공원 정비' },
      { title: '지속가능 시민교통', body: '2027년 5월 동백패스·K-패스를 ‘부산형 대중교통 통합패스’로 일원화(통합할인제 200억 별도), 도시철도 양산선 연결 운영(38억)' }
    ]
  },
  welfare: {
    badge: '➍ 시민행복도시',
    title: '모두가 건강한 시민행복도시 (9조 540억 원, +11.9%)',
    tag: '생애주기 맞춤형 복지 · 돌봄 · 의료',
    maxVal: 1300,
    lavender: true,
    projects: [
      { name: '장애인연금 지원 확대 (3급 단일장애)', v26: 1050, v27: 1212, badge: '확대', prevText: '대상 확대' },
      { name: '어린이집 교사 대 아동비율 개선', v26: 0, v27: 341, badge: '신규', prevText: '0세 1:2·1세 1:4' },
      { name: '아이맞이지원금 지급 (첫째 1천만~)', v26: 0, v27: 330, badge: '신규', prevText: '최대 1,500만' },
      { name: '산모신생아 건강관리 (1.1만 명)', v26: 120, v27: 171, badge: '확대', prevText: '7.5천→1.1만명' },
      { name: '부산형 통합돌봄 확대 (2만 명)', v26: 78, v27: 160, badge: '+105%', prevText: '전년 78억' },
      { name: '아동기본수당 신설 (월 20~50만)', v26: 0, v27: 133, badge: '신규', prevText: '가정보육 +30만' },
      { name: '신혼부부 혼인지원금 (가구당 100만)', v26: 0, v27: 118, badge: '신규', prevText: '신규 도입' },
      { name: '부산 어린이병원 건립 추진', v26: 30, v27: 100, badge: '확대', prevText: '공공소아의료' }
    ],
    cards: [
      { title: '결혼 · 출산 (돌봄 15.3%)', body: '혼인지원금 가구당 100만 원(118억), 아이맞이지원금 신설(첫째 1,000만 · 둘째 1,200만 · 셋째 이후 1,500만 원, 330억)' },
      { title: '보육 · 아동·청소년', body: '0세반 1:2·1세반 1:4 비율 개선(341억), 아동수당 만 10세 미만 확대(1,976억), 아동기본수당 월 20~50만 원, 공공생리대 지원(22억)' },
      { title: '취약계층 안전망 (상생 48.0%)', body: '위기가구 생계비 30만 원 선지급 ‘우선드림긴급복지’ 신설, 발달장애인 배상책임보험(7억), 전세피해 월세 지원 2→3년 연장' },
      { title: '어르신 · 공공의료 (행복 33.5%)', body: '기초연금 월 38만 원 인상(2조 3,931억), 보훈명예수당 월 6만 원, 해돋이 어린이병원 2곳·24시 소아응급 2곳·필수의사 26명 지원' }
    ]
  }
};

// 5. 2027년 시민 체감 인프라·교통 로드맵 (Page 5)
const roadmapMilestones = [
  {
    period: '2027. 01',
    title: '도시철도 양산선 개통',
    short: '2호선 연결구간 운영 (38억)',
    budget: '운영지원 38억 원',
    impact: '부산 도시철도 2호선과 양산선 연결구간이 개통되어 동남권 광역 출퇴근 이동 시간이 단축되고 북부권 대중교통 접근성이 크게 향상됩니다.'
  },
  {
    period: '2027. 02',
    title: '화명에코파크 착공',
    short: '낙동선셋·가족애놀이터 (24억)',
    budget: '조성비 24억 원 + 수영장 31억 원',
    impact: '낙동선셋 화명에코파크 및 가족애놀이터가 착공하며, 화명 야외수영장 사계절 놀이시설과 연계한 서부산권 수변 힐링 명소가 조성됩니다.'
  },
  {
    period: '2027. 04',
    title: '수정산터널 통행 무료화',
    short: '민자종료 무료화 & 벡스코3 착공',
    budget: '재정지원 186억 / 벡스코3 190억',
    impact: '2027년 4월부터 민자운영 종료에 맞춰 수정산터널 통행료가 전면 무료화되며, 글로벌 MICE 핵심 인프라인 벡스코 제3전시장 본공사가 착공합니다.'
  },
  {
    period: '2027. 05',
    title: '부산형 대중교통 통합패스',
    short: '동백패스·K-패스 일원화 시행',
    budget: '환급 555억 · 통합할인 200억',
    impact: '이원화되어 있던 동백패스와 K-패스를 2027년 5월부터 ‘부산형 대중교통 통합패스’로 일원화해 한 장의 카드로 더 편리하고 두터운 환급 혜택을 제공합니다.'
  },
  {
    period: '2027. 06~08',
    title: '중앙대로·유라시아·엄궁',
    short: '6월 중앙대로 · 7월 관문 · 8월 체육센터',
    budget: '중앙대로 558억 · 유라시아 18억',
    impact: '6월 중앙대로 확장공사 준공, 7월 유라시아플랫폼 글로벌 관문 관광거점 개소, 8월 엄궁 생활밀착형 국민체육센터가 순차적으로 시민을 맞이합니다.'
  },
  {
    period: '2027. 하반기',
    title: '핵심 미래·생활 인프라 준공',
    short: '중입자·탄성·사상숲·동천·반다비',
    budget: '동천 133억 · 반다비 66억 등',
    impact: '중입자치료센터·탄성소재연구소 개소와 함께 사상숲체험 교육관, 동천본류 비점오염 저감(12월), 부산 반다비 체육센터 등 핵심 시설이 완공됩니다.'
  }
];

// 6. 시민 생활 체감 Before -> After 데이터 (Page 6)
const beforeAfterItems = [
  {
    persona: 'transit',
    domain: '교통',
    title: '대중교통 패스 일원화',
    before: '동백패스 · K-패스 이원화 운영으로 가입·혜택 비교 불편',
    after: '‘부산형 대중교통 통합패스’ 전면 일원화 시행 (2027. 5월~, 환급 555억·할인 200억)'
  },
  {
    persona: 'transit',
    domain: '교통',
    title: '수정산터널 통행료 전면 무료화',
    before: '민자도로 유료 통행으로 출퇴근 통행료 부담',
    after: '민자운영 종료에 따른 통행료 전면 무료화 (2027. 4월~, 186억 지원)'
  },
  {
    persona: 'biz',
    domain: '민생·소상공인',
    title: '지역사랑상품권 (동백전) 대폭 확대',
    before: '예산 500억 원 편성 운영',
    after: '예산 1,200억 원(+140%) 편성 · 총 1조 5천억 발행, 연중 10% 캐시백 (월 50만 한도)'
  },
  {
    persona: 'biz',
    domain: '민생·소상공인',
    title: '소상공인·중소기업 정책자금 & 빈점포 지원',
    before: '이차보전 합계 466억 원 수준',
    after: '신규 1조 3,220억 자금 이차보전(1,128억, +142%) 및 ‘1만 원 임대료 빈점포’ 50곳 신설'
  },
  {
    persona: 'youth',
    domain: '청년·일자리·주거',
    title: '부산청년 첫경력 보장 & 월세플러스',
    before: '일경험 단기 지원 / 중위소득 100% 초과 청년 월세 사각지대',
    after: '미취업 청년 1,000명 1년 일경험(261억) · 중위 100~120% 무주택 청년 월 20만 원 지원'
  },
  {
    persona: 'family',
    domain: '결혼·출산',
    title: '신혼부부 혼인지원금 · 아이맞이지원금 신설',
    before: '해당 현금성 통합 출산·혼인 지원 미도입',
    after: '신혼부부 가구당 100만 원 · 출산 시 첫째 1,000만 / 둘째 1,200만 / 셋째+ 1,500만 원 지급'
  },
  {
    persona: 'family',
    domain: '보육·아동',
    title: '아동수당·아동기본수당 & 어린이집 교사비율 개선',
    before: '아동수당 만 9세 미만 / 영아반 교사비율 0세 1:3, 1세 1:5',
    after: '만 10세 미만 확대 + 아동기본수당 신설(월 20~50만 원) · 교사비율 0세 1:2, 1세 1:4 개선'
  },
  {
    persona: 'senior',
    domain: '복지·주거',
    title: '부산형 통합돌봄 & 전세피해 임차인 지원',
    before: '통합돌봄 1만 4천 명 / 전세피해 월세 지원 2년',
    after: '통합돌봄 2만 명 확대 · 위기가구 30만 원 선지급 ‘우선드림긴급복지’ · 전세피해 월세 3년 연장'
  },
  {
    persona: 'senior',
    domain: '노후·보훈',
    title: '기초연금 & 보훈명예수당 인상',
    before: '기초연금 월 34만 9천 원 / 보훈명예수당 월 5만 원',
    after: '기초연금 월 38만 원 확대(2조 3,931억) · 보훈명예수당 월 6만 원 인상'
  },
  {
    persona: 'safety',
    domain: '기후·안전',
    title: '시민 기후보험 전 시민 가입 지원',
    before: '폭염·한파·감염병 기후재난 전용 시민보험 미도입',
    after: '온열·한랭·감염병 진단비 10만 원, 기후재난 사망위로금 300만 원 등 신규 보장(8억)'
  },
  {
    persona: 'safety',
    domain: '소아·응급의료',
    title: '해돋이 어린이병원 & 24시 소아응급 확충',
    before: '24시간 소아응급 1곳 / 응급 순차진료 1,200명',
    after: '평일 아침(7~9시) 해돋이 병원 2곳 · 24시 소아응급 2곳 · 부산어린이병원 건립(100억) · 필수의사 26명'
  }
];

// ============================================================================
// Render & Interactive Initializers
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  initWaterfall();
  initDonut();
  initRevenueTabs();
  initRankingExplorer();
  initDeepDiveTabs();
  initRoadmapTimeline();
  initBeforeAfterFilter();
  initVideoStudio();
  initPdfActions();
  initScrollSpy();
});

// 1. Waterfall Chart
function initWaterfall() {
  const stage = document.getElementById('waterfallStage');
  const labelRow = document.getElementById('waterfallLabels');
  const detailText = document.getElementById('waterfallDetailText');
  if (!stage) return;

  stage.innerHTML = '';
  labelRow.innerHTML = '';

  waterfallSteps.forEach((step, idx) => {
    const col = document.createElement('div');
    col.className = 'wf-col' + (idx === 4 ? ' active' : '');
    col.innerHTML = `
      <div class="wf-val-tag">${step.tag}</div>
      <div class="wf-bar" style="
        height: ${step.heightPct}%;
        margin-bottom: ${step.offsetBottomPct * 1.6}px;
        background: ${step.color};
      "></div>
    `;
    col.addEventListener('mouseenter', () => selectWf(idx));
    col.addEventListener('click', () => selectWf(idx));
    stage.appendChild(col);

    const lbl = document.createElement('div');
    lbl.textContent = step.label;
    labelRow.appendChild(lbl);
  });

  function selectWf(activeIndex) {
    stage.querySelectorAll('.wf-col').forEach((el, i) => {
      el.classList.toggle('active', i === activeIndex);
    });
    detailText.textContent = waterfallSteps[activeIndex].desc;
  }
}

// 2. Interactive SVG Donut Chart
function initDonut() {
  const svg = document.getElementById('accountDonutSvg');
  const legend = document.getElementById('accountDonutLegend');
  const centerTitle = document.getElementById('donutCenterTitle');
  const centerVal = document.getElementById('donutCenterVal');
  const centerDelta = document.getElementById('donutCenterDelta');
  const noteBox = document.getElementById('donutNoteBox');
  if (!svg) return;

  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  svg.innerHTML = '';
  legend.innerHTML = '';

  accountSlices.forEach((slice, idx) => {
    const strokeDasharray = `${(slice.share / 100) * circumference} ${circumference}`;
    const strokeDashoffset = -((cumulativePercent / 100) * circumference);
    cumulativePercent += slice.share;

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '105');
    circle.setAttribute('cy', '105');
    circle.setAttribute('r', String(radius));
    circle.setAttribute('fill', 'transparent');
    circle.setAttribute('stroke', slice.color);
    circle.setAttribute('stroke-width', '34');
    circle.setAttribute('stroke-dasharray', strokeDasharray);
    circle.setAttribute('stroke-dashoffset', String(strokeDashoffset));
    circle.setAttribute('transform', 'rotate(-90 105 105)');
    circle.style.cursor = 'pointer';
    circle.style.transition = 'stroke-width 0.2s ease';

    circle.addEventListener('mouseenter', () => activateSlice(idx));
    circle.addEventListener('click', () => activateSlice(idx));
    svg.appendChild(circle);

    // Thin inner & outer ink rings for MBE Neo-Memphis crispness
    const item = document.createElement('div');
    item.className = 'legend-item' + (idx === 0 ? ' active' : '');
    item.innerHTML = `
      <div>
        <span class="legend-swatch" style="background:${slice.color}"></span>
        <strong>${slice.name}</strong>
      </div>
      <div style="text-align:right">
        <strong>${slice.share}%</strong>
        <div style="font-size:11.5px;color:#6B7280">${slice.amountText}</div>
      </div>
    `;
    item.addEventListener('mouseenter', () => activateSlice(idx));
    item.addEventListener('click', () => activateSlice(idx));
    legend.appendChild(item);
  });

  // Add MBE offset decorative ring
  const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  ring.setAttribute('cx', '108');
  ring.setAttribute('cy', '102');
  ring.setAttribute('r', '89');
  ring.setAttribute('fill', 'none');
  ring.setAttribute('stroke', '#101010');
  ring.setAttribute('stroke-width', '2');
  ring.style.pointerEvents = 'none';
  svg.appendChild(ring);

  function activateSlice(activeIdx) {
    const s = accountSlices[activeIdx];
    centerTitle.textContent = s.name + ' (' + s.share + '%)';
    centerVal.textContent = s.amountText;
    centerDelta.textContent = s.deltaText;
    noteBox.textContent = s.note;

    svg.querySelectorAll('circle').forEach((c, i) => {
      if (i < accountSlices.length) {
        c.setAttribute('stroke-width', i === activeIdx ? '40' : '32');
      }
    });
    legend.querySelectorAll('.legend-item').forEach((el, i) => {
      el.classList.toggle('active', i === activeIdx);
    });
  }
}

// 3. Account vs Revenue Structure Sub-tabs
function initRevenueTabs() {
  const buttons = document.querySelectorAll('[data-struct-tab]');
  const panels = document.querySelectorAll('[data-struct-panel]');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-struct-tab');
      buttons.forEach(b => b.classList.toggle('active', b === btn));
      panels.forEach(p => {
        p.style.display = p.getAttribute('data-struct-panel') === target ? 'block' : 'none';
      });
    });
  });
}

// 4. 16대 추진과제 Interactive Ranking Explorer
function initRankingExplorer() {
  const listEl = document.getElementById('rankingList');
  const inspectorEl = document.getElementById('taskInspector');
  const filterBtns = document.querySelectorAll('[data-rank-filter]');
  const sortBtns = document.querySelectorAll('[data-rank-sort]');
  const pillarCards = document.querySelectorAll('[data-pillar-card]');

  let currentCat = 'all';
  let currentSort = 'growth';
  let selectedTaskId = 1;

  function renderRanking() {
    let filtered = sixteenTasks.filter(t => currentCat === 'all' || t.catKey === currentCat);

    filtered.sort((a, b) => {
      if (currentSort === 'growth') return b.growth - a.growth;
      if (currentSort === 'budget') return b.budgetEok - a.budgetEok;
      return b.deltaEok - a.deltaEok;
    });

    const maxMetric = Math.max(...filtered.map(t => {
      if (currentSort === 'growth') return t.growth;
      if (currentSort === 'budget') return Math.sqrt(t.budgetEok); // square-root scale so 4.3조 doesn't flatten 1,000억 bars
      return Math.sqrt(t.deltaEok);
    }));

    listEl.innerHTML = '';
    filtered.forEach((task) => {
      let rawVal = currentSort === 'growth' ? task.growth : (currentSort === 'budget' ? Math.sqrt(task.budgetEok) : Math.sqrt(task.deltaEok));
      const widthPct = Math.max(6, Math.round((rawVal / maxMetric) * 100));

      const catClass = task.catKey === 'marine' ? 'cat-marine'
        : task.catKey === 'econ' ? 'cat-econ'
        : task.catKey === 'balance' ? 'cat-balance' : 'cat-welfare';

      const barColor = task.catKey === 'marine' ? '#F7B4C6'
        : task.catKey === 'econ' ? '#B5B6E6'
        : task.catKey === 'balance' ? '#A7F3D0' : '#EAC6D0';

      const row = document.createElement('div');
      row.className = 'rank-row' + (task.id === selectedTaskId ? ' selected' : '');
      row.innerHTML = `
        <span class="rank-cat-tag ${catClass}">${task.cat}</span>
        <div class="rank-title">${task.name}</div>
        <div class="rank-bar-track">
          <div class="rank-bar-fill" style="width:${widthPct}%; background:${barColor}"></div>
        </div>
        <div class="rank-metrics">
          <strong>+${task.growth.toFixed(1)}%</strong>
          <span>${task.budgetStr} (${task.deltaStr})</span>
        </div>
      `;
      row.addEventListener('click', () => {
        selectedTaskId = task.id;
        renderRanking();
        renderInspector(task);
      });
      listEl.appendChild(row);
    });

    const activeTask = filtered.find(t => t.id === selectedTaskId) || filtered[0];
    if (activeTask) renderInspector(activeTask);
  }

  function renderInspector(task) {
    inspectorEl.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="pill-badge" style="border-color:#101010; font-weight:800;">${task.cat} 핵심과제</span>
          <strong style="font-size:17px;">${task.name}</strong>
        </div>
        <div style="font-size:14px; font-weight:900;">
          2027 예산안 ${task.budgetStr} 원 <span class="badge-up">(전년 대비 +${task.growth}% / ${task.deltaStr} 원)</span>
        </div>
      </div>
      <p style="margin:0; font-size:13.5px; color:#1F2937;"><strong>주요 편성 사업:</strong> ${task.detail}</p>
    `;
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentCat = btn.getAttribute('data-rank-filter');
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      pillarCards.forEach(c => c.classList.toggle('selected', c.getAttribute('data-pillar-card') === currentCat));
      renderRanking();
    });
  });

  pillarCards.forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-pillar-card');
      currentCat = currentCat === key ? 'all' : key;
      pillarCards.forEach(c => c.classList.toggle('selected', c.getAttribute('data-pillar-card') === currentCat));
      filterBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-rank-filter') === currentCat));
      renderRanking();
    });
  });

  sortBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentSort = btn.getAttribute('data-rank-sort');
      sortBtns.forEach(b => b.classList.toggle('active', b === btn));
      renderRanking();
    });
  });

  renderRanking();
}

// 5. Section 03: Deep-Dive 4 Pillars Tabs
function initDeepDiveTabs() {
  const tabs = document.querySelectorAll('[data-dd-tab]');
  const container = document.getElementById('deepDiveContent');
  if (!container) return;

  function renderDeepDive(key) {
    const d = deepDiveData[key];
    const barsHtml = d.projects.map(p => {
      const w26 = Math.max(p.v26 > 0 ? 3 : 0, Math.round((p.v26 / d.maxVal) * 100));
      const w27 = Math.max(5, Math.round((p.v27 / d.maxVal) * 100));
      return `
        <div class="proj-item">
          <div class="proj-name">${p.name}</div>
          <div class="proj-dual-bar">
            <div class="bar-2026" style="width:${w26}%" title="2026 당초: ${p.prevText}"></div>
            <div class="bar-2027 ${d.lavender ? 'lavender' : ''}" style="width:${w27}%"></div>
          </div>
          <div class="proj-stat">
            <strong>${p.v27.toLocaleString()}억</strong>
            <span class="proj-badge">${p.badge}</span>
          </div>
        </div>
      `;
    }).join('');

    const cardsHtml = d.cards.map(c => `
      <div class="sub-card">
        <h4><span style="color:#F7B4C6; -webkit-text-stroke:1px #101010;">●</span> ${c.title}</h4>
        <p>${c.body}</p>
      </div>
    `).join('');

    const welfareBreakdownHtml = key === 'welfare' ? `
      <div style="margin-bottom:22px; padding:16px 18px; border-radius:14px; border:1.8px solid #101010; background:#FDF2F5;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap;">
          <strong style="font-size:14px;">시민행복도시 9조 540억 원 4대 영역 비중</strong>
          <span style="font-size:12px; color:#4B5563;">상생(복지안전망) 48.0% · 행복(노후·보훈) 33.5% · 돌봄(출산·아동) 15.3% · 안심(공공의료) 3.2%</span>
        </div>
        <div class="stacked-bar" style="height:28px;">
          <div class="stacked-seg" style="width:48%; background:#F7B4C6;">상생 4조 3,438억 (48%)</div>
          <div class="stacked-seg" style="width:33.5%; background:#B5B6E6;">행복 3조 332억 (33.5%)</div>
          <div class="stacked-seg" style="width:15.3%; background:#EAC6D0;">돌봄 15.3%</div>
          <div class="stacked-seg" style="width:3.2%; background:#E5E7EB;" title="안심 2,923억 (3.2%)"></div>
        </div>
      </div>
    ` : '';

    container.innerHTML = `
      <div class="card-subtitle-row">
        <h3>${d.title}</h3>
        <span class="pill-badge"><strong>${d.tag}</strong> · 회색(2026 당초) → 컬러(2027 예산안)</span>
      </div>
      ${welfareBreakdownHtml}
      <div class="project-bars-list">${barsHtml}</div>
      <div class="sub-pillar-cards">${cardsHtml}</div>
    `;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-dd-tab');
      tabs.forEach(t => t.classList.toggle('active', t === tab));
      renderDeepDive(key);
    });
  });

  renderDeepDive('marine');
}

// 6. Section 04: 2027 Stepped Timeline
function initRoadmapTimeline() {
  const grid = document.getElementById('roadmapGrid');
  const detail = document.getElementById('roadmapDetail');
  if (!grid) return;

  function renderRoadmap(activeIndex) {
    grid.innerHTML = '';
    roadmapMilestones.forEach((m, idx) => {
      const step = document.createElement('div');
      step.className = 'timeline-step' + (idx === activeIndex ? ' active' : '');
      step.innerHTML = `
        <span class="step-date-pill">${m.period}</span>
        <h4>${m.title}</h4>
        <p>${m.short}</p>
      `;
      step.addEventListener('click', () => renderRoadmap(idx));
      grid.appendChild(step);
    });

    const cur = roadmapMilestones[activeIndex];
    detail.innerHTML = `
      <div style="max-width:780px;">
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:6px;">
          <span class="step-date-pill" style="margin:0;">${cur.period} 주요 일정</span>
          <strong style="font-size:18px;">${cur.title}</strong>
        </div>
        <p style="margin:0; font-size:14px; color:#374151;">${cur.impact}</p>
      </div>
      <div class="pill-badge" style="border-color:#101010; background:#FDF2F5;">
        관련 편성액: <strong>${cur.budget}</strong>
      </div>
    `;
  }

  renderRoadmap(3); // Default highlight: 2027.05 부산형 대중교통 통합패스
}

// 7. Section 05: Before -> After Citizen Impact Filter & Search
function initBeforeAfterFilter() {
  const grid = document.getElementById('baCardsGrid');
  const personaBtns = document.querySelectorAll('[data-ba-persona]');
  const searchInput = document.getElementById('baSearchInput');
  if (!grid) return;

  let activePersona = 'all';
  let query = '';

  function renderBA() {
    const q = query.trim().toLowerCase();
    const list = beforeAfterItems.filter(item => {
      const matchPersona = activePersona === 'all' || item.persona === activePersona;
      const matchQuery = !q ||
        item.title.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.before.toLowerCase().includes(q) ||
        item.after.toLowerCase().includes(q);
      return matchPersona && matchQuery;
    });

    if (list.length === 0) {
      grid.innerHTML = `<div class="mbe-card" style="grid-column: 1 / -1; text-align:center; color:#6B7280;">검색 조건에 일치하는 정책 항목이 없습니다. 다른 키워드로 검색해 보세요.</div>`;
      return;
    }

    grid.innerHTML = list.map(item => `
      <article class="ba-card">
        <div class="ba-card-top">
          <span class="ba-domain-pill">${item.domain}</span>
          <span style="font-size:12px; font-weight:700; color:#6B7280;">2026 → 2027 체감 변화</span>
        </div>
        <h4>${item.title}</h4>
        <div class="ba-compare-box">
          <div class="ba-before">
            <span>2026년 (기존)</span>
            ${item.before}
          </div>
          <div class="ba-arrow">→</div>
          <div class="ba-after">
            <span>2027년 (개선 · 신규)</span>
            ${item.after}
          </div>
        </div>
      </article>
    `).join('');
  }

  personaBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activePersona = btn.getAttribute('data-ba-persona');
      personaBtns.forEach(b => b.classList.toggle('active', b === btn));
      renderBA();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value;
      renderBA();
    });
  }

  renderBA();
}

// 8. Interactive MP4 Video Player Studio
function initVideoStudio() {
  const video = document.getElementById('briefingVideo');
  const playBtn = document.getElementById('vidPlayBtn');
  const muteBtn = document.getElementById('vidMuteBtn');
  const fsBtn = document.getElementById('vidFsBtn');
  const timeReadout = document.getElementById('vidTimeReadout');
  const speedBtns = document.querySelectorAll('[data-vid-speed]');
  const heroWatchBtn = document.getElementById('heroWatchVideoBtn');

  if (!video) return;

  function fmtTime(sec) {
    if (!isFinite(sec)) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateReadout() {
    timeReadout.textContent = `${fmtTime(video.currentTime)} / ${fmtTime(video.duration)}`;
    playBtn.innerHTML = video.paused ? '▶ 재생' : '⏸ 일시정지';
    playBtn.classList.toggle('active', !video.paused);
  }

  video.addEventListener('loadedmetadata', updateReadout);
  video.addEventListener('timeupdate', updateReadout);
  video.addEventListener('play', updateReadout);
  video.addEventListener('pause', updateReadout);
  video.addEventListener('ended', updateReadout);

  playBtn.addEventListener('click', () => {
    if (video.paused) video.play();
    else video.pause();
  });

  muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? '🔇 음소거 해제' : '🔊 소리 켜짐';
    muteBtn.classList.toggle('active', video.muted);
  });

  fsBtn.addEventListener('click', () => {
    if (video.requestFullscreen) video.requestFullscreen();
    else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
  });

  speedBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const rate = parseFloat(btn.getAttribute('data-vid-speed'));
      video.playbackRate = rate;
      speedBtns.forEach(b => b.classList.toggle('active', b === btn));
    });
  });

  document.querySelectorAll('[data-vid-jump]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sec = parseFloat(btn.getAttribute('data-vid-jump'));
      if (!isNaN(sec)) {
        video.currentTime = sec;
        video.play().catch(() => {});
      }
    });
  });

  if (heroWatchBtn) {
    heroWatchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('briefing-hub').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        video.play().catch(() => {});
      }, 450);
    });
  }
}

// 9. Reliable Summary PDF Download & Canvas Modal Preview (Zero Plugin Artifacts)
function initPdfActions() {
  const modal = document.getElementById('pdfPreviewModal');
  const canvasContainer = document.getElementById('pdfCanvasContainer');
  const openModalBtns = document.querySelectorAll('[data-open-pdf-modal]');
  const closeModalBtn = document.getElementById('closePdfModalBtn');
  const downloadTriggers = document.querySelectorAll('[data-download-summary-pdf]');
  let pdfRendered = false;

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }

  // Force clean Blob download over HTTP(S), with native <a download> fallback for file://
  downloadTriggers.forEach(link => {
    link.addEventListener('click', async (e) => {
      if (window.location.protocol.startsWith('http')) {
        e.preventDefault();
        try {
          const res = await fetch(SUMMARY_PDF_URL);
          if (!res.ok) throw new Error('Network error');
          const blob = await res.blob();
          const blobUrl = URL.createObjectURL(blob);
          const tempA = document.createElement('a');
          tempA.href = blobUrl;
          tempA.download = SUMMARY_PDF_FILENAME;
          document.body.appendChild(tempA);
          tempA.click();
          tempA.remove();
          setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
        } catch (_) {
          window.location.href = SUMMARY_PDF_URL;
        }
      }
    });
  });

  async function renderPdfPages() {
    if (pdfRendered || !canvasContainer) return;

    if (!window.location.protocol.startsWith('http') || !window.pdfjsLib) {
      canvasContainer.innerHTML = `
        <div class="mbe-card" style="text-align:center; max-width:520px; margin:40px auto;">
          <h4 style="margin:0 0 10px;">요약 시각화 보고서 PDF 열람</h4>
          <p style="font-size:13.5px; color:#4B5563; margin:0 0 18px;">로컬 파일(file://) 보안 정책으로 인해 새 탭 열기 또는 다운로드로 확인하실 수 있습니다.</p>
          <a href="${SUMMARY_PDF_URL}" target="_blank" rel="noopener" class="mbe-btn">새 탭에서 PDF 열기 ↗</a>
        </div>
      `;
      return;
    }

    canvasContainer.innerHTML = `<div style="padding:36px; font-weight:700; color:#4B5563;">📄 요약 시각화 PDF(총 6페이지) 렌더링 중...</div>`;
    try {
      const pdf = await window.pdfjsLib.getDocument(SUMMARY_PDF_URL).promise;
      canvasContainer.innerHTML = '';
      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: 1.45 });
        const card = document.createElement('div');
        card.className = 'pdf-page-card';

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const caption = document.createElement('div');
        caption.className = 'pdf-page-caption';
        caption.textContent = `Page ${pageNum} / ${pdf.numPages}`;

        card.appendChild(canvas);
        card.appendChild(caption);
        canvasContainer.appendChild(card);

        await page.render({ canvasContext: ctx, viewport }).promise;
      }
      pdfRendered = true;
    } catch (err) {
      canvasContainer.innerHTML = `
        <div class="mbe-card" style="text-align:center; max-width:520px; margin:40px auto;">
          <p style="margin:0 0 14px;">미리보기 로드 중 오류가 발생했습니다. 아래 버튼으로 다운로드해 주세요.</p>
          <a href="${SUMMARY_PDF_URL}" download="${SUMMARY_PDF_FILENAME}" class="mbe-btn">⬇ 요약 PDF 다운로드</a>
        </div>
      `;
    }
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('open');
      renderPdfPages();
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.remove('open');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      modal.classList.remove('open');
    }
  });
}

// 10. Scroll Spy & 4-Dot Indicator (DESIGN.md ○ ● ● ●)
function initScrollSpy() {
  const sections = ['sec-01', 'sec-02', 'sec-03', 'sec-04', 'sec-05'];
  const navLinks = document.querySelectorAll('.nav-link');
  const dots = document.querySelectorAll('#navDotIndicator span');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.scrollY + 180;
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) current = id;
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });

    const idx = Math.max(0, sections.indexOf(current));
    dots.forEach((dot, i) => {
      dot.classList.toggle('hollow', i !== (idx % 4));
    });
  }, { passive: true });
}
