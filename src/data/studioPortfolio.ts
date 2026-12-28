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
    title: '고객의 질문에서 출발하는 마케터',
    body: '기능 나열 대신 읽는 사람이 검색하고 반응하는 언어로 설계하고, 감이 아닌 숫자로 콘텐츠를 고칩니다.',
    context: 'MARKETER',
  },
  {
    num: '02',
    title: '반복 업무를 AI 시스템으로 묶는 설계자',
    body: '조사·제작·검수를 분리된 AI와 자동 점검·작업 지침(SOP)으로 연결해 재현 가능한 파이프라인을 만듭니다.',
    context: 'SYSTEM BUILDER',
  },
  {
    num: '03',
    title: '앱·웹·콘텐츠를 직접 만들어 검증하는 실행력',
    body: '기획에 머물지 않고 AI 코딩 도구로 여행 앱·SEO 웹사이트·영상 시스템까지 직접 만들어 출시합니다.',
    context: 'BUILDER',
  },
];

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    id: 'travel-social-app',
    num: '01',
    title: '트래블소셜 · 여행 동행 앱',
    englishTitle: 'TRAVEL SOCIAL · PRODUCT LAUNCH',
    subtitle: '지도 기반 여행 동행 앱 2인 팀 공동 기획·개발·출시',
    period: '2026.07—2026.12',
    categories: ['product', 'ax'],
    categoryCode: '앱 기획·개발·출시 / QA',
    ownershipBadge: '2인 팀 공동 기획·개발·출시',
    roleLine: '기획·화면 설계·개발(AI 코딩 도구)·실기기 QA·출시 준비',
    headlineMetric: '약 100일 · 양대 스토어',
    oneLineInsight:
      '혼자 떠난 여행자가 현지에서 믿고 만날 동행을 지도에서 바로 찾도록 서비스 구조·신뢰 UX·AI 협업 개발을 설계해, 2인 팀이 약 100일 만에 양대 스토어에 출시했습니다.',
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
      { value: '약 100일', label: '첫 코드→앱스토어 정식 출시' },
      { value: '기획 · 개발 · 출시', label: '지도 탐색·신뢰 UX·전 과정 설계' },
      { value: 'iOS · Android', label: '양대 스토어 정식 공개' },
    ],
    stages: {
      problemAndPlan:
        '해외 혼자 여행자는 오픈채팅·카페를 뒤져야 해 지금 내 근처의 믿을 만한 동행을 찾기 어려웠습니다. 지도 기반 탐색·동행 상세·현지 채팅을 기획하면서 **언제 어디로 가는 어떤 사람인지 서로 알고 만나도록 여행 일정을 먼저 등록해야 동행을 신청할 수 있는 흐름**을 핵심 구조로 세웠고, 낯선 만남의 불안을 줄이기 위해 **전원 본인확인(수단 7개·업체 4곳 비교)**을 채택했으며 동행 후기 화면도 \'비매너·익명\' 대신 다음 동행에 도움이 되는 **\'아쉬웠던 점\' 중심으로 설계**했습니다. 개발 초기 AI 병렬 수정으로 비공개 조건이 사라진 사고를 겪은 뒤에는 **같은 기능 순차 수정·병합 자동 검사 규칙**까지 세웠습니다.',
      execution:
        '2인 팀이 AI 코딩 도구(Claude Code·Codex)로 Flutter·Supabase·Next.js·Google Maps·Firebase 기반 앱과 웹을 구축하고, KG이니시스 심사 통과 후 첫 출시 버전에 본인확인과 중복 지급 방지 로직을 반영했습니다. 웹 메타 픽셀 설치와 App Store 심사 대응(가입~신고·탈퇴 실기기 녹화)까지 직접 완주했습니다.',
      outcomeAndInsight:
        '첫 코드 작성 약 100일 만에 App Store(10월)와 Google Play(11월)에 정식 출시했습니다. 다만 출시 8일 뒤 가입자가 17명에 머물며 **서비스를 잘 만드는 일과 고객이 찾아와 쓰게 만드는 일은 별개의 문제**임을 체감했고, 이후 마케팅·콘텐츠 실험(02 트래블소셜 매거진·스레드)으로 확장하는 출발점이 되었습니다.',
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
    subtitle: '스레드 29편 · 인스타 매거진 v3(14편 발행) · 사전 모집 광고 영상',
    period: '2026.09—2026.12',
    categories: ['marketing', 'ax'],
    categoryCode: '콘텐츠 마케팅 / AX 제작',
    ownershipBadge: '콘텐츠 마케팅 전담',
    roleLine: '스레드 화법·운영 · 인스타 매거진 v2/v3 기획·개편 · 메타 광고 집행·픽셀 측정',
    headlineMetric: '2,858회 · 29+14편',
    oneLineInsight:
      '참고 글 526개·상위 게시물 246개를 분석해 외로움 콘셉트를 접고, 저장·도달 중심의 스레드 화법과 매거진 v3 틀을 새로 설계했습니다.',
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
      { value: '2,858회', label: '전환 후 스레드 최고 도달·치앙마이' },
      { value: '526개 · 246개', label: '스레드·매거진 분석 모수' },
      { value: '29편 · 14편', label: '스레드 게시 · 매거진 v3 발행' },
    ],
    stages: {
      problemAndPlan:
        '출시 직후 스레드 팔로워는 1명이었고 앱 소개를 옮긴 첫 원고는 반응이 없었습니다. 참고 계정 2곳의 글 **526개**를 분석해 앱 이름과 링크를 빼고, 원고가 \'외로움\'을 앞세운다고 판단해 준비한 **10편을 과감히 보류**한 뒤 \'가고 싶은 곳과 하고 싶은 일\' 중심으로 전환했습니다. **인스타그램은 30일 조회가 36,824회였지만 반응이 0.4%에 그치고** v2 4편도 26~51회에 머무르자, **"우리 게시물을 저장하거나 팔로우할 이유가 있나?"를 묻고 인기 게시물 14개를 분석해 저장형·본론 직행 구조로 전면 개편**을 결정했습니다.',
      execution:
        '스레드는 10/19~11/3까지 29편을 직접 게시하며 반응을 기록했고, 매거진은 여백형·밀도형 지면 비교 후 검색 상위 게시물 **246개 주제를 분류**해 출처 기록 기준이 포함된 v3 틀을 세웠습니다(기준 미달 1편은 3회 수정 후에도 미발행). **메타 광고 영상을 직접 제작해 집행하고, 웹사이트에 메타 픽셀을 설치해 카카오 채널 버튼 클릭까지 측정할 수 있게 연결했습니다.**',
      outcomeAndInsight:
        '방향 전환 뒤 스레드 글은 **치앙마이 2,858회 · 발리 1,527회 · 시드니 1,522회**(11/13 기준)에 도달했고 매거진 v3 14편을 발행했습니다. 다만 스레드 조회가 팔로우 전환으로 이어지지 않았고 v3 전후 성과 비교가 남아 있어, 도달 이후 행동을 이끄는 전환 설계가 과제로 남았습니다.',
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
    period: '2026.10—현재',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 마케팅',
    ownershipBadge: '개인 단독 운영',
    roleLine: '소재 선정·대본·AI 음성·그림·편집·검수·예약 단독 수행',
    headlineMetric: '39.3% → 58.2%',
    oneLineInsight:
      '도입부 A/B 테스트가 먹히지 않는 것을 숫자로 확인한 뒤, 이야기 소재와 화면 호흡 전체를 다시 설계해 계속 시청률을 39.3%→58.2%로 높였습니다.',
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
      { value: '39.3% → 58.2%', label: '계속 본 시청자 비율 평균' },
      { value: '13초 → 22초', label: '편당 평균 시청 시간' },
      { value: '135편', label: '누적 공개 · 13.1만 회' },
    ],
    stages: {
      problemAndPlan:
        '가장 중요하게 본 숫자는 넘기지 않고 계속 본 시청자 비율(초기 89편 평균 39.3%)이었습니다. 처음에는 도입부 한 줄이 문제라고 보고 새 도입부 5편(47.8%)과 기존 4편(45.8%)을 비교했으나 차이가 작았고, 길이를 줄여도 다시 40% 아래로 내려갔습니다. 도입부만 고칠 일이 아니라 **이야기 소재와 화면 호흡 전체를 바꿔야 한다**고 판단했습니다.',
      execution:
        '갈등 사연 대신 감동 사연으로 전환하고, 만화풍 그림 6장 반복 대신 실사에 가까운 흐린 화면을 **평균 23장면**(약 2.7초 전환)으로 늘려 말이 바뀔 때 화면이 따라가게 재설계했습니다(16번째 시안 v16까지 다듬어 공개). 참고 채널을 실측한 발화 속도(초당 6.4자)와 Whisper 받아쓰기 선별 기준도 공정에 고정했습니다.',
      outcomeAndInsight:
        '전환 후 38편의 계속 본 비율 평균이 **39.3% → 58.2%**, 평균 시청 시간이 **13초 → 22초**로 올랐습니다(조회 100회 미만 8편 제외, 2026-12-23 기준). 다만 조회수 중간값은 1,026회 → 1,111회 소폭 상승에 그쳤고 여러 요소를 함께 바꿔 개별 효과를 나누지 못해, **끝까지 보게 만드는 일과 더 널리 알리는 일은 따로 풀어야 한다**는 교훈을 얻었습니다.',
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
    subtitle: '직접 다녀온 가게 5채널 원소스 멀티유즈 · 32개 매장',
    period: '운영 중',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 마케팅',
    ownershipBadge: '개인 단독 운영',
    roleLine: '제작 공정 설계·방문·감상 작성·최종 검수 및 발행 단독 수행',
    headlineMetric: '32개 매장 · 5채널',
    oneLineInsight:
      'AI가 맡을 반복 작업과 사람이 끝까지 쥘 감상·발행의 경계를 나눠, 1회 방문 자료로 5개 채널 패키지를 만드는 운영 구조를 설계했습니다.',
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
      { value: '35자료 → 33파일', label: '성수 무색 4채널 동시 제작' },
      { value: '32개 매장', label: '원소스 멀티유즈 납품' },
      { value: '약 13분', label: '감상 입력→초안·1차 검수(블로그 1편)' },
    ],
    stages: {
      problemAndPlan:
        '가게 한 곳을 다녀온 뒤 블로그·캐러셀·릴스·스레드·틱톡을 따로 만들면 반복 공수가 컸지만, 전부 AI에 맡기면 직접 다녀온 신뢰와 고유한 감상이 사라졌습니다. 그래서 **조사·초안·1차 점검은 AI와 도구에 맡기고, 질문에 답하는 감상 작성과 최종 발행은 사람이 직접 쥐는 경계**를 먼저 정했습니다.',
      execution:
        '막연히 감상을 쓰게 하는 대신 AI가 먼저 가게를 조사해 주문 메뉴별 질문을 뽑고, 제 답변에 없는 경험은 쓰지 못하게 규칙을 걸었습니다. 발행 전에는 코드 점검(blog_check.py)으로 제목·핵심어·중복 문장을 거른 뒤, **글을 쓰지 않은 다른 AI가 사실을 한 번 더 대조**하는 이중 검수를 붙였습니다.',
      outcomeAndInsight:
        '성수 \'무색\' 사진·영상 35개로 네 채널 파일 33개를 만들었고, **약 13분(천향원 시청점 감상 입력→블로그 초안·1차 검수, 블로그 1편 기준)**으로 정리했습니다. 총 32개 매장 패키지를 운영하며 블로그 28편·틱톡 19편을 공개해 **틱톡 최고 조회수 7,086회**를 기록했고, 코드 점검 통과 원고에서도 다른 AI 검수로 사실·사진 오류 3건과 말한 적 없는 감상 4곳을 발행 전에 적발했습니다. 다만 자동화 전 수작업 시간을 미리 재 두지 못해 단축률(%)을 숫자로 제시하지 못한 점이 아쉬워, 다음 업무에서는 도입 전 기준 시간부터 기록할 계획입니다.',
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
    subtitle: '동네 가게 AI 검색 최적화 서비스 및 고객 홈페이지 납품',
    period: '2026.12',
    categories: ['ax', 'marketing', 'product'],
    categoryCode: 'SEO·AEO·GEO / 기획·납품',
    ownershipBadge: '2인 팀 공동 운영',
    roleLine: 'SEO·AEO·GEO 홈페이지 기획·제작 · 서비스 진단 화면 개편 · 크몽·광고 소재',
    headlineMetric: 'SEO · AEO · GEO',
    oneLineInsight:
      '이미 있는 말을 반복하던 소식 글 8편을 고객 검색 질문형으로 전면 재작성하고, 메뉴가 바뀌어도 검색 데이터가 어긋나지 않는 SEO·AEO·GEO 구조를 구축했습니다.',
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
      { value: '질문형 글 8편', label: '기존 반복 글 전면 재작성' },
      { value: 'FAQ 15 · 메뉴 24', label: 'SEO·AEO·GEO 12페이지 납품' },
      { value: '진단 UX 개편', label: '단일 입력 실험 후 되돌림 판단' },
    ],
    stages: {
      problemAndPlan:
        '시작 단계에서 **AI 검색을 다루는 경쟁 계정 71개와 게시물 823개를 조사해 고객에게 어떤 문제를 어떤 말로 설명하는지 비교**했습니다. 이 기준을 적용해 이태원 \'캑터스 커리 클럽\' 소식 글 8편을 돌아보니 메뉴와 영업시간의 반복뿐이었고, **가게 이름을 모르는 손님은 이런 글을 검색할 일이 없다**고 판단해 실제 검색창 질문에 답하는 글로 8편을 모두 다시 쓰기로 결정했습니다. 또한 메뉴가 바뀌어도 화면과 검색 데이터가 어긋나지 않는 SEO·AEO·GEO 구조가 필요하다고 봤으며, 씨드릿 무료 진단 화면은 입력칸을 하나로 합쳐 봤다가 잘못 찾은 가게 정보를 고치기 어려워 과감히 되돌렸습니다.',
      execution:
        '캑터스 커리 클럽에 **SEO**(페이지별 메타·사이트맵·RSS), **AEO**(자주 묻는 질문 15개·질문형 소제목과 직답 문단·\'이태원 혼밥 고르기\'/\'키마카레 차이\' 등 질문형 글 8편), **GEO**(가게·메뉴 24개·FAQ 구조화 데이터·llms.txt·AI 검색 허용)를 구축하고, 사장님이 수정하면 검색용 데이터도 함께 갱신되는 관리 화면까지 전달했습니다. 씨드릿 /ai-seo/ 진단 화면도 검색 후 직접 수정하는 쉬운 흐름으로 개편했습니다.',
      outcomeAndInsight:
        '2026년 12월 22일 공개 페이지 12개로 정식 납품(cactuscurryclub.kr)했습니다. 공개 직후라 검색 유입 증가 수치는 아직 확인 전이며, 설치해 둔 GA4로 실제 유입과 클릭을 추적할 예정입니다.',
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
    subtitle: '정보성 보험 유튜브 채널 팀 운영 (구독자 1.17천 명 · 101편)',
    period: '2026',
    categories: ['marketing', 'ax'],
    categoryCode: '마케팅·콘텐츠 / AX·자동화',
    ownershipBadge: '팀 운영',
    roleLine: '주제 조사 · 일부 편 기획·대본 · 영상 편집 · 쇼츠 · 썸네일 · 랜딩페이지 개선 · 메타 광고',
    headlineMetric: '구독자 1.17천 · 101편',
    oneLineInsight:
      '보험 정보 유튜브에서 영상→랜딩페이지→상담까지의 흐름을 설계하고, 경쟁 영상 332개 리서치·주장 691건 약관 대조와 지표 기반 개선으로 클릭과 전환을 끌어올렸습니다.',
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
      { value: '1,170명+ · 101편', label: '채널 구독자 및 누적 공개' },
      { value: '332개 · 691건', label: '경쟁 영상 리서치 · 약관 팩트 대조' },
      { value: '시청→클릭→전환', label: '인트로·썸네일·랜딩페이지 퍼널 개선' },
    ],
    stages: {
      problemAndPlan:
        '조회수가 나와도 다음 단계에서 막히면 상담으로 이어지지 않았습니다. 영상을 본 사람이 랜딩페이지를 거쳐 상담을 신청하기까지의 흐름을 놓고 단계별 이탈 지점을 숫자로 확인했습니다. 주제 단계에서는 연금보험 경쟁 영상 **332개(자막 36개)**와 간병인보험 상위 영상 4개 댓글을 분석해, 상품 장점 나열 대신 **"나는 얼마를 몇 년 넣어야 하는지"**에 답하는 구성으로 방향을 잡았습니다. 또한 실손보험 설명이 물을 때마다 달라지는 문제를 막기 위해 **대본·화면 주장 691건을 약관 원본과 대조**하고(필수 수정 지적 16건 직접 판정), 수정 이력 약 300건을 분석해 제작 기준서와 코드 기반 공정으로 묶었습니다.',
      execution:
        '시청 지속 시간을 보고 초반 이탈 구간을 찾아 타 분야 인트로까지 분석한 뒤, **우리가 하고 싶은 말 대신 시청자가 얻을 내용으로 시작**하도록 바꿨습니다. 클릭률이 낮은 영상은 썸네일 22개 비교 진단(구체적 정보 표기 0.35배 vs 미표기 0.09배)을 바탕으로 문구와 구성을 고쳤고, 설명만 길게 나열되어 있던 **랜딩페이지는 다양한 사례를 분석해 큰 틀을 다시 잡고 내용을 압축**했습니다. 메타 광고 역시 기획·소재 제작·게시·분석·개선까지 직접 운영했습니다.',
      outcomeAndInsight:
        '구독자 1,170명+·누적 101편 규모의 채널로 운영하며 랜딩페이지 구조 개편 후 **상담 전환율을 개선**했고, 800회 이상 쇼츠 비중도 17편 중 2편에서 11편 중 4편으로 늘었습니다. 다만 쇼츠 중앙값은 162회→193회로 차이가 작고, 썸네일 6편 2안 시험 및 메타 광고 세부 수치는 정리 전이라 효과를 과장하지 않고 검증을 이어가고 있습니다.',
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
    period: '2026',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 환각 통제',
    ownershipBadge: '단독 운영',
    roleLine: '기획·AI 제작 및 원문 대조 검수 파이프라인 운영',
    headlineMetric: '분리 검수 · 18편',
    oneLineInsight:
      '역사 콘텐츠는 틀린 사실 하나가 신뢰를 무너뜨린다고 보고, 작성 AI와 검수 AI를 분리하고 공개 사료 우선·AI 스케치 보조 원칙을 세웠습니다.',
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
      { value: '분리 교차 검수', label: '작성 AI ≠ 원문 대조 AI' },
      { value: '15장 중 5장', label: '공개 사료 우선·AI 보조 선별' },
      { value: '18편 공개', label: '역사 인물 본편' },
    ],
    stages: {
      problemAndPlan:
        '역사 인물 콘텐츠는 AI가 그럴듯하게 지어낸 시기·직무 오류 하나만 나가도 채널 신뢰가 무너집니다. AI의 문장을 그대로 믿지 않고 **작성 AI와 검수 AI를 완전히 분리해 기록 원문과 대조**하며, 화면도 AI로 다 채우지 않고 공개 사진·문서를 우선 쓰는 원칙을 세웠습니다.',
      execution:
        '초안 작성 후 별도 AI가 원문을 열어 문단별 사실 대조를 수행하고, Whisper로 음성 후보를 전수 대조하며, 모든 이미지의 출처와 사용 조건을 문서화해 조건이 맞지 않는 사진은 사전에 제외했습니다.',
      outcomeAndInsight:
        '뉴턴 편에서 시기·직무 오류와 음성 오독을 발행 전에 차단하고 공개 사료 중심의 제작 기준을 정착시켜 18편을 공개했습니다. 제작·검수 체계는 갖췄지만 채널 조회수 확대와 초기 클릭 유도는 다음 과제입니다.',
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
    period: '2026',
    categories: ['ax', 'marketing'],
    categoryCode: 'AX / 공정 게이트',
    ownershipBadge: '단독 운영',
    roleLine: '기획·컷 표 공정 설계·AI 이미지 파이프라인 운영',
    headlineMetric: '컷 표 게이트 · 17편',
    oneLineInsight:
      '완성 후 전면 재작업하는 구조로는 지속 운영이 어렵다고 판단해, 그림 생성 앞단에 ‘컷 표’ 게이트를 세우고 기술 변화에 맞춰 컬러 재구성으로 전환했습니다.',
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
      { value: '컷 표 게이트', label: '19→43컷 재작업 후 앞단 신설' },
      { value: '흑백 → 컬러', label: 'FLUX 실루엣→기준 얼굴 재구성' },
      { value: '17편 공개', label: '원작 영상 미사용' },
    ],
    stages: {
      problemAndPlan:
        '첫 편 완성 후 장면 전환이 부족해 19컷을 43컷으로 전부 다시 만들며, **완성 뒤에 고치는 구조로는 채널을 오래 굴릴 수 없다**고 판단했습니다. 또한 원작 영상을 쓰지 않고도 몰입감을 높이려면 새 이미지 생성 기술에 맞춰 흑백 실루엣에서 컬러 재구성으로 전환하되, 일관성 깨짐을 막는 예외 기준이 필요했습니다.',
      execution:
        '그림 생성 전에 대사·시간·구도를 확정하는 **‘컷 표’ 선검수 단계**를 공정 앞단에 세웠고, 기준 얼굴 1장을 고정해 컬러 장면으로 전환하되 주인공이 없는 컷에는 기준 이미지를 제외하는 규칙을 지침에 남겼습니다. 이름을 처음부터 밝히는 형식도 2편 실험해 본 뒤 말미 공개 형식으로 복귀를 결정했습니다.',
      outcomeAndInsight:
        '저작권 부담 없이 컬러 재구성 영상을 만드는 파이프라인을 정립해 17편을 공개했습니다. 제작 일관성과 속도는 확보했으나 조회수와 클릭률 성장이 다음 과제로 남아 있습니다.',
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
    category: 'AI 브라우저',
    tools: ['Aside', 'ego lite'],
  },
  {
    category: 'AI 이미지 · 영상 · 음성',
    tools: ['Midjourney', 'FLUX', 'Kling', 'Higgsfield', 'ElevenLabs', 'Fish Audio'],
  },
  {
    category: '디자인 · 영상 편집',
    tools: ['Figma', 'Photoshop', 'Illustrator', 'Canva', 'Premiere Pro', 'CapCut', 'Vrew', 'Remotion', 'FFmpeg'],
  },
  {
    category: '웹 · 분석 · 기획 · 운영',
    tools: [
      'Astro',
      'Cloudflare',
      'GitHub',
      'GA4',
      'Meta Ads (Pixel)',
      'YouTube Studio',
      'Notion',
      'Obsidian',
      'Excel',
      'AutoCAD',
      'SketchUp',
      'Revit',
    ],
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
