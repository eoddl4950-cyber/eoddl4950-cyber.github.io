import { motion, useReducedMotion } from 'framer-motion';
import { ATTITUDE_SCENES, CONTACT_EMAIL, HERO_METRICS } from '../data/studioPortfolio';

const HERO_LINES = [
  '맡은 일을 먼저 손으로 해 보며 병목을 찾고,',
  '마케팅은 숫자로 고치며,',
  '반복되는 일은 AI 시스템으로 묶습니다.',
] as const;

export function OpeningSection() {
  const reduced = useReducedMotion();

  return (
    <section id="about" className="section-opening" aria-labelledby="hero-heading">
      <div className="container">
        {/* Minimal Gallery Catalog Index Bar */}
        <div className="index-meta-bar">
          <span className="index-meta-primary">PORTFOLIO · 2026 · SEOUL</span>
          <span>AX · AI MARKETING · CONTENT SYSTEMS</span>
        </div>

        {/* Gallery-Scale Typographic Statement */}
        <h1 id="hero-heading" className="hero-statement">
          {HERO_LINES.map((line, idx) => (
            <span key={line} className="hero-line-mask">
              <motion.span
                className="hero-line-inner"
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: '0%' }}
                transition={{
                  duration: 0.65,
                  delay: reduced ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Asymmetric 12-Column Self-Introduction */}
        <div className="about-grid">
          <aside className="about-aside">
            <div className="about-aside-sticky">
              <span className="kicker-code">00 / ABOUT</span>
              <div className="about-portrait-frame">
                <img
                  src="./images/profile-minwoo.jpg"
                  width={900}
                  height={1157}
                  alt="배민우 프로필 사진"
                  className="about-portrait-img"
                />
              </div>
              <h2 className="about-name">
                배민우
                <span className="about-name-en">Minwoo Bae</span>
              </h2>
              <p className="about-trajectory">
                <strong className="about-role-primary">AI 마케터 · 업무 시스템 설계자</strong>
                <span className="about-role-sub">앱·웹·콘텐츠 기획 · 제작 · 자동화</span>
              </p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="about-email-link">
                <span>{CONTACT_EMAIL}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </aside>

          <div className="about-main">
            <p className="about-lead-paragraph">
              서비스를 잘 만들어도 필요한 사람에게 닿지 않으면 쓰이지 않는다는 것을 직접 겪으며,{' '}
              <strong>고객의 질문에서 출발해 콘텐츠·검색·제품 경험을 설계하는 마케터</strong>로 일해 왔습니다.
              동시에 반복되는 제작과 검수를 손으로 버티지 않고,{' '}
              <strong>AI·코드·작업 지침(SOP)으로 일하는 시스템 자체를 구축</strong>해 적은 인원으로도 높은 완성도와
              속도를 만듭니다.
            </p>
            <p className="about-sub-paragraph">
              건축공학·공병 장교·공간정보 IT 사무직에서 익힌 구조 설계와 프로세스 감각 위에, 앱·웹·유튜브·멀티채널의
              마케팅과 AI 운영 시스템을 직접 세우고 있습니다.
            </p>

            {/* 3-Column Architectural Identity Hairline Grid */}
            <div className="attitude-grid" aria-label="마케터·시스템 설계자 핵심 정체성">
              {ATTITUDE_SCENES.map((scene) => (
                <article key={scene.num} className="attitude-cell">
                  <div>
                    <div className="attitude-head">
                      <span className="attitude-num">{scene.num}</span>
                      <span className="attitude-context">{scene.context}</span>
                    </div>
                    <h3 className="attitude-title">{scene.title}</h3>
                    <p className="attitude-body">{scene.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* 4-Column Architectural Index Metric Strip */}
        <div className="metric-strip" aria-label="핵심 운영 수치">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="metric-cell">
              <div className="metric-value">{item.value}</div>
              <div className="metric-label">{item.label}</div>
              <div className="metric-detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
