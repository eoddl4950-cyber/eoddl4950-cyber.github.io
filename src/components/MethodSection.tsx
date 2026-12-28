import { AI_LOOP_STEPS, TOOL_CATEGORIES } from '../data/studioPortfolio';

export function MethodSection() {
  return (
    <section id="method" className="section-method" aria-labelledby="method-heading">
      <div className="container">
        <div className="section-head-row">
          <div>
            <span className="kicker-code">02 / AX OPERATING SYSTEM</span>
            <h2 id="method-heading" className="section-title">
              일하는 방식
            </h2>
            <p className="section-subtitle">
              AI에게 맡길 영역과 사람이 끝까지 검증할 기준을 분리해, 어떤 작업이든 재현 가능한 루프로 묶습니다.
            </p>
          </div>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
            01 SEPARATION → 05 UPSTREAM FIX
          </span>
        </div>

        {/* Crisp 5-Step AI Operating Loop (Core Descriptions Only) */}
        <div className="method-block">
          <div className="loop-grid">
            {AI_LOOP_STEPS.map((step) => (
              <article key={step.num} className="loop-cell">
                <div className="loop-num">
                  <span>{step.num}</span>
                  <span className="loop-code">{step.code}</span>
                </div>
                <h3 className="loop-title">{step.title}</h3>
                <p className="loop-rule">{step.rule}</p>
              </article>
            ))}
          </div>

          {/* Categorized Tools & Transparency Strip */}
          <div className="method-summary-strip">
            <div className="method-summary-head">
              <span className="method-summary-label">TOOLS · 사용 도구</span>
              <span className="mono" style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>
                {String(TOOL_CATEGORIES.length).padStart(2, '0')} CATEGORIES
              </span>
            </div>

            {TOOL_CATEGORIES.map((row) => (
              <div key={row.category} className="method-summary-row method-tool-row">
                <span className="method-tool-category">{row.category}</span>
                <p className="method-summary-tools mono">
                  {row.tools.map((tool, idx) => (
                    <span key={tool}>
                      <span className="method-tool-item">{tool}</span>
                      {idx < row.tools.length - 1 && (
                        <span className="method-tool-sep" aria-hidden="true">
                          {' · '}
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            ))}

            <div className="method-summary-row method-transparency-row">
              <span className="method-summary-label">TRANSPARENCY · 운영 원칙</span>
              <p className="method-summary-text">
                제작에 쓰는 코드는 AI 코딩 도구(Codex, Claude Code)로 만들었습니다. 저는 무엇을 만들지, 어떤 기준을
                적용할지, 무엇을 고칠지를 정했습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
