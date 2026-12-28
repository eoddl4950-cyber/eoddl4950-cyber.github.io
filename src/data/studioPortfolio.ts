export type WorkCategory = 'all' | 'ax' | 'marketing' | 'product';
export type ViewMode = 'gallery' | 'list';

export const CONTACT_EMAIL = 'eoddl4950@gmail.com';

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

export interface ProjectLogo {
  src: string;
  alt: string;
  fit: 'cover' | 'contain';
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
  roleLine: string;
  headlineMetric: string;
  oneLineInsight: string;
  layoutHint: 'wide-left' | 'portrait-right' | 'wide-full' | 'landscape-half';
  visualKind:
    | 'wide-plate'
    | 'wide-contain'
    | 'wide-panorama'
    | 'portrait-trio'
    | 'portrait-cover'
    | 'landscape-cover';
  logos: ProjectLogo[];
  images: ProjectImage[];
  previewImage?: string;
  metrics: ProjectMetricItem[];
  stages: {
    problemAndPlan: string;
    execution: string;
    outcomeAndInsight: string;
  };
  links: ProjectLink[];
}

export interface LoopStep {
  num: string;
  title: string;
  code: string;
  rule: string;
}

export interface ToolCategoryRow {
  category: string;
  tools: string[];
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
    roleLine: '2인 팀 공동 기획·개발(AI 코딩 도구 활용 포함)·UI/UX 구현·실기기 QA·스토어 출시',
    headlineMetric: 'iOS 출시 · Android 검증',
    oneLineInsight:
      '지도 기반 여행 동행 앱의 기획·개발·UI/UX·실기기 QA·iOS App Store 출시 및 Android 검증까지 전 과정을 공동 수행했습니다.',
    layoutHint: 'wide-left',
    visualKind: 'wide-plate',
    logos: [
      {
        src: './images/logos/travelsocial.png',
        alt: '트래블소셜 공식 앱 아이콘',
        fit: 'cover',
      },
    ],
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
    stages: {
      problemAndPlan:
        '혼자 떠나는 여행자가 현지에서 식사·액티비티·이동을 함께할 동행을 찾으려 해도 기존 커뮤니티는 시간·장소·인원이 흩어져 즉시 만나기 어려웠습니다. 게시판 목록 대신 지도 위 핀으로 장소·시간·예산·인원을 한눈에 보고 상세 카드에서 바로 참여·오픈채팅으로 이어지는 제품 구조로 기획했습니다.',
      execution:
        '2인 팀으로 앱 기획부터 AI 코딩 도구를 활용한 기능·화면 개발, UI/UX 구현, 실기기 QA, iOS App Store 출시 및 Android Play Console 검증, 출시 전 마케팅 전략 수립까지 전 과정을 공동 수행했습니다.',
      outcomeAndInsight:
        '공식 웹사이트(travelsocial.app)와 iOS App Store(id6808584661) 정식 출시를 완주했고 Android 실기기 검증과 초기 유입 기반을 함께 구축했습니다. 직접 구현과 실기기 QA를 병행하며 제품 개발·출시와 마케팅 동선을 하나의 주기로 묶어 설계하는 기준을 다졌습니다.',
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
    subtitle: '인스타 매거진 v3(01~59호) · 사전 모집 광고 영상 · 스레드(29건)',
    period: '2025—2026',
    categories: ['marketing', 'ax'],
    categoryCode: '콘텐츠 마케팅 / AX 제작',
    ownershipBadge: '마케팅·콘텐츠 전담',
    roleLine: '인스타 매거진 v3 기획·제작, 사전 모집 SNS 광고 영상 제작·홍보, 스레드 공식 계정 운영',
    headlineMetric: '01~59호 · 29건',
    oneLineInsight:
      '앱 기능 홍보 대신 여행자가 저장·공유하고 싶은 인스타 매거진 v3, 사전 모집 광고 영상, 스레드 공식 화법으로 초기 유입 구조를 전담 설계했습니다.',
    layoutHint: 'portrait-right',
    visualKind: 'portrait-cover',
    logos: [
      {
        src: './images/logos/travelsocial.png',
        alt: '트래블소셜 공식 브랜드 로고',
        fit: 'cover',
      },
    ],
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
      { value: '사전 모집 영상', label: 'SNS 홍보용 광고 영상 직접 제작·집행' },
      { value: '29건 운영', label: '스레드 공식 계정 시작·화법 정립 (~11/3)' },
    ],
    stages: {
      problemAndPlan:
        '앱 기능 설명만 반복하면 광고처럼 지나치기 쉬워 여행자가 먼저 저장하고 팔로우할 공식 채널과 화법이 필요했습니다. 첫 장 텍스트가 빽빽하던 기존 카드 구성을 버리고, 표지 텍스트를 덜어내며 사진·영상·강한 훅을 전면에 세운 매거진 v3와 친근한 스레드 화법으로 재정의했습니다.',
      execution:
        '여행 시즌과 도시 수요에 맞춰 주제·표지·훅·게시 주기를 직접 결정하며 매거진 v3 초안 01~59호·발행 보관 14편을 축적했습니다(45호 삿포로편 직접 업로드). 동시에 사전 모집 광고 영상을 직접 제작해 SNS에서 홍보하고, 스레드 공식 계정을 시작해 11월 3일까지 29건을 직접 운영했습니다.',
      outcomeAndInsight:
        '인스타그램(@travel_social.app) 매거진 v3, 사전 모집 홍보 영상, 스레드(@travel_social.app)까지 일관된 채널 운영 체계를 구축했습니다. 이후 채널에서는 발행 체계와 동시에 저장·유입 전환 지표 추적 루틴을 처음부터 함께 붙이는 기준으로 보완했습니다.',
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
    roleLine: '1인 단독 기획·A/B 실험·v16 포맷 재설계·자동 음성 선별 파이프라인·채널 운영',
    headlineMetric: '39.3% → 58.2%',
    oneLineInsight: '도입부 A/B 테스트 실패를 인정하고 16번째 시안(v16)에서 소재·호흡·음성 검증을 전면 재설계했습니다.',
    layoutHint: 'wide-left',
    visualKind: 'wide-contain',
    logos: [
      {
        src: './images/logos/ssul.png',
        alt: '썰정집 유튜브 채널 공식 로고',
        fit: 'cover',
      },
    ],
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
    stages: {
      problemAndPlan:
        '그림 6장을 돌려 쓰던 초기 웹툰·일러스트 포맷은 계속 시청 비율이 39%대에 머물렀습니다. EP11~20 도입부 A/B 테스트(47.8% vs 45.8%, EP19 제외)에서 한 줄 수정의 한계를 인정한 뒤, 16번째 시안(v16)까지 실험해 감동 사연 + 흐린 실사풍 + 평균 23장면(약 2.7초 전환) + 감정별 자막 색으로 포맷 전체를 재정의했습니다.',
      execution:
        '참고 채널 측정으로 초당 6.4자 발화 속도를 기준화하고, 대사마다 음성 3후보를 생성해 Whisper로 정확한 것만 자동 선별했습니다. 무음 구간 환각 버그를 잡아 말소리 구간만 재검사하도록 고쳤으며, 별도 대본 검수로 원문에 없는 왜곡 표현("집기 값 300")을 출고 전에 차단했습니다.',
      outcomeAndInsight:
        'YouTube Studio 2026-12-23 기준(전환 전 89편 vs 후 38편, 조회 100회 미만 8편 제외) 계속 시청 비율 39.3% → 58.2%, 평균 시청 시간 13초 → 22초, 누적 135편·131,717회를 기록했습니다. 여러 변수를 함께 바꿔 개별 기여도를 분리하지 못한 아쉬움을 계기로 다음 실험부터는 단일 변수 통제 조건을 먼저 기록합니다.',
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
    roleLine: '1인 단독 방문 촬영·질문 역전 워크플로우·코드/AI 이중 검수·5채널 발행 운영',
    headlineMetric: '32개 매장',
    oneLineInsight: 'AI 선조사→메뉴별 질문으로 순서를 뒤집고, 코드 점검과 분리 AI 검수로 32개 매장 5채널 발행 체계를 만들었습니다.',
    layoutHint: 'portrait-right',
    visualKind: 'portrait-trio',
    logos: [
      {
        src: './images/logos/miwoo.png',
        alt: '미우 메모 공식 프로필 로고',
        fit: 'cover',
      },
    ],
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
    stages: {
      problemAndPlan:
        '직접 다녀온 가게를 5개 채널에 따로 만들면 반복 공수가 크고, AI에 막연히 감상만 넘기면 가게별 디테일이 뭉개졌습니다. AI가 먼저 가게를 조사해 주문 메뉴별 질문을 던지면 본인 감상·점수를 답하는 역전 구조로 바꾸고, 무거운 AI 봇 팀을 과감히 종료해 작업 지침(SOP) 기반으로 단순화했습니다.',
      execution:
        '방문 원자료 정리 → AI 선조사·메뉴별 질문 → 본인 맛·점수 입력 → 최대 5채널 패키지 생성 → 1차 코드 자동 점검(blog_check.py: 검색 핵심어·제목 길이·중복 문장·근거 없는 가격·얼굴 가리기) → 2차 분리 AI 사실·사진 교차 검수 → 네이버 임시저장 후 최종 발행 순으로 운영합니다.',
      outcomeAndInsight:
        '발리·국내 32개 매장 패키지를 제작·납품했고, 성수 무색은 35개 원자료로 33파일을 뽑아 2차 AI 검수에서 오류 3건을 적발했으며 천향원 시청점은 접수~임시저장까지 약 45분이 걸렸습니다. 자동화 전 수작업 시간을 먼저 재 두지 못한 아쉬움을 교훈 삼아 새 업무에서는 착수 전 소요 시간과 오류 수부터 기록합니다.',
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
    roleLine: 'SEO·AEO·GEO 최적화 홈페이지 구성, 캑터스 커리 클럽 납품, /ai-seo/ 진단·대시보드 개편',
    headlineMetric: 'SEO · AEO · GEO',
    oneLineInsight: 'SEO·AEO·GEO 이해를 바탕으로 AI 검색이 잘 읽고 추천하는 최적화 홈페이지를 구성하고, 고객 납품과 진단 화면을 개편했습니다.',
    layoutHint: 'wide-full',
    visualKind: 'wide-panorama',
    logos: [
      {
        src: './images/logos/seedlit.svg',
        alt: '씨드릿 공식 심볼 로고',
        fit: 'contain',
      },
      {
        src: './images/logos/cactus.png',
        alt: '캑터스 커리 클럽 공식 로고',
        fit: 'contain',
      },
    ],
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
    stages: {
      problemAndPlan:
        '동네 가게는 포털 검색뿐 아니라 ChatGPT·Gemini 같은 AI 답변엔진과 생성형 검색에서 잘 읽히고 추천될 웹 구조가 부족했고, 사장님이 현재 상태를 이해할 수 있는 진단 화면도 복잡했습니다. SEO·AEO·GEO 관점으로 가게 정체성·메뉴·맥락을 구조화한 홈페이지와 사장님 언어로 번역된 진단·대시보드로 방향을 잡았습니다.',
      execution:
        '백엔드·결제·측정/글쓰기 엔진은 개발 파트너가 맡고, 본인은 SEO·AEO·GEO 최적화 홈페이지 구성과 캑터스 커리 클럽("카레를 핑계로 모이는 동네 클럽") 기획·제작·관리 화면·도메인 연결을 수행했습니다. 동시에 /ai-seo/ 진단 입력 화면과 고객 대시보드를 사장님 눈높이로 개편했습니다.',
      outcomeAndInsight:
        '씨드릿 공식 서비스(seedlit.co)와 진단 화면(/ai-seo/)을 운영 중이며, 캑터스 커리 클럽(cactuscurryclub.kr) 홈페이지를 2026년 12월 22일 납품 완료했습니다. 자동 제작 시제품도 실험했으나 납품 완성도와 브랜드 개성이 우선이라고 판단해 무리하게 자동화하지 않는 기준을 세웠습니다.',
    },
    links: [
      { label: '씨드릿 seedlit.co', href: 'https://seedlit.co' },
      { label: 'AI 검색 진단 /ai-seo/', href: 'https://seedlit.co/ai-seo/' },
      { label: '캑터스 커리 클럽', href: 'https://cactuscurryclub.kr' },
    ],
  },
  {
    id: 'boheomroad',
    num: '06',
    title: '보험로드',
    englishTitle: 'BOHEOMROAD · YOUTUBE CHANNEL',
    subtitle: '정보성 보험 유튜브 채널 기획·제작·운영 (101편 공개)',
    period: '2024—2026',
    categories: ['marketing', 'ax'],
    categoryCode: '마케팅·콘텐츠 / AX·자동화',
    ownershipBadge: '대본·편집·썸네일·업로드 운영',
    roleLine: '대본·화면 구성·썸네일 A/B 테스트·표현 검수·예약 업로드',
    headlineMetric: '구독자 1.17천 · 1.8만 회',
    oneLineInsight:
      '규정이 엄격한 보험 정보 채널에서 대본·편집·썸네일 A/B 테스트·예약 업로드까지 전 과정을 맡아 구독자 1,170명+과 대표 영상 조회수 1.8만 회를 기록했습니다.',
    layoutHint: 'wide-full',
    visualKind: 'wide-panorama',
    logos: [
      {
        src: './images/logos/boheomroad.png',
        alt: '보험로드 유튜브 채널 공식 로고',
        fit: 'cover',
      },
    ],
    images: [
      {
        src: './images/boheomroad-showcase.jpg',
        width: 1564,
        height: 428,
        alt: '보험로드 유튜브 대표 썸네일 3종: 종합보험 설계안 공개, 입점 설계사 모집 안내, 산후조리원 보험 가이드',
        caption: '보험로드 유튜브 대표 썸네일 3종(종합보험 설계안·입점 설계사 모집·산후조리원 보험) — 핵심 수치와 조건을 전면에 세운 클릭 패키징.',
      },
    ],
    previewImage: './images/boheomroad-showcase.jpg',
    metrics: [
      { value: '1,170명+', label: '유튜브 채널 구독자 (2026-12-28 확인)' },
      { value: '1.8만 회', label: '대표 종합보험 가이드 영상 조회수 (누적 2.8만 회+)' },
      { value: '101편', label: '정보성 롱폼·쇼츠 누적 공개' },
    ],
    stages: {
      problemAndPlan:
        '보험 정보는 용어가 어렵고 과장·단정 표현에 대한 규정이 까다로워, 시청자가 끝까지 이해하면서도 신뢰할 수 있는 구조와 클릭을 부르는 패키징이 동시에 필요했습니다.',
      execution:
        '대본 구성부터 프리미어 프로 편집, 썸네일 2안 A·B 테스트, 예약 업로드까지 직접 운영했습니다. 실손보험 원고 검수 과정에서 “대부분 선택형 Ⅱ에 가입했다”처럼 근거가 없는 표현을 발견해 증권·약관 확인 안내로 고치는 등 표현 검증 기준을 적용했습니다.',
      outcomeAndInsight:
        '총 101편을 공개해 구독자 1,170명+과 대표 영상 단일 조회수 1.8만 회(누적 2.8만 회+)를 기록했습니다. 규정이 엄격한 업종일수록 근거 확인과 명확한 안내 문구가 콘텐츠 신뢰도와 지속 성장을 만든다는 기준을 익혔습니다.',
    },
    links: [
      { label: '유튜브 보험로드', href: 'https://www.youtube.com/@%EB%B3%B4%ED%97%98%EB%A1%9C%EB%93%9C' },
      { label: '대표 영상 (1.8만 회)', href: 'https://www.youtube.com/watch?v=RBGKVZInvh8' },
    ],
  },
  {
    id: 'unnamed-restoration',
    num: '07',
    title: '이름 없는 복원실',
    englishTitle: 'UNNAMED RESTORATION ARCHIVE',
    subtitle: '유튜브 역사 인물 영상 18편 공개',
    period: '2025—2026',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 환각 통제',
    ownershipBadge: '단독 운영',
    roleLine: '1인 단독 원자료 조사·작성/검수 AI 분리·Whisper 전수 검증·저작권 선별·18편 운영',
    headlineMetric: '7+1건 · 123개',
    oneLineInsight: '작성 AI와 검수 AI를 분리하고 Whisper 123개 전수 검사·공개 자료 우선 원칙으로 역사 환각을 통제했습니다.',
    layoutHint: 'landscape-half',
    visualKind: 'landscape-cover',
    logos: [
      {
        src: './images/logos/restoration.png',
        alt: '이름 없는 복원실 유튜브 채널 공식 로고',
        fit: 'cover',
      },
    ],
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
    stages: {
      problemAndPlan:
        '역사 인물 영상은 AI가 시기 오류나 근거 없는 직무 설명을 그럴듯하게 지어내는 환각과 사진 저작권 위반 위험이 치명적입니다. 작성 AI와 검수 AI를 완전히 분리해 원문 기록과 문단별로 대조하고, 공개 사진·문서를 우선한 뒤 필요한 장면에만 AI 스케치를 쓰는 하이브리드 원칙을 세웠습니다.',
      execution:
        '원자료 기반 대본 작성 → 분리 검수 AI 문단 대조 → Whisper 음성 후보 전수 검사 → 공개 자료 우선 및 AI 스케치 선별(15장 중 5장) → 사진별 출처·사용 조건 점검(코넌 도일 편 부적합 사진 제외) 순으로 18편을 제작·공개했습니다.',
      outcomeAndInsight:
        '뉴턴 편 1차 검수에서 필수 수정 7건, 재검수에서 1건을 추가로 잡아냈고 음성 후보 123개 전수 검사로 연기 지시문 낭독 2건을 제거했습니다. 사실 검증과 제작 안정성은 확보했으나 조회수 성장이 숙제로 남아 썸네일·제목 패키징 실험이 다음 과제입니다.',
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
    num: '08',
    title: '애니 인물록',
    englishTitle: 'ANIME BIOGRAPHY PIPELINE',
    subtitle: '유튜브 인물 서사 영상 17편 공개',
    period: '2025—2026',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 공정 게이트',
    ownershipBadge: '단독 운영',
    roleLine: '1인 단독 기획·컷 표 앞단 게이트 설계·기준 얼굴 컬러 파이프라인·17편 운영',
    headlineMetric: '19컷 → 43컷',
    oneLineInsight: '첫 편 43컷 전면 재작업 이후 그림 생성 전 컷 표 검수를 신설하고, FLUX 흑백에서 기준 얼굴 컬러 재구성으로 고도화했습니다.',
    layoutHint: 'landscape-half',
    visualKind: 'landscape-cover',
    logos: [
      {
        src: './images/logos/anime.png',
        alt: '애니 인물록 유튜브 채널 공식 로고',
        fit: 'cover',
      },
    ],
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
    stages: {
      problemAndPlan:
        '원작 영상 없이 AI 재구성 그림만으로 인물 서사 영상을 만들 때 첫 편이 19컷뿐이라 완성 후 43컷으로 전면 재작업하는 낭비가 생겼습니다. 그림 생성 전 대사·시간·구도를 먼저 검토하는 컷 표 게이트를 앞단에 신설하고, 11월에는 로컬 FLUX 흑백 실루엣에서 기준 얼굴 기반 컬러 재구성으로 전환했습니다.',
      execution:
        '컷 표 선검수 → 기준 얼굴 1장 확정 → 주인공 없는 컷에 얼굴이 끼어드는 혼입 오류 적발 및 예외 컷 분리 규칙 문서화 → 맥 메모리 한계를 넘기기 위한 윈도우 PC 작업 분리로 공정을 안정화했습니다. 이름 선공개 2편을 실험한 뒤 반응 데이터를 보고 말미 공개 형식으로 복귀했습니다.',
      outcomeAndInsight:
        '원작 영상을 사용하지 않는 컬러 재구성 파이프라인을 정립해 총 17편을 공개했습니다. 공정 일관성과 재작업 방지는 확보했으나 조회수 성장이 다음 과제로 남아 서사 훅과 썸네일·제목 패키징을 집중 보강할 계획입니다.',
    },
    links: [
      {
        label: '유튜브 @애니인물록',
        href: 'https://www.youtube.com/@%EC%95%A0%EB%8B%88%EC%9D%B8%EB%AC%BC%EB%A1%9D',
      },
    ],
  },
];

export const NAV_ITEMS = [
  { href: '#about', label: '소개' },
  { href: '#works', label: `프로젝트 (${STUDIO_PROJECTS.length})` },
  { href: '#archive', label: '작업물' },
  { href: '#method', label: '일하는 방식' },
  { href: '#info', label: '배경·채널' },
] as const;

export const HERO_METRICS: StudioMetric[] = [
  {
    value: '39.3% → 58.2%',
    label: '썰정집 계속 시청 비율',
    detail: '전환 전 89편 vs 후 38편 (YouTube Studio 2026-12-23)',
  },
  {
    value: '270편+',
    label: '유튜브 4개 채널 공개 영상',
    detail: '썰정집 135 · 보험로드 101 · 복원실 18 · 인물록 17',
  },
  {
    value: '32개 매장',
    label: '미우 메모 원소스 멀티유즈',
    detail: '1회 방문 → 최대 5채널 패키지 제작',
  },
  {
    value: `${STUDIO_PROJECTS.length}개 프로젝트`,
    label: '유튜브 4채널 · 미우 메모 · 트래블소셜 · 씨드릿',
    detail: '유튜브 4채널 · 미우 메모 · 트래블소셜 앱/매거진 · 씨드릿 (SEO/AEO/GEO)',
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
    code: 'SEPARATION',
    rule: 'AI가 할 일, 도구로 검사할 일, 사람이 정할 일을 먼저 나눕니다.',
  },
  {
    num: '02',
    title: '기준 문서화',
    code: 'SOP SPEC',
    rule: '작업 순서·말투·금지 규칙을 지침(SOP)으로 고정해 세션이 바뀌어도 같은 품질을 재현합니다.',
  },
  {
    num: '03',
    title: '교차 검수',
    code: 'CRITIC AI',
    rule: '초안을 쓴 AI가 아닌 별도 AI가 원문 기록과 결과물을 문단별로 대조합니다.',
  },
  {
    num: '04',
    title: '자동 필터링',
    code: 'ASR GATE',
    rule: '생성한 AI 음성을 Whisper로 다시 받아써 대본과 대조해 오독·누락·지시문 낭독을 제거합니다.',
  },
  {
    num: '05',
    title: '기준 수정',
    code: 'UPSTREAM',
    rule: '완성본에서 나온 오류를 다음 편 앞단 공정과 지침에 즉시 반영해 같은 재작업을 막습니다.',
  },
];

export const TOOL_CATEGORIES: ToolCategoryRow[] = [
  {
    category: 'AI · 자동화',
    tools: ['Claude (Claude Code)', 'ChatGPT (Codex)', 'Gemini', 'Antigravity', 'Whisper'],
  },
  {
    category: 'AI 이미지 · 영상 · 음성',
    tools: ['Midjourney', 'FLUX', 'Kling', 'Higgsfield', 'ElevenLabs', 'Fish Audio'],
  },
  {
    category: '디자인 · 영상 편집',
    tools: ['Figma', 'Photoshop', 'Canva', 'Premiere Pro', 'CapCut', 'Remotion', 'FFmpeg'],
  },
  {
    category: '기획 · 설계 · 운영',
    tools: ['Notion', 'Obsidian', 'Excel', 'GitHub', 'YouTube Studio', 'AutoCAD', 'SketchUp', 'Revit'],
  },
];

export const CAREER_ENTRIES: CareerEntry[] = [
  {
    period: '2024.05 — 현재',
    title: '콘텐츠 마케팅 & AI 업무 자동화 운영',
    detail: '유튜브 4개 채널(270편+)·미우 메모(32개 매장) 기획·제작·운영, 트래블소셜 공동 개발·출시·마케팅 및 씨드릿 협업',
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
      { label: '보험로드', href: 'https://www.youtube.com/@%EB%B3%B4%ED%97%98%EB%A1%9C%EB%93%9C' },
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
];
