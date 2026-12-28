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
                건축공학
                <span className="about-trajectory-arrow" aria-hidden="true">→</span>
                육군 공병 중위
                <span className="about-trajectory-arrow" aria-hidden="true">→</span>
                공간정보 IT 사무직
                <span className="about-trajectory-arrow" aria-hidden="true">→</span>
                <strong>AX · AI 마케터</strong>
              </p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="about-email-link">
                <span>{CONTACT_EMAIL}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </aside>

          <div className="about-main">
            <p className="about-lead-paragraph">
              건축공학을 전공하고 육군 공병 장교(ROTC, 중위 전역)로 복무한 뒤, 디지털트윈·공간정보 IT 기업(에이에스티홀딩스
              DT공공2팀)에서 사무 업무를 수행하며 조직의 문서 흐름과 프로세스를 익혔습니다. 2024년 5월부터는 콘텐츠
              마케팅과 AI 업무 자동화를 직접 운영하며, 유튜브 3개 채널·멀티채널 맛집 아카이브·SEO/AEO/GEO 웹사이트·모바일
              앱 공동 개발·출시와 QA까지 <strong>문제가 있는 현장에서 직접 부딪혀 구조로 풀어내는 일</strong>을 해 왔습니다.
            </p>

            {/* 3-Column Architectural Attitude Hairline Grid */}
            <div className="attitude-grid" aria-label="일하는 태도 3장면">
              {ATTITUDE_SCENES.map((scene) => (
                <article key={scene.num} className="attitude-cell">
                  <div>
                    <div className="attitude-head">
                      <span className="attitude-num">{scene.num}</span>
                      <span>{scene.context}</span>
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
