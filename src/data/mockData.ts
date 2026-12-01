import type { Listing } from '../lib/supabase';

export const PRODUCT_IMAGES = {
  engineeringMath: '/src/assets/images/textbook_engineering_math_1796096183349.jpg',
  aviationBag: '/src/assets/images/aviation_flight_bag_1796096184013.jpg',
  cuttingMat: '/src/assets/images/architecture_cutting_mat_1796096184737.jpg',
  tiCalculator: '/src/assets/images/ti_calculator_desk_1796096185038.jpg',
  aviationTools: '/src/assets/images/aviation_tools_kit_1796096185345.jpg',
  thermodynamics: '/src/assets/images/thermodynamics_textbook_1796096185347.jpg',
} as const;

export const INITIAL_LISTINGS: Listing[] = [
  {
    id: 'seed-1',
    title: '기계과 필수 TI 공학용 계산기 + 전용 실리콘 케이스 포함 풀박스',
    price_krw: 75000,
    category: '실습도구',
    seller_name: '기계공학과 21학번 뚝딱이',
    campus_zone: '7호관 로비',
    urgency_badge: 'S급',
    image_url: PRODUCT_IMAGES.tiCalculator,
    created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  },
  {
    id: 'seed-2',
    title: '공업수학 8판 (필기 깨끗함, 연습문제 풀이 포함)',
    price_krw: 18000,
    category: '전공서적',
    seller_name: '컴퓨터정보과 23학번',
    campus_zone: '도서관 광장',
    urgency_badge: '개정판',
    image_url: PRODUCT_IMAGES.engineeringMath,
    created_at: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
  },
  {
    id: 'seed-3',
    title: '실습용 정품 캐리어/가방 (1학기만 사용)',
    price_krw: 35000,
    category: '학과잠바',
    seller_name: '항공운항과 24학번',
    campus_zone: '7호관 로비',
    urgency_badge: 'S급',
    image_url: PRODUCT_IMAGES.aviationBag,
    created_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'seed-4',
    title: '실내건축 모형재료 커팅매트 + 스케일자 세트',
    price_krw: 12000,
    category: '실습도구',
    seller_name: '실내건축디자인과',
    campus_zone: '학생회관 앞',
    urgency_badge: '풀세트',
    image_url: PRODUCT_IMAGES.cuttingMat,
    created_at: new Date(Date.now() - 120 * 60 * 1000).toISOString(),
  },
  {
    id: 'seed-5',
    title: '항공정비 실습 공구 세트 (94PCS 풀박스)',
    price_krw: 45000,
    category: '실습도구',
    seller_name: '정비마스터 · 항공기계과 22',
    campus_zone: '7호관 로비',
    urgency_badge: '실습용',
    image_url: PRODUCT_IMAGES.aviationTools,
    created_at: new Date(Date.now() - 160 * 60 * 1000).toISOString(),
  },
  {
    id: 'seed-6',
    title: '열역학(Thermodynamics) 9판 원서 솔루션 포함',
    price_krw: 25000,
    category: '전공서적',
    seller_name: '김인하 · 항공기계 22학번',
    campus_zone: '7호관/종합관',
    urgency_badge: '거래가능',
    image_url: PRODUCT_IMAGES.thermodynamics,
    created_at: new Date(Date.now() - 180 * 60 * 1000).toISOString(),
  },
];

export interface ListingExtraDetail {
  description: string;
  originalPrice: number;
  views: number;
  likes: number;
  chats: number;
  watchingCount: number;
  sellerGpa: string;
  sellerTrades: number;
  specs: string[];
}

export const LISTING_EXTRA_MAP: Record<string, ListingExtraDetail> = {
  'seed-1': {
    description:
      '지난 학기 열역학 수업 때만 조심해서 사용했습니다. 배터리 충전 수명 상태 최상이고 데이터 및 라이브러리 초기화 완료했습니다.\n구입 직후 고광택 액정보호필름 부착해 둔 상태이며 정품 실리콘 케이스와 충전 케이블 함께 드립니다.\n수업 사이 공강 시간에 인하공전 7호관이나 학생회관 인근에서 안전 직거래 원해요!',
    originalPrice: 158000,
    views: 129,
    likes: 14,
    chats: 4,
    watchingCount: 4,
    sellerGpa: '4.38',
    sellerTrades: 18,
    specs: ['액정 스크래치 없음', '완전 초기화 완료', '전용 케이블 동봉', '당일 현장 직거래'],
  },
  'seed-2': {
    description:
      '공업수학 8판 최신 개정판입니다. 연필 필기 극소량만 있고 형광펜 밑줄이나 찢어진 페이지 전혀 없습니다. 중간·기말 대비 직접 정리한 연습문제 풀이 프린트도 같이 드립니다.',
    originalPrice: 36000,
    views: 84,
    likes: 6,
    chats: 3,
    watchingCount: 3,
    sellerGpa: '4.25',
    sellerTrades: 9,
    specs: ['필기/접힘 거의 없음', '연습문제 풀이 제공', '도서관 앞 직거래', '당일 전달 가능'],
  },
  'seed-3': {
    description:
      '항공운항과 실습 수업용으로 1학기만 실내 위주로 사용한 기내용 캐리어입니다. 바퀴 마모 거의 없고 잠금장치 정상 작동합니다. 7호관 1층 로비에서 실물 확인 후 가져가세요!',
    originalPrice: 78000,
    views: 142,
    likes: 12,
    chats: 5,
    watchingCount: 5,
    sellerGpa: '4.41',
    sellerTrades: 11,
    specs: ['1학기 단기 사용', '바퀴/지퍼 상태 최상', '네임택 포함', '7호관 로비 직거래'],
  },
  'seed-4': {
    description:
      '실내건축디자인과 기초 모형 제작 때 2번 사용하고 보관만 한 A3 커팅매트, 알루미늄 스케일자, 제도펜, 지우개 풀세트입니다. 과제 시작하시는 1학년 학우분께 추천합니다.',
    originalPrice: 28000,
    views: 67,
    likes: 8,
    chats: 2,
    watchingCount: 2,
    sellerGpa: '4.30',
    sellerTrades: 7,
    specs: ['칼자국 거의 없음', '알루미늄 스케일자 포함', '풀세트 일괄 판매', '학생회관 앞 직거래'],
  },
  'seed-5': {
    description:
      '항공기계과 항공정비 실기 대비용 공구 세트입니다. 소켓 및 라쳇 렌치 누락된 피스 없이 94개 전부 들어있으며 방청 관리 깔끔하게 해두었습니다.',
    originalPrice: 92000,
    views: 98,
    likes: 9,
    chats: 3,
    watchingCount: 4,
    sellerGpa: '4.45',
    sellerTrades: 15,
    specs: ['94PCS 누락 없음', '정비 실습 검증 완료', '전용 하드케이스 포함', '7호관 경비실 앞 거래'],
  },
  'seed-6': {
    description:
      '항공기계 전공 열역학 9판 원서입니다. 필기 없이 깨끗하며 영문/한글 챕터 요약 솔루션 PDF 안내도 함께 도와드립니다.',
    originalPrice: 54000,
    views: 76,
    likes: 7,
    chats: 2,
    watchingCount: 2,
    sellerGpa: '4.38',
    sellerTrades: 16,
    specs: ['내부 필기 없음', '원서 정품 하드커버', '솔루션 학습 팁 공유', '7호관 공강 시간 거래'],
  },
};

export const CAMPUS_ZONES = [
  '전체보기',
  '7호관/종합관',
  '도서관 광장',
  '후문/정문',
  '학생회관',
] as const;

export const CATEGORIES = [
  { id: '전공서적', label: '전공서적', sub: '강의/필기', emoji: '📚' },
  { id: '실습도구', label: '실습도구', sub: '공학계산기', emoji: '📐' },
  { id: '학과잠바', label: '학과잠바', sub: '제복·실습복', emoji: '🧥' },
  { id: '자취·원룸', label: '자취·원룸', sub: '생활가전', emoji: '🍳' },
] as const;

export const SAFE_SPOTS = [
  {
    id: 'spot-7',
    name: '7호관 로비 경비실 앞',
    shortName: '7호관 로비',
    badge: '추천 1위',
    desc: 'CCTV 정면 사각지대 없는 안심부스 · 경비원 상주',
    walkTime: '도보 3분 (190m)',
    hours: '24시간 상시 모니터링',
    zoneTag: '7호관/종합관',
  },
  {
    id: 'spot-student-hall',
    name: '학생회관 1층 무인택배함',
    shortName: '학생회관 CU',
    badge: '조명 밝음',
    desc: 'CU 편의점 바로 옆 통로 · 유동인구 상시 존재',
    walkTime: '도보 4분 (260m)',
    hours: '07:00 ~ 23:00',
    zoneTag: '학생회관',
  },
  {
    id: 'spot-gate',
    name: '정문 셔틀버스 승강장 대기실',
    shortName: '정문 승강장',
    badge: '환승 편리',
    desc: '유동인구 많음 · 하교 및 통학 버스 대기 구역',
    walkTime: '도보 5분 (340m)',
    hours: '06:30 ~ 22:30',
    zoneTag: '후문/정문',
  },
  {
    id: 'spot-library',
    name: '도서관 정문 시계탑 광장',
    shortName: '도서관 광장',
    badge: '전공책 인기',
    desc: '학술정보관 정문 앞 개방 공간 · 책 직거래 최다 스팟',
    walkTime: '도보 2분 (140m)',
    hours: '08:00 ~ 22:00',
    zoneTag: '도서관 광장',
  },
] as const;

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  text: string;
  time: string;
  read?: boolean;
}

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'm-1',
    sender: 'other',
    text: '안녕하세요 학우님! 공강 시간표 위젯 보니까 12시 20분에 7호관 로비 경비실 앞에서 뵐 수 있을 것 같아요! ✨',
    time: '오전 11:42',
  },
  {
    id: 'm-2',
    sender: 'me',
    text: '네 좋습니다! 그때 물품 상태 직접 확인시켜 드릴게요. 👍',
    time: '오전 11:43',
    read: true,
  },
  {
    id: 'm-3',
    sender: 'other',
    text: '약속 일정 등록 감사합니다! 내일 실습복 차림으로 서 있을게요. 조심히 오세요!',
    time: '오전 11:45',
  },
];

export const STUDENT_REVIEWS = [
  {
    id: 'r-1',
    initial: '전',
    reviewer: '전자공학과 학우',
    location: '본관 잔디밭 앞 · 2일 전',
    rating: 5,
    quote:
      '"기계설계과 학우님께 전공서적 구매했는데 과제 팁이랑 족보 정리본까지 공유해 주셔서 감동했습니다! 최고의 직거래였어요 👍"',
    tags: ['#시간약속칼준수', '#친절한설명', '#상태최상'],
  },
  {
    id: 'r-2',
    initial: '항',
    reviewer: '항공운항과 학우',
    location: '7호관 로비 앞 · 5일 전',
    rating: 5,
    quote:
      '"7호관 로비에서 시간 맞춰 깔끔하게 거래했습니다. 상태 설명이랑 똑같고 친절하셔서 안심하고 받았습니다!"',
    tags: ['#응답이빨라요', '#설명과일치'],
  },
];

export function formatRelativeTime(isoString: string): string {
  const diffMs = Date.now() - new Date(isoString).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  if (mins < 1) return '방금 전';
  if (mins < 60) return `${mins}분 전`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
}

export function formatKrw(amount: number): string {
  return new Intl.NumberFormat('ko-KR').format(amount);
}
