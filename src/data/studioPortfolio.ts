export type WorkCategory = 'all' | 'ax' | 'marketing' | 'product';
export type DecisionStatus = 'all' | 'adopt' | 'pivot' | 'fix' | 'drop';
export type ViewMode = 'gallery' | 'list';

export interface AttitudeScene {
  num: string;
  title: string;
  body: string;
  context: string;
}

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectMetricItem {
  value: string;
  label: string;
}

export interface StudioProject {
  id: string;
  num: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  period: string;
  categories: Exclude<WorkCategory, 'all'>[];
  categoryCode: string;
  ownershipBadge: string;
  isCollaborative: boolean;
  headlineMetric: string;
  headlineMetricLabel: string;
  oneLineInsight: string;
  marketerAngle: string;
  axAngle: string;
  layoutHint: 'wide-left' | 'portrait-right' | 'wide-full' | 'landscape-half' | 'qa-poster';
  visualKind:
    | 'wide-plate'
    | 'wide-contain'
    | 'wide-panorama'
    | 'portrait-trio'
    | 'portrait-cover'
    | 'landscape-cover'
    | 'moajo-poster';
  images: ProjectImage[];
  previewImage?: string;
  metrics: ProjectMetricItem[];
  roleSplit: {
    mineLabel: string;
    mine: string;
    partnerLabel: string;
    partner: string;
  };
  stages: {
    background: string;
    reframe: string;
    workflow: string;
    results: string;
    retrospect: string;
  };
  links: ProjectLink[];
}

export interface LoopStep {
  num: string;
  title: string;
  code: string;
  rule: string;
  evidenceTitle: string;
  evidenceBody: string;
}

export interface TechDecision {
  period: string;
  experiment: string;
  finding: string;
  status: Exclude<DecisionStatus, 'all'>;
  statusLabel: string;
  outcome: string;
}

export interface ToolCheckRow {
  stage: string;
  tools: string;
  humanCheck: string;
}

export interface CareerEntry {
  period: string;
  title: string;
  detail: string;
}

export interface ChannelGroup {
  name: string;
  links: ProjectLink[];
}

export const NAV_ITEMS = [
  { href: '#about', label: '소개' },
  { href: '#works', label: '프로젝트 (8)' },
  { href: '#method', label: '일하는 방식' },
  { href: '#info', label: '배경·채널' },
] as const;

export const ATTITUDE_SCENES: AttitudeScene[] = [
  {
    num: '01',
    title: '먼저 다가가 신뢰를 만드는 태도',
    body: '공병 장교로 처음 부임했을 때 용사들과 매일 함께 운동하며 먼저 다가가 신뢰를 쌓았습니다.',
    context: 'ROTC · 공병 중위',
  },
  {
    num: '02',
    title: '꺼리는 일을 맡아 막힌 문제를 푸는 태도',
    body: '대학 건설산업관리 경진대회에서 역할 갈등이 생겼을 때 모두가 피하던 파트를 맡아 팀을 정리하고 장려상을 받았습니다.',
    context: '무영CM 경진대회',
  },
  {
    num: '03',
    title: '손으로 부딪혀 답을 찾고 시스템으로 굳히는 태도',
    body: '첫 편을 16번째 시안(v16)까지 집요하게 고쳐 답을 찾고, 그 과정을 지침(SOP)과 자동화 도구로 남깁니다.',
    context: 'AX · 콘텐츠 운영',
  },
];

export const HERO_METRICS: StudioMetric[] = [
  {
    value: '39.3% → 58.2%',
    label: '썰정집 계속 시청 비율',
    detail: '전환 전 89편 vs 후 38편 (YouTube Studio 2026-12-23)',
  },
  {
    value: '170편+',
    label: '유튜브 3개 채널 누적 공개',
    detail: '썰정집 135 · 복원실 18 · 인물록 17',
  },
  {
    value: '32개 매장',
    label: '미우 메모 원소스 멀티유즈',
    detail: '1회 방문 → 최대 5채널 패키지 제작',
  },
  {
    value: '8개 케이스',
    label: '7개 브랜드·채널 (앱 · 마케팅 · AX)',
    detail: '단독 채널 4개 · 협업 서비스 4개 케이스 (앱 공동 개발·출시·SEO/AEO/GEO·프로덕트)',
  },
];

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    id: 'travel-social-app',
    num: '01',
    title: '트래블소셜 · 여행 동행 앱',
    englishTitle: 'TRAVEL SOCIAL · PRODUCT LAUNCH',
    subtitle: '지도 기반 여행 동행 앱 공동 기획·개발·스토어 출시',
    period: '2025—2026',
    categories: ['product', 'ax'],
    categoryCode: '앱 기획·개발·출시 / QA',
    ownershipBadge: '공동 기획·개발·출시',
    isCollaborative: true,
    headlineMetric: 'iOS 출시 · Android 검증',
    headlineMetricLabel: '기획→개발→스토어 출시 공동 수행',
    oneLineInsight:
      '지도 기반 여행 동행 앱의 기획·개발·UI/UX·실기기 QA·iOS App Store 출시 및 Android 검증까지 전 과정을 공동 수행했습니다.',
    marketerAngle:
      '안드로이드 출시 전 마케팅·유입 전략을 수립하고, 타깃 여행자의 탐색·참여 동선에 맞춰 지도·동행 카드·오픈채팅 화면 흐름과 진입 장벽을 직접 구현·개선했습니다.',
    axAngle:
      '2인 팀으로 앱 기획부터 AI 코딩 도구를 활용한 기능·화면 개발, UI/UX 구현, 실기기 QA, iOS App Store(id6808584661) 출시 및 Android Play Console 검증까지 상용 모바일 앱 배포 전 과정을 직접 수행했습니다.',
    layoutHint: 'wide-left',
    visualKind: 'wide-plate',
    images: [
      {
        src: './images/travelsocial-app.jpg',
        width: 1400,
        height: 875,
        alt: '트래블소셜 여행 동행 앱 실제 화면 3종: 발리 지도 동행 핀 탐색, 동행 상세 카드, 짱구 수다방 오픈채팅',
        caption: '트래블소셜 앱 핵심 흐름 3화면: ① 지도 기반 동행 핀 탐색 ② 동행 상세 정보·참여 ③ 현지 오픈채팅방.',
      },
    ],
    previewImage: './images/travelsocial-app.jpg',
    metrics: [
      { value: 'iOS App Store', label: '공동 개발·정식 출시 (id6808584661)' },
      { value: 'Android 검증', label: '실기기 QA·Play Console 배포 점검' },
      { value: '기획→개발→출시', label: '기능·UI/UX 직접 구현 및 출시 전략' },
    ],
    roleSplit: {
      mineLabel: '본인 수행 범위',
      mine: '앱 기획·기능 및 화면 개발(AI 코딩 도구 활용 포함)·UI/UX 구현·실기기 QA·iOS App Store 출시 및 Android Play Console 검증·출시 전 마케팅 전략 수립',
      partnerLabel: '운영 형태',
      partner: '2인 팀 공동 기획·개발·출시 (기획·기능 구현·화면 개발·실기기 QA·스토어 출시 전 과정 공동 수행)',
    },
    stages: {
      background:
        '혼자 떠나는 여행자가 현지에서 식사·액티비티·택시 이동을 함께할 동행을 찾으려 해도, 기존 커뮤니티는 시간·장소·인원이 흩어져 있어 즉시 만나기 어려웠습니다.',
      reframe:
        '게시판 목록 중심이 아니라 지도 위 핀으로 장소·시간·예산·인원을 한눈에 확인하고, 동행 상세 카드에서 바로 참여·오픈채팅으로 이어지는 제품 구조로 기획하고 직접 구현했습니다.',
      workflow:
        '2인 팀으로 기획부터 기능·화면 개발(AI 코딩 도구 활용 포함), UI/UX 구현, 실기기 QA, iOS App Store 출시와 Android Play Console 검증, 출시 전 마케팅 전략 수립까지 전 과정을 공동으로 수행했습니다.',
      results:
        '공식 웹사이트(travelsocial.app)와 iOS App Store(id6808584661) 상용 앱 정식 출시를 완주했고, Android 실기기 검증과 출시 전 초기 유입 전략 기반을 함께 구축했습니다.',
      retrospect:
        '직접 기능과 화면을 개발하고 실기기 QA·사용자 흐름 점검까지 병행하며 기획 의도가 실제 배포 앱에 그대로 반영되게 만드는 속도를 체감했습니다. 제품 개발·출시와 마케팅 유입을 하나의 주기로 묶어 설계하는 기준을 다졌습니다.',
    },
    links: [
      { label: '공식 웹사이트', href: 'https://travelsocial.app' },
      { label: 'iOS App Store', href: 'https://apps.apple.com/kr/app/id6808584661' },
    ],
  },
  {
    id: 'travel-social-content',
    num: '02',
    title: '트래블소셜 · 매거진 v3 & 스레드',
    englishTitle: 'TRAVEL SOCIAL · CONTENT GROWTH',
    subtitle: '인스타 매거진 v3(01~59호) · 스레드 공식 화법(29건)',
    period: '2025—2026',
    categories: ['marketing', 'ax'],
    categoryCode: '콘텐츠 마케팅 / AX 제작',
    ownershipBadge: '마케팅·콘텐츠 전담',
    isCollaborative: true,
    headlineMetric: '01~59호 · 29건',
    headlineMetricLabel: '매거진 v3 초안 · 스레드 직접 운영',
    oneLineInsight:
      '앱 기능 홍보 대신 여행자가 저장·공유하고 싶은 인스타 매거진 v3와 스레드 공식 화법으로 초기 유입 구조를 전담 설계했습니다.',
    marketerAngle:
      '주제·표지·사진·훅·게시 주기를 직접 결정하며 매거진 v3 초안 01~59호(발행 보관 14편, 45호 삿포로편 직접 업로드)를 구축했고, 스레드 공식 계정을 시작해 화법 정립과 29건 직접 운영을 수행했습니다.',
    axAngle:
      '첫 화면 텍스트를 덜어내고 영상·훅을 강화하는 반복 개선 기준을 매거진 v3(캐러셀 + 나레이션 릴스) 제작 체계로 정리하고, 스레드 공식 화법 가이드로 일관된 발행 루틴을 만들었습니다.',
    layoutHint: 'portrait-right',
    visualKind: 'portrait-cover',
    images: [
      {
        src: './images/travelsocial-sapporo.jpg',
        width: 960,
        height: 1280,
        alt: '트래블소셜 인스타 매거진 v3 45호 겨울 삿포로 처음이라면 이것부터 7가지 표지',
        caption: '인스타 매거진 v3 45호 「겨울 삿포로 처음이라면 이것부터 7가지」 직접 업로드 표지.',
      },
    ],
    previewImage: './images/travelsocial-sapporo.jpg',
    metrics: [
      { value: '01~59호', label: '인스타 매거진 v3 초안 (발행 보관 14편)' },
      { value: '45호 삿포로', label: '표지·훅 개선 후 직접 업로드' },
      { value: '29건 운영', label: '스레드 공식 계정 시작·화법 정립 (~11/3)' },
    ],
    roleSplit: {
      mineLabel: '본인 수행 범위',
      mine: '인스타 매거진 v3 전 과정(주제·표지·사진·훅·게시 주기 기획, 초안 01~59호·발행 보관 14편·45호 삿포로편 직접 업로드), 스레드 공식 계정 시작·화법 정립·직접 운영(11/3까지 29건 기록)',
      partnerLabel: '운영 형태',
      partner: '2인 팀 공동 개발·출시 앱의 공식 콘텐츠 마케팅·채널 운영 전담',
    },
    stages: {
      background:
        '여행 동행 앱을 알릴 때 앱 기능 설명만 반복하면 광고처럼 지나치기 쉬워, 여행자가 먼저 저장하고 팔로우하고 싶어지는 공식 콘텐츠 채널과 화법이 필요했습니다.',
      reframe:
        '첫 화면에 텍스트를 빼곡히 채우던 기존 카드 구성을 과감히 버리고, 첫 장 텍스트를 줄이고 사진·영상·강한 훅을 전면에 세운 인스타 매거진 v3(캐러셀 + 나레이션 릴스)와 친근한 스레드 공식 화법으로 재정의했습니다.',
      workflow:
        '여행 시즌과 도시별 수요를 기준으로 주제·표지·사진·훅·게시 주기를 직접 결정했습니다. 매거진 v3 초안 01~59호를 제작·피드백하며 발행 보관 14편을 축적하고(45호 삿포로편 직접 업로드), 스레드 공식 계정을 열어 화법을 정립한 뒤 11월 3일까지 29건을 직접 게시했습니다.',
      results:
        '인스타그램(@travel_social.app) 매거진 v3와 스레드(@travel_social.app) 공식 채널의 제작 기준·화법·발행 체계를 구축해 앱 홍보와 여행 정보 유입을 자연스럽게 연결했습니다.',
      retrospect:
        '발행 체계와 화법 정립은 완수했으나 초기에 게시물별 저장·유입 전환 지표의 정기 추적 루틴이 부족했습니다. 이후 채널 운영에서는 제작과 동시에 지표 트래킹 단계를 필수 연결했습니다.',
    },
    links: [
      { label: '인스타그램 @travel_social.app', href: 'https://www.instagram.com/travel_social.app' },
      { label: '스레드 @travel_social.app', href: 'https://www.threads.com/@travel_social.app' },
    ],
  },
  {
    id: 'ssul-shorts',
    num: '03',
    title: '썰정집',
    englishTitle: 'SSUL SHORT-FORM SYSTEM',
    subtitle: '유튜브 사연 쇼츠 135편 공개',
    period: '2024—2026',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 마케팅',
    ownershipBadge: '단독 운영',
    isCollaborative: false,
    headlineMetric: '39.3% → 58.2%',
    headlineMetricLabel: '계속 시청 비율 평균',
    oneLineInsight: '도입부 A/B 테스트 실패를 인정하고 16번째 시안(v16)에서 소재·호흡·음성 검증을 전면 재설계했습니다.',
    marketerAngle:
      'EP11~20 도입부 A/B 테스트(47.8% vs 45.8%)에서 한 줄 수정의 한계를 확인한 뒤, 감동 사연·흐린 실사풍·평균 23장면(2.7초 전환)·감정별 자막 색으로 전환해 계속 시청 39.3%→58.2%, 평균 시청 13초→22초, 누적 131,717회를 만들었습니다.',
    axAngle:
      '참고 채널 측정으로 초당 6.4자 발화 속도를 기준화하고, 대사마다 음성 3후보 생성 후 Whisper 자동 선별, 무음 환각 버그 수정, 원문 왜곡("집기 값 300") 검수 적발까지 제작·검수 파이프라인을 구축했습니다.',
    layoutHint: 'wide-left',
    visualKind: 'wide-contain',
    images: [
      {
        src: './images/ssul-comparison.jpg',
        width: 1400,
        height: 442,
        alt: '썰정집 화면 변화 비교: EP51~79 웹툰, EP80~94 일러스트, 11월 20일 이후 감동 사연 흐린 실사풍',
        caption: 'EP51~79 웹툰(6장 반복) → EP80~94 일러스트 → 11월 20일 이후 감동 사연 흐린 실사풍(평균 23장면) 전환 비교.',
      },
    ],
    previewImage: './images/ssul-comparison.jpg',
    metrics: [
      { value: '39.3% → 58.2%', label: '계속 시청 비율 (전 89편 vs 후 38편)' },
      { value: '13초 → 22초', label: '편당 평균 시청 시간' },
      { value: '135편 · 131,717회', label: '유튜브 누적 공개 및 조회수' },
    ],
    roleSplit: {
      mineLabel: '단독 수행 범위',
      mine: '소재 선정, A/B 테스트 설계·판독, v16 포맷 재설계, 초당 6.4자 발화 기준 수립, Whisper 자동 선별·무음 환각 수정, Remotion/FFmpeg 조립, 대본 교차 검수 및 채널 예약 운영 전 과정',
      partnerLabel: '운영 형태',
      partner: '1인 단독 기획·제작·운영 (AI 코딩 도구로 파이프라인 스크립트 작성, 기준 수립과 최종 검수 직접 수행)',
    },
    stages: {
      background:
        '초기 웹툰·일러스트 방식은 그림 6장 안팎을 돌려 쓰며 마스코트와 꾸밈 문구가 화면을 채웠고, 계속 시청 비율이 39%대에 머물러 시청자 이탈이 빨랐습니다.',
      reframe:
        '처음에는 도입부 문장만 고치면 된다고 보고 EP11~20 A/B 테스트를 진행했으나 새 도입부 47.8% vs 기존 45.8%로 차이가 크지 않았습니다(EP19 조회 8회 제외). 실패를 인정하고 길이와 그림체를 순차 변경하며 16번째 시안(v16)까지 실험해, 감동 사연 + 흐린 실사풍 + 평균 23장면(약 2.7초 전환) + 감정별 자막 색으로 포맷 전체를 재정의했습니다.',
      workflow:
        '참고 채널을 직접 측정해 초당 6.4자 발화 속도를 기준화했습니다. 대사 줄마다 음성 후보 3개를 생성해 Whisper 받아쓰기로 정확한 것만 자동 선별하고, 무음 구간에서 없는 말을 지어내는 Whisper 환각 버그를 잡아 말소리 구간만 재검사하도록 고쳤습니다. 별도 대본 검수에서는 원문에 없는 왜곡 표현("집기 값 300")을 적발해 출고 전에 차단했습니다.',
      results:
        'YouTube Studio 2026-12-23 기준(전환 전 89편 vs 후 38편, 조회 100회 미만 8편 제외) 계속 시청 비율 평균 39.3% → 58.2%, 편당 평균 시청 시간 13초 → 22초, 조회수 중앙값 1,026 → 1,111로 상승했습니다. 누적 135편 공개, 총 131,717회를 기록했습니다.',
      retrospect:
        '소재·화면·말투·음악을 함께 바꿔 개별 변수의 기여도를 분리하지 못한 점이 아쉬움으로 남았습니다. 다음 실험부터는 단일 변수 통제 조건을 먼저 기록하고 시작합니다.',
    },
    links: [
      { label: '유튜브 @썰정집', href: 'https://www.youtube.com/@%EC%8D%B0%EC%A0%95%EC%A7%91' },
    ],
  },
  {
    id: 'miwoo-memo',
    num: '04',
    title: '미우 메모',
    englishTitle: 'MIWOO MEMO ARCHIVE',
    subtitle: '직접 다녀온 가게 5채널 원소스 멀티유즈',
    period: '2024—2026',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 마케팅',
    ownershipBadge: '단독 운영',
    isCollaborative: false,
    headlineMetric: '32개 매장',
    headlineMetricLabel: '1회 방문 → 최대 5채널 패키지',
    oneLineInsight: 'AI 선조사→메뉴별 질문으로 순서를 뒤집고, 코드 점검과 분리 AI 검수로 32개 매장 5채널 발행 체계를 만들었습니다.',
    marketerAngle:
      '블로그·인스타 캐러셀·릴스·틱톡·스레드까지 채널별 문법에 맞게 원소스 멀티유즈 패키지를 설계하고, 발행 전 네이버 검색 핵심어·제목 길이·중복 문장·근거 없는 가격을 자동 점검(blog_check.py)했습니다.',
    axAngle:
      '질문 순서를 역전(AI 선조사 → 주문 메뉴별 질문 → 본인 감상 입력)해 초안 밀도를 높이고, 성수 무색 원자료 35개→33파일 생성, 천향원 시청점 접수~임시저장 약 45분, 1차 코드 통과 후 2차 분리 AI 검수로 사실·사진 오류 3건을 적발했습니다.',
    layoutHint: 'portrait-right',
    visualKind: 'portrait-trio',
    images: [
      {
        src: './images/miwoo-musaek-carousel.jpg',
        width: 960,
        height: 1280,
        alt: '미우 메모 성수 무색 인스타그램 캐러셀 1번 표지',
        caption: '성수 무색 — 인스타그램 캐러셀 1번 표지 (원자료 35개 → 4채널 33파일 생성).',
      },
      {
        src: './images/miwoo-9gongtan-carousel.jpg',
        width: 960,
        height: 1280,
        alt: '미우 메모 구의역 9공탄 인스타그램 캐러셀 표지',
        caption: '구의역 9공탄 — 인스타그램 캐러셀 표지 (블로그·인스타·틱톡·스레드 등 5개 플랫폼 게시).',
      },
      {
        src: './images/miwoo-musaek-reel.jpg',
        width: 800,
        height: 1422,
        alt: '미우 메모 성수 무색 릴스 커버 이미지',
        caption: '성수 무색 — 릴스 9:16 커버 (멀티채널 패키지 구성).',
      },
    ],
    previewImage: './images/miwoo-musaek-carousel.jpg',
    metrics: [
      { value: '32개 매장', label: '발리·국내 콘텐츠 패키지 제작·납품' },
      { value: '35개 → 33파일', label: '성수 무색 4채널 산출 (오류 3건 적발)' },
      { value: '약 45분', label: '천향원 시청점 접수~임시저장 (수정 4건 포함)' },
    ],
    roleSplit: {
      mineLabel: '단독 수행 범위',
      mine: '직접 방문 촬영, AI 선조사·메뉴별 질문 설계, blog_check.py 검증 기준 정의, 2차 분리 AI 교차 검수, 네이버 블로그·인스타·틱톡·스레드 4~5채널 편집 및 최종 발행 전 과정',
      partnerLabel: '운영 형태',
      partner: '1인 단독 운영 (무거운 AI 봇 팀을 과감히 종료하고 작업 지침(SOP) 기반으로 단순화)',
    },
    stages: {
      background:
        '직접 다녀온 가게를 블로그·캐러셀·릴스·스레드·틱톡에 따로 올리면 반복 공수가 지나치게 크고, AI에게 막연히 감상만 넘기면 가게 고유의 매력과 실제 주문 메뉴 디테일이 뭉개졌습니다.',
      reframe:
        '질문 순서를 반대로 뒤집었습니다. AI가 먼저 가게 정보와 메뉴 맥락을 조사한 뒤, 내가 실제로 주문한 메뉴별로 구체적 질문을 던지면 본인 감상과 점수를 답하는 구조로 바꿨습니다. 또한 관리 부담만 크던 AI 봇 팀 운영을 접고 작업 지침(SOP)과 검증 스크립트로 단순화했습니다.',
      workflow:
        '방문 원자료 수집 → AI 선조사 및 주문 메뉴별 질문 → 본인 맛·점수·재방문 의사 입력 → 최대 5채널 패키지 생성 → 1차 코드 자동 점검(blog_check.py: 네이버 검색 핵심어·제목 길이·중복 문장·근거 없는 가격·사진 분류·얼굴 가리기) → 2차 분리 AI 사실·사진 교차 검수 → 네이버 임시저장 후 본인 최종 발행 순으로 운영합니다.',
      results:
        '발리·국내 총 32개 매장 패키지를 제작·납품했습니다. 성수 ‘무색’은 사진·영상 35개로 33개 파일을 생성했고 1차 코드 통과 후 2차 분리 AI 검수에서 사실·사진 설명 오류 3건을 적발했습니다. ‘천향원 시청점’은 접수부터 검수 수정 4건 포함 첫 임시저장까지 약 45분이 걸렸으며, 9공탄(5개 플랫폼)·홍삼웰빙오리(4개 채널)를 실제 게시했습니다.',
      retrospect:
        '자동화 이전의 수작업 기준 시간을 미리 재 두지 않아 단축률(%)을 숫자로 제시하지 못한 점이 아쉽습니다. 이후 새 업무에서는 자동화 착수 전 소요 시간과 오류 건수부터 기록합니다.',
    },
    links: [
      { label: '네이버 블로그', href: 'https://blog.naver.com/miwooo_' },
      { label: '인스타그램 @mw__memo', href: 'https://www.instagram.com/mw__memo/' },
      { label: '틱톡 @mw_memo', href: 'https://www.tiktok.com/@mw_memo' },
      { label: '스레드 @mw__memo', href: 'https://www.threads.com/@mw__memo' },
    ],
  },
  {
    id: 'seedlit',
    num: '05',
    title: '씨드릿 & 캑터스 커리 클럽',
    englishTitle: 'SEEDLIT · SEO / AEO / GEO',
    subtitle: '동네 가게 AI 검색 최적화 서비스 및 주요 고객 납품',
    period: '2026',
    categories: ['ax', 'marketing', 'product'],
    categoryCode: 'SEO·AEO·GEO / 기획·납품',
    ownershipBadge: '공동 운영 · 본인 담당',
    isCollaborative: true,
    headlineMetric: 'SEO · AEO · GEO',
    headlineMetricLabel: '최적화 홈페이지 구성 · 2026.12.22 납품',
    oneLineInsight: 'SEO·AEO·GEO 이해를 바탕으로 AI 검색이 잘 읽고 추천하는 최적화 홈페이지를 구성하고, 고객 납품과 진단 화면을 개편했습니다.',
    marketerAngle:
      'SEO·AEO·GEO(검색엔진·AI 답변엔진·생성형 검색 최적화) 구조로 가게 정보를 설계하고, 캑터스 커리 클럽의 브랜드 방향("카레를 핑계로 모이는 동네 클럽")과 사장님 눈높이의 /ai-seo/ 진단·대시보드 문구를 정비했습니다.',
    axAngle:
      '주요 고객 사례 캑터스 커리 클럽(cactuscurryclub.kr)의 기획·제작·관리 화면·도메인 연결(2026-12-22)을 납품하고, 기술적 지표를 비전문가 사장님이 바로 이해할 수 있는 진단 입력 흐름과 대시보드 구조로 개선했습니다.',
    layoutHint: 'wide-full',
    visualKind: 'wide-panorama',
    images: [
      {
        src: './images/cactus-curry-pc.jpg',
        width: 1400,
        height: 518,
        alt: '캑터스 커리 클럽 PC 홈페이지 완성본 주요 화면 7종 모음',
        caption: '주요 고객 납품 사례 캑터스 커리 클럽(cactuscurryclub.kr) — SEO·AEO·GEO 최적화 홈페이지 PC 주요 화면 7종.',
      },
    ],
    previewImage: './images/cactus-curry-pc.jpg',
    metrics: [
      { value: 'SEO·AEO·GEO', label: 'AI 검색 최적화 홈페이지 구조 설계' },
      { value: '2026.12.22', label: '캑터스 커리 클럽 납품·도메인 연결' },
      { value: '/ai-seo/', label: '진단 입력 화면·사장님 대시보드 개편' },
    ],
    roleSplit: {
      mineLabel: '본인 담당 범위',
      mine: 'SEO·AEO·GEO 이해 기반 최적화 홈페이지 구성, 캑터스 커리 클럽 기획·브랜드 방향("카레를 핑계로 모이는 동네 클럽")·제작·관리 화면·도메인 연결, /ai-seo/ 진단 화면 개편, 사장님 눈높이 대시보드 개선, 무료 진단 운영',
      partnerLabel: '협업 범위 (개발 파트너)',
      partner: '백엔드 서버·결제·측정 및 글쓰기 엔진 개발 담당',
    },
    stages: {
      background:
        '동네 가게는 포털 검색뿐 아니라 ChatGPT·Gemini 같은 AI 답변엔진과 생성형 검색에서 잘 읽히고 추천될 웹 구조가 부족했고, 사장님이 현재 상태를 이해할 수 있는 화면도 복잡했습니다.',
      reframe:
        '단순 예쁜 소개 페이지나 개발자 중심 지표 나열 대신, SEO·AEO·GEO 관점에서 가게의 정체성·메뉴·위치·맥락을 명확히 구조화한 홈페이지와 사장님 언어로 번역된 진단·대시보드 경험으로 재설계했습니다.',
      workflow:
        '백엔드·결제·측정/글쓰기 엔진은 개발 파트너가 담당하고, 본인은 SEO·AEO·GEO 최적화 홈페이지 구성과 주요 고객 캑터스 커리 클럽의 브랜드 방향("카레를 핑계로 모이는 동네 클럽") 기획·제작·관리 화면·도메인 연결을 수행했습니다. 동시에 /ai-seo/ 진단 입력 화면과 고객 대시보드를 사장님 눈높이로 개편했습니다.',
      results:
        '씨드릿 공식 서비스(seedlit.co)와 진단 화면(/ai-seo/)을 운영 중이며, 주요 고객 사례 캑터스 커리 클럽(cactuscurryclub.kr) 홈페이지를 2026년 12월 22일 납품 완료했습니다.',
      retrospect:
        '홈페이지 자동 제작 시제품도 직접 실험해 보았으나 실제 납품 품질과 브랜드 개성이 우선이라고 판단해 무리하게 자동화하지 않았습니다. 고객이 받는 최종 완성도를 기준으로 자동화 경계를 세웠습니다.',
    },
    links: [
      { label: '씨드릿 seedlit.co', href: 'https://seedlit.co' },
      { label: 'AI 검색 진단 /ai-seo/', href: 'https://seedlit.co/ai-seo/' },
      { label: '캑터스 커리 클럽', href: 'https://cactuscurryclub.kr' },
    ],
  },
  {
    id: 'unnamed-restoration',
    num: '06',
    title: '이름 없는 복원실',
    englishTitle: 'UNNAMED RESTORATION ARCHIVE',
    subtitle: '유튜브 역사 인물 영상 18편 공개',
    period: '2025—2026',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 환각 통제',
    ownershipBadge: '단독 운영',
    isCollaborative: false,
    headlineMetric: '7+1건 · 123개',
    headlineMetricLabel: '교차 검수 적발 · 음성 전수 검사',
    oneLineInsight: '작성 AI와 검수 AI를 분리하고 Whisper 123개 전수 검사·공개 자료 우선 원칙으로 역사 환각을 통제했습니다.',
    marketerAngle:
      '역사 인물 서사에서 시청자 신뢰를 무너뜨리는 사실 오류와 저작권 리스크를 원천 차단하고, 실제 동전·원문 기록·선별 스케치·타임라인을 구분한 시각 신뢰 구조를 설계했습니다.',
    axAngle:
      '작성 AI와 검수 AI를 완전히 분리해 뉴턴 편 1차 필수 수정 7건 + 재검수 1건을 적발했고, Whisper 음성 123개 전수 검사로 연기 지시문 낭독 2건을 제거했으며 AI 스케치 15장 중 5장만 선별했습니다.',
    layoutHint: 'landscape-half',
    visualKind: 'landscape-cover',
    images: [
      {
        src: './images/restoration-frames.jpg',
        width: 1280,
        height: 737,
        alt: '이름 없는 복원실 뉴턴 편 실제 동전 사진, 원문 기록 인용, AI 스케치, 타임라인 정리 화면 4종',
        caption: '뉴턴 편 4종 화면 레이어: 공개 동전 사진, 원문 인용, 선별 AI 스케치(15장 중 5장), 날짜 타임라인.',
      },
    ],
    previewImage: './images/restoration-frames.jpg',
    metrics: [
      { value: '7건 + 1건', label: '뉴턴 편 분리 AI 교차 검수 적발' },
      { value: '123개 전수', label: 'Whisper 음성 검사 (연기 지시문 2건 제거)' },
      { value: '18편', label: '유튜브 누적 공개 (출처 조건 문서화)' },
    ],
    roleSplit: {
      mineLabel: '단독 수행 범위',
      mine: '원자료 조사, 작성·검수 AI 분리 파이프라인 설계, Whisper 음성 전수 검증, 공개 사진·문서 우선 선별 및 라이선스 점검, 영상 조립 및 18편 공개 운영',
      partnerLabel: '운영 형태',
      partner: '1인 단독 기획·AI 파이프라인 운영·사실 검수',
    },
    stages: {
      background:
        '역사 인물 콘텐츠는 AI가 시기 오류나 근거 없는 직무 설명을 그럴듯하게 지어내는 환각과 인물 사진의 저작권·사용 조건 위반 위험이 가장 치명적입니다.',
      reframe:
        '초안을 쓴 AI에게 스스로 검토하게 두지 않고, 작성 AI와 검수 AI를 완전히 분리해 원문 기록과 문단별로 대조하는 아키텍처를 세웠습니다. 시각 자료도 공개 사진·문서를 최우선으로 쓰고 꼭 필요한 장면에만 AI 스케치를 넣는 하이브리드 기준을 적용했습니다.',
      workflow:
        '원자료 기반 대본 작성 → 분리 검수 AI의 문단별 원문 대조 → Whisper 음성 후보 전수 검사 → 공개 자료 우선·AI 스케치 선별(15장 중 5장) → 사진별 출처·사용 조건 확인(코넌 도일 편 조건 부적합 인물 사진 제외) 순으로 제작했습니다.',
      results:
        '뉴턴 편 1차 교차 검수에서 필수 수정 7건, 수정본 재검수에서 1건을 추가로 잡아냈습니다. 음성 후보 123개 전수 검사로 연기 지시문까지 그대로 읽은 2건을 제거했고, 총 18편을 공개했습니다.',
      retrospect:
        '사실 검증과 제작 안정성은 단단히 갖췄으나 채널 조회수 성장이 아직 숙제입니다. 다음 단계에서는 썸네일·제목 패키징과 초반 서사 훅 실험에 집중해야 합니다.',
    },
    links: [
      {
        label: '유튜브 @이름없는복원실',
        href: 'https://www.youtube.com/@%EC%9D%B4%EB%A6%84%EC%97%86%EB%8A%94%EB%B3%B5%EC%9B%90%EC%8B%A4',
      },
    ],
  },
  {
    id: 'anime-biography',
    num: '07',
    title: '애니 인물록',
    englishTitle: 'ANIME BIOGRAPHY PIPELINE',
    subtitle: '유튜브 인물 서사 영상 17편 공개',
    period: '2025—2026',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 공정 게이트',
    ownershipBadge: '단독 운영',
    isCollaborative: false,
    headlineMetric: '19컷 → 43컷',
    headlineMetricLabel: '재작업 후 컷 표 앞단 게이트 신설',
    oneLineInsight: '첫 편 43컷 전면 재작업 이후 그림 생성 전 컷 표 검수를 신설하고, FLUX 흑백에서 기준 얼굴 컬러 재구성으로 고도화했습니다.',
    marketerAngle:
      '원작 영상을 사용하지 않는 자체 비주얼 포맷을 정립하고, 인물 이름 선공개 형식 2편을 실전 테스트한 뒤 반응 데이터를 근거로 말미 공개 구조로 복귀했습니다.',
    axAngle:
      '그림 생성 전 대사·시간·구도를 점검하는 컷 표 게이트를 앞단에 신설하고, 10월 로컬 FLUX 흑백 실루엣→11월 기준 얼굴 컬러 재구성 전환, 주인공 없는 컷 얼굴 혼입 예외 규칙 문서화, 윈도우 PC 작업 분리까지 파이프라인을 고도화했습니다.',
    layoutHint: 'landscape-half',
    visualKind: 'landscape-cover',
    images: [
      {
        src: './images/anime-before-after.jpg',
        width: 1280,
        height: 704,
        alt: '애니 인물록 10월 로컬 FLUX 흑백 실루엣 3컷과 11월 기준 그림 컬러 재구성 3컷 비교',
        caption: '상단: 10월 로컬 FLUX 흑백 실루엣 / 하단: 11월 기준 얼굴 기반 컬러 재구성 (원작 영상 미사용).',
      },
    ],
    previewImage: './images/anime-before-after.jpg',
    metrics: [
      { value: '19컷 → 43컷', label: '재작업 후 컷 표 앞단 검수 공정 신설' },
      { value: '흑백 → 컬러', label: 'FLUX 실루엣 → 기준 얼굴 컬러 전환' },
      { value: '17편', label: '원작 미사용 파이프라인 누적 공개' },
    ],
    roleSplit: {
      mineLabel: '단독 수행 범위',
      mine: '인물 서사 기획, 컷 표 앞단 검수 게이트 설계, 기준 얼굴 기반 컬러 재구성 및 예외 컷 규칙 문서화, 윈도우 PC 분산 작업 구성, 이름 선공개 포맷 실험 및 17편 공개',
      partnerLabel: '운영 형태',
      partner: '1인 단독 기획·AI 파이프라인 운영',
    },
    stages: {
      background:
        '원작 영상 클립을 쓰지 않고 AI 재구성 그림만으로 인물 서사 영상을 만들 때, 첫 편이 19컷뿐이라 화면 전환이 느슨해 완성 후 43컷으로 전면 재작업하는 비효율이 발생했습니다.',
      reframe:
        '후반 수정을 줄이려면 그림을 뽑기 전에 호흡을 확정해야 한다고 판단해, 대사·시간·구도를 먼저 검토하는 컷 표 게이트를 앞단에 신설했습니다. 11월 새 이미지 생성 기술을 검증한 뒤에는 로컬 FLUX 흑백 실루엣에서 기준 얼굴 기반 컬러 재구성으로 전환했습니다.',
      workflow:
        '컷 표(대사·시간·구도) 선검수 → 기준 얼굴 1장 확정 → 주인공 없는 컷에 얼굴이 끼어드는 혼입 오류 적발 및 예외 컷 분리 규칙 문서화 → 맥 메모리 한계를 넘기기 위한 윈도우 PC 작업 분리로 파이프라인을 안정화했습니다. 이름 선공개 2편을 테스트한 뒤 반응 데이터를 보고 말미 공개 형식으로 복귀했습니다.',
      results:
        '원작 영상을 사용하지 않는 컬러 재구성 제작 공정을 정립하고, 유튜브에 총 17편을 공개했습니다.',
      retrospect:
        '제작 공정의 일관성과 재작업 방지는 확보했으나 조회수 성장이 다음 과제입니다. 서사 훅과 썸네일·제목 패키징을 집중 보강할 계획입니다.',
    },
    links: [
      {
        label: '유튜브 @애니인물록',
        href: 'https://www.youtube.com/@%EC%95%A0%EB%8B%88%EC%9D%B8%EB%AC%BC%EB%A1%9D',
      },
    ],
  },
  {
    id: 'moajo',
    num: '08',
    title: '모아조',
    englishTitle: 'MOAJO · LOCAL-FIRST CAPTURE INBOX',
    subtitle: '링크·사진·메모·파일을 한곳에 모아 PC 작업으로 잇는 크로스플랫폼 수집함',
    period: '2026',
    categories: ['product'],
    categoryCode: '프로덕트 기획 / 크로스플랫폼',
    ownershipBadge: '프로덕트 기획·검증',
    isCollaborative: true,
    headlineMetric: '6형식 · 5플랫폼',
    headlineMetricLabel: '로컬 우선 수집함 · 출시 준비 중',
    oneLineInsight:
      '메신저·탭·갤러리에 흩어지는 자료를 로그인 없이 즉시 담고, PC 작업실과 공유 링크(moajo.link)까지 한 흐름으로 잇기 위해 기획한 작업 수집함입니다.',
    marketerAngle:
      '“링크·사진·메모, 한곳에 모아조.”라는 핵심 약속을 중심으로 흩어진 자료 수집의 불편을 직관적으로 정리하고, 공유 링크(moajo.link) 수신자가 로그인 없이 열람한 뒤 내 수집함으로 자연스럽게 이어지는 구조를 설계했습니다.',
    axAngle:
      '수집한 링크·메모·캡처 묶음에 한 줄 맥락과 AI 할 일을 붙여두고, 같은 Wi-Fi와 클라우드 흐름을 거쳐 PC 작업 폴더와 AI 도구 활용으로 곧바로 꺼내 쓸 수 있는 로컬 우선 구조를 검증했습니다.',
    layoutHint: 'qa-poster',
    visualKind: 'moajo-poster',
    images: [],
    metrics: [
      { value: '6가지 형식', label: '링크·텍스트·사진·영상·음성·파일 즉시 수집' },
      { value: '5개 플랫폼', label: '웹 · macOS · Windows · iOS · Android' },
      { value: '로컬 시작 · 웹 공유', label: '무로그인 수집 + moajo.link 비로그인 열람' },
    ],
    roleSplit: {
      mineLabel: '기획 방향',
      mine: '밖에서 휴대폰으로 모은 링크·사진·메모·파일이 흩어지지 않고, PC 작업실과 웹까지 맥락 그대로 이어지는 로컬 우선 작업 수집함',
      partnerLabel: '대상 플랫폼 · 현황',
      partner: '웹 · macOS · Windows · iOS · Android 크로스플랫폼 설계 및 출시 준비 중 (moajo.app)',
    },
    stages: {
      background:
        '이동 중 휴대폰에서 마주치는 레퍼런스 링크, 현장 사진, 짧은 음성, 파일이 메신저·브라우저 탭·사진 앱·메모 앱 여기저기에 흩어져 정작 PC에서 실제 작업을 시작할 때 원본과 맥락을 다시 찾기 어려웠습니다.',
      reframe:
        '단순 북마크 보관이 아니라 “폰에서 먼저 담고, PC에서 찾아 바로 쓰는 작업 수집함”으로 방향을 잡았습니다. 복잡한 폴더 설정이나 강제 입력 대신 6가지 형식을 공유 시트와 수집 패드로 즉시 담고, 설치 앱은 로그인 없이 로컬 수집을 바로 시작하도록 진입 장벽을 낮췄습니다.',
      workflow:
        '링크·텍스트·사진·영상·원음·파일 6형식을 한 수집함에 모으고 필요할 때만 카테고리·한 줄 메모·AI 할 일을 붙이는 구조로 설계했습니다. 같은 Wi-Fi에서 휴대폰과 PC(macOS·Windows) 간 원본이 이어지고, 필요한 항목만 골라 별도 공유 도메인(moajo.link)으로 보내면 받는 사람은 로그인 없이 열람할 수 있게 분리했습니다.',
      results:
        '파란빛을 덜어낸 무채색 다크 인터페이스 기준으로 웹·macOS·Windows·iOS·Android 5개 플랫폼의 수집·정리·공유 경험을 일관되게 검증하며 공식 안내 페이지(moajo.app) 운영과 스토어 출시 준비를 진행하고 있습니다.',
      retrospect:
        '기능을 많이 얹는 것보다 첫 실행에서 설명 없이 바로 담고 PC에서 원본을 다시 여는 한 번의 경험이 제품 신뢰를 결정한다는 기준을 확인했습니다. 미출시 제품 보호 원칙에 따라 앱 화면 캡처 대신 기획 방향과 해결 구조 중심으로 기록합니다.',
    },
    links: [
      { label: '모아조 안내 (출시 전)', href: 'https://moajo.app' },
    ],
  },
];

export const WORK_FILTERS: { id: WorkCategory; label: string; count: number }[] = [
  { id: 'all', label: '전체', count: STUDIO_PROJECTS.length },
  {
    id: 'ax',
    label: 'AX·자동화',
    count: STUDIO_PROJECTS.filter((p) => p.categories.includes('ax')).length,
  },
  {
    id: 'marketing',
    label: '마케팅·콘텐츠',
    count: STUDIO_PROJECTS.filter((p) => p.categories.includes('marketing')).length,
  },
  {
    id: 'product',
    label: '서비스·기획·QA',
    count: STUDIO_PROJECTS.filter((p) => p.categories.includes('product')).length,
  },
];

export const AI_LOOP_STEPS: LoopStep[] = [
  {
    num: '01',
    title: '역할 분리',
    code: 'SEPARATION OF DUTY',
    rule: 'AI가 할 일, 도구로 검사할 일, 사람이 정할 일을 먼저 나눕니다.',
    evidenceTitle: '미우 메모 적용',
    evidenceBody:
      '가게 조사와 채널 초안은 AI, 사진 분류·얼굴 가리기·검색어 점검은 코드(blog_check.py), 맛·점수·최종 발행은 본인이 직접 판단합니다.',
  },
  {
    num: '02',
    title: '기준 문서화',
    code: 'SOP SPECIFICATION',
    rule: '작업 순서·말투·금지 규칙을 지침(SOP)으로 고정해 세션이 바뀌어도 같은 품질을 재현합니다.',
    evidenceTitle: '4개 채널 전용 지침',
    evidenceBody:
      '썰정집·미우 메모·이름 없는 복원실·애니 인물록 모두 전용 작업 지침을 운영해 매 편 동일한 기준으로 생산합니다.',
  },
  {
    num: '03',
    title: '교차 검수',
    code: 'SEPARATE CRITIC AI',
    rule: '초안을 쓴 AI가 아닌 별도 AI가 원문 기록과 결과물을 문단별로 대조합니다.',
    evidenceTitle: '복원실 뉴턴 편 · 미우 메모 무색',
    evidenceBody:
      '뉴턴 편에서 1차 필수 수정 7건 + 재검수 1건을 적발했고, 성수 무색에서는 1차 코드 통과 뒤 사실·사진 오류 3건을 추가로 잡아냈습니다.',
  },
  {
    num: '04',
    title: '자동 필터링',
    code: 'ASR & RULE GATE',
    rule: '생성한 AI 음성을 Whisper로 다시 받아써 대본과 대조해 오독·누락·지시문 낭독을 제거합니다.',
    evidenceTitle: '뉴턴 편 123개 · 썰정집 3후보',
    evidenceBody:
      '뉴턴 편 음성 123개 전수 검사로 연기 지시문 낭독 2건을 제거하고, 썰정집은 3후보 자동 선별과 무음 환각 필터링을 적용했습니다.',
  },
  {
    num: '05',
    title: '기준 수정',
    code: 'UPSTREAM FEEDBACK',
    rule: '완성본에서 나온 오류를 다음 편 앞단 공정과 지침에 즉시 반영해 같은 재작업을 막습니다.',
    evidenceTitle: '애니 인물록 컷 표 게이트',
    evidenceBody:
      '첫 편 19컷→43컷 재작업 이후 그림 생성 전 컷 표 검수 단계를 신설하고, 주인공 없는 컷 얼굴 혼입 예외 규칙을 지침에 고정했습니다.',
  },
];

export const DECISION_FILTERS: { id: DecisionStatus; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'adopt', label: '도입' },
  { id: 'pivot', label: '전환' },
  { id: 'fix', label: '수정' },
  { id: 'drop', label: '탈락' },
];

export const TECH_DECISIONS: TechDecision[] = [
  {
    period: '2026.09',
    experiment: '무료 한국어 음성 AI 2종 비교',
    finding: '같은 문장을 받아쓰기로 대조하니 한쪽은 대부분 다른 말로 오인식됨',
    status: 'drop',
    statusLabel: '탈락',
    outcome: '무료 TTS 탈락, 제작 음성은 Gemini·Fish Audio 채택',
  },
  {
    period: '2026.10',
    experiment: '로컬 이미지 AI (FLUX)',
    finding: '생성 비용 없이 다량 시안을 뽑아 선별 가능',
    status: 'adopt',
    statusLabel: '도입',
    outcome: '애니 인물록 초기 흑백 실루엣·복원실 스케치 적용',
  },
  {
    period: '2026.11.10',
    experiment: '기준 인물 이미지 생성 (Codex)',
    finding: '장면이 바뀌어도 한 편 안에서 동일 인물을 유지 가능',
    status: 'pivot',
    statusLabel: '전환',
    outcome: '썰정집 고정 캐릭터 도입, 애니 인물록 컬러 재구성 전환',
  },
  {
    period: '2026.11.13—26',
    experiment: '무거운 AI 봇 팀 다수 운영 vs 작업 지침(SOP)',
    finding: '인물록은 맥 메모리 한계, 미우 메모는 봇 없이 지침만으로 충분함 확인',
    status: 'pivot',
    statusLabel: '전환',
    outcome: '미우 메모 AI 봇 팀 과감히 종료 후 SOP 단순화 · 인물록은 윈도우 PC 분리',
  },
  {
    period: '2026.11.18',
    experiment: 'Whisper 받아쓰기 무음 구간 검증',
    finding: '소리가 없는 무음 구간에서 없는 말을 지어내는 환각 현상 확인',
    status: 'fix',
    statusLabel: '수정',
    outcome: '말소리가 있는 구간만 골라 재검사하도록 검증 스크립트 수정',
  },
  {
    period: '2026.11.19',
    experiment: '흐린 실사풍 + 2~3초 장면 전환 (v16)',
    finding: '감동 사연 전환과 결합 시 계속 시청 비율·평균 시청 시간 급상승',
    status: 'adopt',
    statusLabel: '도입',
    outcome: '썰정집 표준 제작 포맷 채택 (39.3% → 58.2%)',
  },
  {
    period: '2026.12.13',
    experiment: '기준 그림 얼굴 일관성 검증',
    finding: '얼굴을 가리지 않고도 한 편 안에서 일관된 표정 전달 확인',
    status: 'adopt',
    statusLabel: '도입',
    outcome: '감동 사연 인물 얼굴 표정 연출 재도입',
  },
];

export const TOOL_CHECK_ROWS: ToolCheckRow[] = [
  {
    stage: '조사·대본',
    tools: 'Claude, ChatGPT (Codex)',
    humanCheck: '원문에 실제로 있는 사실인지, 출처가 분명한지, 과장·왜곡 표현이 없는지',
  },
  {
    stage: '이미지',
    tools: 'Codex 이미지 생성, FLUX',
    humanCheck: '동일 인물 유지 여부, 주인공 없는 컷 혼입 여부, 손·글자 어색함, 저작권 사용 조건',
  },
  {
    stage: '음성',
    tools: 'Gemini, Fish Audio',
    humanCheck: '누락·반복 발화 여부, 연기 지시문 낭독 여부, 초당 발화 속도(6.4자 기준)',
  },
  {
    stage: '자막·정확도',
    tools: 'Whisper',
    humanCheck: '대본과 실제 음성 일치 여부, 무음 구간 환각 제거, 감정별 자막 가독성',
  },
  {
    stage: '영상 조립',
    tools: 'Remotion, FFmpeg',
    humanCheck: '장면 전환 호흡(2~3초), 자막 잘림, 화면 비율과 음량 균형',
  },
  {
    stage: '직접 편집·웹',
    tools: '프리미어 프로, 캡컷, AI 코딩 도구',
    humanCheck: '최종 톤앤매너, SEO/AEO/GEO 구조, 모바일 가독성, 실기기 작동 여부',
  },
];

export const RETROSPECT_POINTS = [
  {
    num: '01',
    text: '애니 인물록과 이름 없는 복원실은 제작·검수 파이프라인은 갖췄지만, 채널 조회수 성장이 아직 숙제로 남아 있습니다.',
  },
  {
    num: '02',
    text: '미우 메모는 자동화 이전의 수작업 기준 시간을 측정해 두지 않아 단축률(%)을 숫자로 제시하지 못했습니다.',
  },
] as const;

export const CAREER_ENTRIES: CareerEntry[] = [
  {
    period: '2024.05 — 현재',
    title: '콘텐츠 마케팅 & AI 업무 자동화 운영',
    detail: '유튜브 3개 채널(170편+)·미우 메모(32개 매장) 단독 운영, 트래블소셜 공동 개발·출시 및 씨드릿·모아조 협업',
  },
  {
    period: '2023.10 — 2024.05',
    title: '에이에스티홀딩스 DT공공2팀 사원',
    detail: '디지털트윈·공간정보 IT 기업, 조직의 문서 흐름과 행정·사무 프로세스 수행',
  },
  {
    period: '2021.03 — 2023.06',
    title: '대한민국 육군 공병 중위 전역 (ROTC)',
    detail: '육군 공병 장교 복무 및 전역 · 군대 용어가 낯선 용사들을 위해 용어집을 직접 만들어 안보·군사학 교육 수행',
  },
  {
    period: '2017.03 — 2021.02',
    title: '경상국립대학교 건축공학 학사',
    detail: '건축기사 취득 · 2019 무영CM 건설산업관리 경진대회 장려상',
  },
];

export const CHANNEL_GROUPS: ChannelGroup[] = [
  {
    name: '트래블소셜',
    links: [
      { label: '웹사이트', href: 'https://travelsocial.app' },
      { label: 'iOS App Store', href: 'https://apps.apple.com/kr/app/id6808584661' },
      { label: '인스타그램', href: 'https://www.instagram.com/travel_social.app' },
      { label: '스레드', href: 'https://www.threads.com/@travel_social.app' },
    ],
  },
  {
    name: '유튜브 채널',
    links: [
      { label: '썰정집', href: 'https://www.youtube.com/@%EC%8D%B0%EC%A0%95%EC%A7%91' },
      { label: '이름 없는 복원실', href: 'https://www.youtube.com/@%EC%9D%B4%EB%A6%84%EC%97%86%EB%8A%94%EB%B3%B5%EC%9B%90%EC%8B%A4' },
      { label: '애니 인물록', href: 'https://www.youtube.com/@%EC%95%A0%EB%8B%88%EC%9D%B8%EB%AC%BC%EB%A1%9D' },
    ],
  },
  {
    name: '미우 메모',
    links: [
      { label: '네이버 블로그', href: 'https://blog.naver.com/miwooo_' },
      { label: '인스타그램', href: 'https://www.instagram.com/mw__memo/' },
      { label: '틱톡', href: 'https://www.tiktok.com/@mw_memo' },
      { label: '스레드', href: 'https://www.threads.com/@mw__memo' },
    ],
  },
  {
    name: '씨드릿 · 고객사',
    links: [
      { label: '씨드릿 (seedlit.co)', href: 'https://seedlit.co' },
      { label: 'AI 검색 진단 (/ai-seo/)', href: 'https://seedlit.co/ai-seo/' },
      { label: '캑터스 커리 클럽', href: 'https://cactuscurryclub.kr' },
    ],
  },
  {
    name: '모아조',
    links: [
      { label: '모아조 안내 (출시 전)', href: 'https://moajo.app' },
    ],
  },
];
