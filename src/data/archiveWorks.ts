export type ArchiveCategoryKey = 'video' | 'detail' | 'social' | 'thumbnail';
export type ArchiveCategory = 'all' | ArchiveCategoryKey;

export interface ArchiveSectionMeta {
  id: ArchiveCategoryKey;
  code: string;
  filterLabel: string;
  jumpLabel: string;
  sectionTitle: string;
  description: string;
}

export const ARCHIVE_SECTIONS: ArchiveSectionMeta[] = [
  {
    id: 'video',
    code: '01',
    filterLabel: '광고·홍보 영상',
    jumpLabel: '영상',
    sectionTitle: '광고 · 홍보 영상',
    description: '클릭하면 페이지 안에서 바로 재생되는 광고·홍보·소개 영상입니다.',
  },
  {
    id: 'detail',
    code: '02',
    filterLabel: '상세페이지·웹',
    jumpLabel: '상세·웹',
    sectionTitle: '상세페이지 · 랜딩 · 웹',
    description: '클릭하면 원본 해상도의 세로 스크롤 뷰어로 전체 페이지를 확인할 수 있습니다.',
  },
  {
    id: 'social',
    code: '03',
    filterLabel: '숏폼·캐러셀',
    jumpLabel: '숏폼·캐러셀',
    sectionTitle: '숏폼 · 캐러셀 · 카드뉴스',
    description: 'AI 3D 숏폼·릴스 완성본과 인스타그램·메타·카카오·당근 멀티 슬라이드 작업물입니다.',
  },
  {
    id: 'thumbnail',
    code: '04',
    filterLabel: '썸네일',
    jumpLabel: '썸네일',
    sectionTitle: '썸네일',
    description: '유튜브 본편 및 크몽 서비스 클릭률을 고려해 제작한 대표 썸네일입니다.',
  },
];

export function getArchiveSectionMeta(category: ArchiveCategoryKey): ArchiveSectionMeta {
  return ARCHIVE_SECTIONS.find((sec) => sec.id === category) ?? ARCHIVE_SECTIONS[0];
}

export type ArchiveViewerType = 'video' | 'detail-scroll' | 'slide-deck' | 'lightbox';

export interface ArchiveMediaFrame {
  src: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ArchiveWorkItem {
  id: string;
  num: string;
  category: Exclude<ArchiveCategory, 'all'>;
  viewerType: ArchiveViewerType;
  brand: string;
  statusTag: string;
  title: string;
  description: string;
  formatLabel: string;
  aspect: '9:16' | '4:5' | '3:4' | '1:1' | '16:10' | '16:9' | '4:3';
  cover: ArchiveMediaFrame;
  video?: {
    src: string;
    width: number;
    height: number;
    durationSec: number;
    hasAudio: boolean;
  };
  slices?: ArchiveMediaFrame[];
  slides?: ArchiveMediaFrame[];
}

function makeSlices(
  base: string,
  count: number,
  width: number,
  heights: number[]
): ArchiveMediaFrame[] {
  return heights.slice(0, count).map((height, idx) => ({
    src: `${base}/slice-${String(idx + 1).padStart(2, '0')}.jpg`,
    width,
    height,
  }));
}

function makeSlides(
  base: string,
  prefix: 'slide' | 'thumb',
  dims: Array<[number, number]>,
  captions?: string[]
): ArchiveMediaFrame[] {
  return dims.map(([width, height], idx) => ({
    src: `${base}/${prefix}-${String(idx + 1).padStart(2, '0')}.jpg`,
    width,
    height,
    caption: captions?.[idx],
  }));
}

export const ARCHIVE_WORKS: ArchiveWorkItem[] = [
  // =========================================================================
  // 1. 광고 · 홍보 영상 (11)
  // =========================================================================
  {
    id: 'ts-ad-prelaunch',
    num: '01',
    category: 'video',
    viewerType: 'video',
    brand: '트래블소셜',
    statusTag: '운영·집행 작업',
    title: '사전모집 SNS 광고 영상',
    description: '출시 전 발리·해외 혼자 여행객의 동행 탐색 페인포인트를 짚은 9:16 사전모집 광고입니다.',
    formatLabel: '9:16 · 28.7초',
    aspect: '9:16',
    cover: { src: './archive/posters/ts-ad-prelaunch.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/ts-ad-prelaunch.mp4',
      width: 720,
      height: 1280,
      durationSec: 28.7,
      hasAudio: true,
    },
  },
  {
    id: 'ts-ad-store-v6',
    num: '02',
    category: 'video',
    viewerType: 'video',
    brand: '트래블소셜',
    statusTag: '스토어 에셋',
    title: '앱스토어 미리보기 v6',
    description: '지도 핀 탐색부터 동행 상세·참여까지 앱 핵심 흐름을 28초 안에 압축한 스토어 미리보기 영상입니다.',
    formatLabel: '9:16 · 28.0초',
    aspect: '9:16',
    cover: { src: './archive/posters/ts-ad-store-v6.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/ts-ad-store-v6.mp4',
      width: 720,
      height: 1280,
      durationSec: 28.0,
      hasAudio: true,
    },
  },
  {
    id: 'ts-launch-reel',
    num: '03',
    category: 'video',
    viewerType: 'video',
    brand: '트래블소셜',
    statusTag: '출시 홍보 작업',
    title: '정식 출시 홍보 릴스',
    description: '발리 현지 여행 실사 컷과 지도 동행 매칭 화면을 교차 편집한 39.5초 정식 출시 릴스입니다.',
    formatLabel: '9:16 · 39.5초',
    aspect: '9:16',
    cover: { src: './archive/posters/ts-launch-reel.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/ts-launch-reel.mp4',
      width: 720,
      height: 1280,
      durationSec: 39.5,
      hasAudio: true,
    },
  },
  {
    id: 'seedlit-ad-motion',
    num: '04',
    category: 'video',
    viewerType: 'video',
    brand: '씨드릿',
    statusTag: '크리에이티브 시안',
    title: '메타 광고 01 — 모션 나레이션',
    description: '“AI 검색 최적화 세팅, 절대 하지 마세요” 반전 훅과 모션 타이포로 구성한 9:16 광고 시안입니다.',
    formatLabel: '9:16 · 29.6초',
    aspect: '9:16',
    cover: { src: './archive/posters/seedlit-ad-motion.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/seedlit-ad-motion.mp4',
      width: 720,
      height: 1280,
      durationSec: 29.6,
      hasAudio: true,
    },
  },
  {
    id: 'seedlit-ad-phone',
    num: '05',
    category: 'video',
    viewerType: 'video',
    brand: '씨드릿',
    statusTag: '크리에이티브 시안',
    title: '메타 광고 01 v3 — 스마트폰 마크업',
    description: '실제 AI 추천 결과 목록 위에 손글씨 마크업으로 누락 문제를 시각화한 4:5 피드용 광고 시안입니다.',
    formatLabel: '4:5 · 29.4초',
    aspect: '4:5',
    cover: { src: './archive/posters/seedlit-ad-phone.jpg', width: 720, height: 900 },
    video: {
      src: './archive/videos/seedlit-ad-phone.mp4',
      width: 720,
      height: 900,
      durationSec: 29.4,
      hasAudio: true,
    },
  },
  {
    id: 'seedlit-ad-reversal',
    num: '06',
    category: 'video',
    viewerType: 'video',
    brand: '씨드릿',
    statusTag: '크리에이티브 시안',
    title: '메타 광고 02 — 반전 훅 릴스',
    description: '포털 상위권 매장을 AI에 직접 검색해 본 결과의 간극을 짚는 9:16 릴스형 광고 시안입니다.',
    formatLabel: '9:16 · 28.1초',
    aspect: '9:16',
    cover: { src: './archive/posters/seedlit-ad-reversal.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/seedlit-ad-reversal.mp4',
      width: 720,
      height: 1280,
      durationSec: 28.1,
      hasAudio: true,
    },
  },
  {
    id: 'seedlit-ad-off',
    num: '07',
    category: 'video',
    viewerType: 'video',
    brand: '씨드릿',
    statusTag: '크리에이티브 시안',
    title: '메타 광고 03 — 광고를 꺼도 추천되는 가게',
    description: '키워드 광고 스위치를 꺼도 AI 답변에 계속 추천되는 구조적 차이를 UI 모션으로 설명한 시안입니다.',
    formatLabel: '9:16 · 34.0초',
    aspect: '9:16',
    cover: { src: './archive/posters/seedlit-ad-off.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/seedlit-ad-off.mp4',
      width: 720,
      height: 1280,
      durationSec: 34.0,
      hasAudio: true,
    },
  },
  {
    id: 'seedlit-ad-aichat',
    num: '08',
    category: 'video',
    viewerType: 'video',
    brand: '씨드릿',
    statusTag: '크리에이티브 시안',
    title: '메타 광고 04 — AI 대화형 릴스',
    description: '손님이 AI에게 동네 가게를 묻는 실제 대화 흐름을 따라가며 진단 필요성을 제시한 44초 시안입니다.',
    formatLabel: '9:16 · 44.2초',
    aspect: '9:16',
    cover: { src: './archive/posters/seedlit-ad-aichat.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/seedlit-ad-aichat.mp4',
      width: 720,
      height: 1280,
      durationSec: 44.2,
      hasAudio: true,
    },
  },
  {
    id: 'saemteo-intro-kmong',
    num: '09',
    category: 'video',
    viewerType: 'video',
    brand: '스튜디오 샘터',
    statusTag: '콘셉트·홍보 작업',
    title: '크몽 서비스 소개 영상 (16:9)',
    description: '전문직·동네 가게 대표의 촬영 부담을 덜어주는 기획·편집 공정을 정리한 16:9 소개 영상입니다.',
    formatLabel: '16:9 · 32.3초',
    aspect: '16:9',
    cover: { src: './archive/posters/saemteo-intro-kmong.jpg', width: 1280, height: 720 },
    video: {
      src: './archive/videos/saemteo-intro-kmong.mp4',
      width: 1280,
      height: 720,
      durationSec: 32.3,
      hasAudio: true,
    },
  },
  {
    id: 'saemteo-reel-reframe',
    num: '10',
    category: 'video',
    viewerType: 'video',
    brand: '스튜디오 샘터',
    statusTag: '콘셉트·홍보 작업',
    title: '홍보 릴스 01 — “바꿔 말하기”',
    description: '같은 설명도 첫 문장 구조와 어휘를 바꾸면 전달력이 달라지는 과정을 보여주는 9:16 모션 릴스입니다.',
    formatLabel: '9:16 · 25.7초',
    aspect: '9:16',
    cover: { src: './archive/posters/saemteo-reel-reframe.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/saemteo-reel-reframe.mp4',
      width: 720,
      height: 1280,
      durationSec: 25.7,
      hasAudio: true,
    },
  },
  {
    id: 'saemteo-reel-5steps',
    num: '11',
    category: 'video',
    viewerType: 'video',
    brand: '스튜디오 샘터',
    statusTag: '콘셉트·홍보 작업',
    title: '홍보 릴스 02 — 같은 원본, 편집 다섯 단계',
    description: '스마트폰 원본 하나에 자막·움직임·효과음·확대·배경음악 5단계를 차례로 입혀 비교한 릴스입니다.',
    formatLabel: '9:16 · 25.6초',
    aspect: '9:16',
    cover: { src: './archive/posters/saemteo-reel-5steps.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/saemteo-reel-5steps.mp4',
      width: 720,
      height: 1280,
      durationSec: 25.6,
      hasAudio: true,
    },
  },
  // =========================================================================
  // 2. 상세페이지 · 랜딩 · 웹 (7)
  // =========================================================================
  {
    id: 'saemteo-web-dureoanda',
    num: '12',
    category: 'detail',
    viewerType: 'detail-scroll',
    brand: '스튜디오 샘터',
    statusTag: '콘셉트 작업',
    title: '“둘러앉다” 한식 주점 웹사이트 콘셉트',
    description: '단체석 한식 주점의 공간 분위기와 메뉴·예약 동선을 어두운 에디토리얼 톤으로 설계한 PC 웹 콘셉트입니다.',
    formatLabel: 'PC 풀페이지 · 4분할',
    aspect: '16:10',
    cover: { src: './archive/details/saemteo-dureoanda/cover.jpg', width: 1120, height: 700 },
    slices: makeSlices('./archive/details/saemteo-dureoanda', 4, 1120, [
      2246, 2246, 2246, 2245,
    ]),
  },
  {
    id: 'saemteo-web-damon',
    num: '13',
    category: 'detail',
    viewerType: 'detail-scroll',
    brand: '스튜디오 샘터',
    statusTag: '콘셉트 작업',
    title: '“법률사무소 담온” 웹사이트 콘셉트',
    description: '임대차·보증금 분쟁 의뢰인이 사건 유형별 해결 절차와 상담 연결을 빠르게 이해하도록 설계한 PC 웹 콘셉트입니다.',
    formatLabel: 'PC 풀페이지 · 5분할',
    aspect: '16:10',
    cover: { src: './archive/details/saemteo-damon/cover.jpg', width: 1120, height: 700 },
    slices: makeSlices('./archive/details/saemteo-damon', 5, 1120, [
      2089, 2089, 2089, 2089, 2087,
    ]),
  },
  {
    id: 'seedlit-kmong-map',
    num: '14',
    category: 'detail',
    viewerType: 'detail-scroll',
    brand: '씨드릿',
    statusTag: '서비스 판매 페이지 시안',
    title: '크몽 상세페이지 — 매장 지도·내비 세팅',
    description: '포털 지도·6대 내비·예약·페이 통합 세팅 구성을 사장님 눈높이 언어로 풀어낸 서비스 판매 페이지 작업물입니다.',
    formatLabel: '세로 스크롤 · 7분할',
    aspect: '4:5',
    cover: { src: './archive/details/seedlit-kmong-map/cover.jpg', width: 860, height: 1075 },
    slices: makeSlices('./archive/details/seedlit-kmong-map', 7, 860, [
      2419, 2419, 2419, 2419, 2419, 2419, 2418,
    ]),
  },
  {
    id: 'seedlit-kmong-web',
    num: '15',
    category: 'detail',
    viewerType: 'detail-scroll',
    brand: '씨드릿',
    statusTag: '서비스 판매 페이지 시안',
    title: '크몽 상세페이지 — AI가 읽는 매장 홈페이지',
    description: 'AI 검색 시대에 매장이 추천되는 공식 홈페이지 구조와 제작 절차를 설명한 서비스 판매 페이지 작업물입니다.',
    formatLabel: '세로 스크롤 · 11분할',
    aspect: '4:5',
    cover: { src: './archive/details/seedlit-kmong-web/cover.jpg', width: 860, height: 1075 },
    slices: makeSlices('./archive/details/seedlit-kmong-web', 11, 860, [
      2534, 2534, 2534, 2534, 2534, 2534, 2534, 2534, 2534, 2534, 2524,
    ]),
  },
  {
    id: 'seedlit-kmong-aeo',
    num: '16',
    category: 'detail',
    viewerType: 'detail-scroll',
    brand: '씨드릿',
    statusTag: '서비스 판매 페이지 시안',
    title: '크몽 상세페이지 — AI 가게 추천 진단·원고·세팅',
    description: 'AEO·GEO 관점의 4대 AI 추천 진단부터 웹 허브·원고·지도 통합 세팅까지 정리한 서비스 판매 페이지 작업물입니다.',
    formatLabel: '세로 스크롤 · 6분할',
    aspect: '4:5',
    cover: { src: './archive/details/seedlit-kmong-aeo/cover.jpg', width: 860, height: 1075 },
    slices: makeSlices('./archive/details/seedlit-kmong-aeo', 6, 860, [
      2333, 2333, 2333, 2333, 2333, 2330,
    ]),
  },
  {
    id: 'boheomdaum-remaster-landing',
    num: '17',
    category: 'detail',
    viewerType: 'detail-scroll',
    brand: '보험다움',
    statusTag: '실무 랜딩 디자인',
    title: '직장인 표준 보험 설계안 랜딩페이지 리마스터',
    description: '본인부담금 구조·고지사항 기준·나이대별 보험료 표·3대 질환 보장·가입 지연 손해까지 19개 섹션으로 재구성한 랜딩입니다.',
    formatLabel: '세로 스크롤 · 19섹션',
    aspect: '4:5',
    cover: { src: './archive/details/boheomdaum-remaster-landing/cover.jpg', width: 860, height: 1075 },
    slices: makeSlices('./archive/details/boheomdaum-remaster-landing', 42, 860, [
      2437, 2436, 1875, 1875, 1875, 1928, 1928, 1926, 2063, 2063, 2063, 2063,
      1898, 1897, 2179, 2178, 1529, 1528, 1773, 1773, 1772, 2102, 2102, 1598,
      1598, 1622, 1621, 1512, 1512, 1993, 1993, 1883, 1883, 1925, 1925, 1924,
      2156, 2059, 2059, 2057, 2192, 2191,
    ]),
  },
  {
    id: 'boheomdaum-ai-landing',
    num: '18',
    category: 'detail',
    viewerType: 'detail-scroll',
    brand: '보험다움',
    statusTag: '실무 랜딩 디자인',
    title: '실시간 보험 AI 서비스 랜딩페이지',
    description: '보험 AI 상담·중복 보장 분석·보장 플랜 비교·진료내역 타임라인 흐름을 7개 섹션으로 구성한 모바일 랜딩입니다.',
    formatLabel: '세로 스크롤 · 7섹션',
    aspect: '4:5',
    cover: { src: './archive/details/boheomdaum-ai-landing/cover.jpg', width: 860, height: 1075 },
    slices: makeSlices('./archive/details/boheomdaum-ai-landing', 7, 860, [
      1529, 1529, 1529, 1529, 1529, 1529, 1529,
    ]),
  },

  // =========================================================================
  // 3. 숏폼 · 캐러셀 · 카드뉴스 (15)
  // =========================================================================
  {
    id: 'raccoon-ep01-toast',
    num: '19',
    category: 'social',
    viewerType: 'video',
    brand: '오리지널 AI 숏폼',
    statusTag: 'AI 3D 애니메이션',
    title: '라쿤 연구원 EP.01 — 사라진 토스트 실험',
    description: '일관된 캐릭터·조명·카메라 컷을 유지하며, 토스트 굽기를 기록하는 라쿤 연구원과 몰래 훔쳐 먹는 고양이 조수의 코믹한 반전을 연출한 12초 AI 3D 숏폼입니다.',
    formatLabel: '9:16 · 12.2초',
    aspect: '9:16',
    cover: { src: './archive/posters/raccoon-ep01-toast.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/raccoon-ep01-toast.mp4',
      width: 720,
      height: 1280,
      durationSec: 12.2,
      hasAudio: true,
    },
  },
  {
    id: 'raccoon-ep02-milk',
    num: '20',
    category: 'social',
    viewerType: 'video',
    brand: '오리지널 AI 숏폼',
    statusTag: 'AI 3D 애니메이션',
    title: '라쿤 연구원 EP.02 — 우유 증발 미스터리',
    description: '방울 경계선까지 설치한 라쿤 연구원 뒤에서 고양이 조수가 빨대로 우유를 훔쳐 마시는 기승전결을 다컷 일관성으로 완성한 30초 AI 3D 숏폼입니다.',
    formatLabel: '9:16 · 30.0초',
    aspect: '9:16',
    cover: { src: './archive/posters/raccoon-ep02-milk.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/raccoon-ep02-milk.mp4',
      width: 720,
      height: 1280,
      durationSec: 30.0,
      hasAudio: true,
    },
  },
  {
    id: 'miwoo-reel-musaek',
    num: '21',
    category: 'social',
    viewerType: 'video',
    brand: '미우 메모',
    statusTag: '단독 운영 · 릴스',
    title: '성수 무색 (MUSAEK) 완성 릴스',
    description: '직접 방문 촬영한 성수 건식 숙성회 바 테이블 일식집 원자료로 제작한 39.6초 9:16 릴스입니다.',
    formatLabel: '9:16 · 39.6초',
    aspect: '9:16',
    cover: { src: './archive/posters/miwoo-reel-musaek.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/miwoo-reel-musaek.mp4',
      width: 720,
      height: 1280,
      durationSec: 39.6,
      hasAudio: true,
    },
  },
  {
    id: 'miwoo-reel-jjimagi',
    num: '22',
    category: 'social',
    viewerType: 'video',
    brand: '미우 메모',
    statusTag: '단독 운영 · 릴스',
    title: '찌마기 구의점 완성 릴스',
    description: '구의역 겨울 조개찜·석화 방문 기록을 빠른 컷 전환과 자막 리듬으로 편집한 34.3초 릴스입니다.',
    formatLabel: '9:16 · 34.3초',
    aspect: '9:16',
    cover: { src: './archive/posters/miwoo-reel-jjimagi.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/miwoo-reel-jjimagi.mp4',
      width: 720,
      height: 1280,
      durationSec: 34.3,
      hasAudio: true,
    },
  },
  {
    id: 'miwoo-reel-sogongju',
    num: '23',
    category: 'social',
    viewerType: 'video',
    brand: '미우 메모',
    statusTag: '단독 운영 · 릴스',
    title: '소공주 누들 군자 완성 릴스',
    description: '“솔직히 말하면 3점이었어요” 솔직 평점 훅으로 초반 이탈을 줄인 17.5초 짧은 리뷰 릴스입니다.',
    formatLabel: '9:16 · 17.5초',
    aspect: '9:16',
    cover: { src: './archive/posters/miwoo-reel-sogongju.jpg', width: 720, height: 1280 },
    video: {
      src: './archive/videos/miwoo-reel-sogongju.mp4',
      width: 720,
      height: 1280,
      durationSec: 17.5,
      hasAudio: true,
    },
  },
  {
    id: 'miwoo-carousel-musaek',
    num: '24',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '미우 메모',
    statusTag: '단독 운영 · 캐러셀',
    title: '성수 무색 인스타 캐러셀 (6장)',
    description: '직접 촬영한 숙성회 컷과 메뉴별 솔직 평점을 3:4 매거진형 캐러셀로 구성한 발행본입니다.',
    formatLabel: '3:4 · 6장',
    aspect: '3:4',
    cover: { src: './archive/social/miwoo-musaek/slide-01.jpg', width: 900, height: 1200 },
    slides: makeSlides('./archive/social/miwoo-musaek', 'slide', Array(6).fill([900, 1200])),
  },
  {
    id: 'miwoo-carousel-9gongtan',
    num: '25',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '미우 메모',
    statusTag: '단독 운영 · 캐러셀',
    title: '구의역 9공탄 인스타 캐러셀 (7장)',
    description: '연탄불 돼지왕갈비 방문 기록을 원소스 멀티유즈 파이프라인으로 제작한 7장 캐러셀입니다.',
    formatLabel: '3:4 · 7장',
    aspect: '3:4',
    cover: { src: './archive/social/miwoo-9gongtan/slide-01.jpg', width: 900, height: 1200 },
    slides: makeSlides('./archive/social/miwoo-9gongtan', 'slide', Array(7).fill([900, 1200])),
  },
  {
    id: 'miwoo-carousel-jjimagi',
    num: '26',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '미우 메모',
    statusTag: '단독 운영 · 캐러셀',
    title: '찌마기 구의점 인스타 캐러셀 (7장)',
    description: '겨울 조개찜·석화 메뉴 구성과 가격·방문 팁을 7장 카드로 정리한 인스타그램 캐러셀입니다.',
    formatLabel: '3:4 · 7장',
    aspect: '3:4',
    cover: { src: './archive/social/miwoo-jjimagi/slide-01.jpg', width: 900, height: 1200 },
    slides: makeSlides('./archive/social/miwoo-jjimagi', 'slide', Array(7).fill([900, 1200])),
  },
  {
    id: 'miwoo-carousel-hongsam',
    num: '27',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '미우 메모',
    statusTag: '단독 운영 · 캐러셀',
    title: '홍삼웰빙오리 인스타 캐러셀 (7장)',
    description: '오리로스 반 마리·볶음밥·들깨탕 코스 구성을 직관적인 사진·텍스트 조합으로 묶은 7장 캐러셀입니다.',
    formatLabel: '3:4 · 7장',
    aspect: '3:4',
    cover: { src: './archive/social/miwoo-hongsam/slide-01.jpg', width: 900, height: 1200 },
    slides: makeSlides('./archive/social/miwoo-hongsam', 'slide', Array(7).fill([900, 1200])),
  },
  {
    id: 'seedlit-meta-card-01',
    num: '28',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '씨드릿',
    statusTag: '광고 소재 시안',
    title: '메타 카드뉴스 01 — AI 시대 마케팅 세팅',
    description: 'AI 검색 진입 장벽과 무료 진단 화면 결과를 9장 스와이프 서사로 풀어낸 메타 피드 광고 시안입니다.',
    formatLabel: '4:5 · 9장',
    aspect: '4:5',
    cover: { src: './archive/social/seedlit-meta-card-01/slide-01.jpg', width: 900, height: 1125 },
    slides: makeSlides('./archive/social/seedlit-meta-card-01', 'slide', Array(9).fill([900, 1125])),
  },
  {
    id: 'seedlit-meta-card-02',
    num: '29',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '씨드릿',
    statusTag: '광고 소재 시안',
    title: '메타 카드뉴스 02 — 광고를 꺼도 추천되는 가게',
    description: '체험단·광고비 소진 구조에서 벗어나 AI 추천 자산을 쌓는 원리를 8장 카드로 정리한 시안입니다.',
    formatLabel: '4:5 · 8장',
    aspect: '4:5',
    cover: { src: './archive/social/seedlit-meta-card-02/slide-01.jpg', width: 900, height: 1125 },
    slides: makeSlides('./archive/social/seedlit-meta-card-02', 'slide', Array(8).fill([900, 1125])),
  },
  {
    id: 'seedlit-kakao-moment',
    num: '30',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '씨드릿',
    statusTag: '광고 소재 시안',
    title: '카카오 모먼트 디스플레이 배너 6종',
    description: '정사각(1:1)·와이드(2:1) 지면 규격에 맞춰 3가지 카피 변주를 구성한 카카오 모먼트 배너 시안입니다.',
    formatLabel: '1:1 / 2:1 · 6종',
    aspect: '1:1',
    cover: { src: './archive/social/seedlit-kakao-moment/slide-01.jpg', width: 900, height: 900 },
    slides: makeSlides(
      './archive/social/seedlit-kakao-moment',
      'slide',
      [
        [900, 900],
        [900, 450],
        [900, 900],
        [900, 450],
        [900, 900],
        [900, 450],
      ],
      [
        'A안 정사각 (1:1) — 손님이 AI에게 물으면 우리 가게가 나올까요?',
        'A안 와이드 (2:1) — 피드/비즈보드 대응형',
        'B안 정사각 (1:1) — 리뷰 500개여도 AI는 모를 수 있어요',
        'B안 와이드 (2:1) — 피드/비즈보드 대응형',
        'C안 정사각 (1:1) — 30초 무료 진단 유도형',
        'C안 와이드 (2:1) — 피드/비즈보드 대응형',
      ]
    ),
  },
  {
    id: 'seedlit-daangn-news',
    num: '31',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '씨드릿',
    statusTag: '광고 소재 시안',
    title: '당근 소식 캐러셀 — “네이버 블로그 쓰는데 왜 AI는 모를까”',
    description: '지역 소상공인 사장님이 자주 묻는 AI 검색 누락 원인을 5장 정사각 카드로 풀어낸 당근 소식 시안입니다.',
    formatLabel: '1:1 · 5장',
    aspect: '1:1',
    cover: { src: './archive/social/seedlit-daangn-news/slide-01.jpg', width: 900, height: 900 },
    slides: makeSlides('./archive/social/seedlit-daangn-news', 'slide', Array(5).fill([900, 900])),
  },
  {
    id: 'seedlit-daangn-profile',
    num: '32',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '씨드릿',
    statusTag: '광고 소재 시안',
    title: '당근 비즈프로필 안내 카드 (7장)',
    description: '비즈프로필 방문 사장님에게 홈페이지·지도·진단 산출물과 진행 절차를 요약 전달하는 7장 시안입니다.',
    formatLabel: '3:4 · 7장',
    aspect: '3:4',
    cover: { src: './archive/social/seedlit-daangn-profile/slide-01.jpg', width: 900, height: 1200 },
    slides: makeSlides('./archive/social/seedlit-daangn-profile', 'slide', Array(7).fill([900, 1200])),
  },
  {
    id: 'boheomdaum-driver-cards',
    num: '33',
    category: 'social',
    viewerType: 'slide-deck',
    brand: '보험다움',
    statusTag: '실무 카드뉴스',
    title: '카카오채널 운전자보험 핵심 정리 카드뉴스 (8장)',
    description: '자동차보험 vs 운전자보험 비교부터 12대 중과실·사고 처리 4단계·필수 특약을 8장 인포그래픽으로 정리했습니다.',
    formatLabel: '4:5 · 8장',
    aspect: '4:5',
    cover: { src: './archive/social/boheomdaum-driver-cards/slide-01.jpg', width: 900, height: 1125 },
    slides: makeSlides('./archive/social/boheomdaum-driver-cards', 'slide', Array(8).fill([900, 1125])),
  },

  // =========================================================================
  // 4. 썸네일 (4)
  // =========================================================================
  {
    id: 'yt-thumb-restoration',
    num: '34',
    category: 'thumbnail',
    viewerType: 'slide-deck',
    brand: '이름 없는 복원실',
    statusTag: '유튜브 패키징',
    title: '역사 인물 본편 대표 썸네일 3종',
    description: '펜화 일러스트 톤과 시대 기록 카피를 일관되게 고정한 유튜브 역사 다큐멘터리 본편 썸네일 3종입니다.',
    formatLabel: '16:9 · 3종',
    aspect: '16:9',
    cover: { src: './archive/thumbs/yt-restoration/thumb-01.jpg', width: 1280, height: 720 },
    slides: makeSlides(
      './archive/thumbs/yt-restoration',
      'thumb',
      Array(3).fill([1280, 720]),
      [
        '복원 No.18 — 1903년 잉글랜드 탄광마을 (코넌 도일 편)',
        '복원 No.17 — 1699년 런던의 감옥에서 (뉴턴 편)',
        '복원 No.16 — 1906년 농촌으로 간 교실',
      ]
    ),
  },
  {
    id: 'yt-thumb-anime',
    num: '35',
    category: 'thumbnail',
    viewerType: 'slide-deck',
    brand: '애니 인물록',
    statusTag: '유튜브 패키징',
    title: '인물 서사 본편 대표 썸네일 3종',
    description: '원작 영상을 쓰지 않고 기준 얼굴 컬러 재구성 아트워크와 강렬한 대조 타이포로 패키징한 썸네일 3종입니다.',
    formatLabel: '16:9 · 3종',
    aspect: '16:9',
    cover: { src: './archive/thumbs/yt-anime/thumb-01.jpg', width: 1280, height: 720 },
    slides: makeSlides(
      './archive/thumbs/yt-anime',
      'thumb',
      Array(3).fill([1280, 720]),
      [
        '나루토 · 카카시 — 모두 잃고도 스승이 된 남자',
        '코드 기아스 — 왜 스스로 가면을 벗었을까',
        '진격의 거인 · 리바이 — 부하 서른 명을 제 손으로 벴다',
      ]
    ),
  },
  {
    id: 'yt-thumb-boheomroad',
    num: '36',
    category: 'thumbnail',
    viewerType: 'slide-deck',
    brand: '보험로드',
    statusTag: '실무 썸네일',
    title: '유튜브 대표 썸네일 3종',
    description: '종합보험 설계안 공개·입점 설계사 모집 안내·산후조리원 보험 가이드 주제의 핵심 수치와 조건을 한눈에 읽히게 구성한 16:9 썸네일 3종입니다.',
    formatLabel: '16:9 · 3종',
    aspect: '16:9',
    cover: { src: './archive/thumbs/yt-boheomroad/thumb-01.jpg', width: 1280, height: 720 },
    slides: makeSlides(
      './archive/thumbs/yt-boheomroad',
      'thumb',
      Array(3).fill([1280, 720]),
      [
        '종합보험 설계안 공개 — 5년간 94%가 유지한 종합보험 설계안 공개! (대표 영상 · 조회수 1.8만 회)',
        '입점 설계사 모집 안내 — 보험로드 입점 설계사 모집 안내 · 지원 자격 5가지',
        '산후조리원 보험 가이드 — 출산 1년 전엔 가입해야 최대 140만 원 받습니다',
      ]
    ),
  },
  {
    id: 'seedlit-kmong-thumbs',
    num: '37',
    category: 'thumbnail',
    viewerType: 'slide-deck',
    brand: '씨드릿',
    statusTag: '서비스 썸네일',
    title: '크몽 서비스 대표 썸네일 2종',
    description: '매장 지도·내비 풀세팅과 AI 가게 추천 통합 세팅 서비스의 핵심 혜택을 4:3 지면에 압축한 대표 썸네일입니다.',
    formatLabel: '4:3 · 2종',
    aspect: '4:3',
    cover: { src: './archive/thumbs/seedlit-kmong-thumbs/thumb-01.jpg', width: 652, height: 488 },
    slides: makeSlides(
      './archive/thumbs/seedlit-kmong-thumbs',
      'thumb',
      [
        [652, 488],
        [652, 488],
      ],
      [
        '지도 6곳·6대 내비·예약·페이 통합 세팅 대표 썸네일',
        '챗GPT·N포털 AI 가게 추천 진단·통합 세팅 대표 썸네일',
      ]
    ),
  },
];

export const ARCHIVE_FILTERS: { id: ArchiveCategory; label: string; count: number }[] = [
  { id: 'all', label: '전체', count: ARCHIVE_WORKS.length },
  ...ARCHIVE_SECTIONS.map((sec) => ({
    id: sec.id as ArchiveCategory,
    label: sec.filterLabel,
    count: ARCHIVE_WORKS.filter((w) => w.category === sec.id).length,
  })),
];
