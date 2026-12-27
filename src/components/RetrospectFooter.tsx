import {
  CAREER_ENTRIES,
  CHANNEL_GROUPS,
  RETROSPECT_POINTS,
} from '../data/studioPortfolio';

export function RetrospectFooter() {
  return (
    <div id="info">
      {/* Inverted Pure Black Exhibition Band */}
      <section className="studio-band-dark" aria-labelledby="retrospect-heading">
        <div className="container">
          <div className="retrospect-grid">
            <div className="retrospect-left">
              <span className="retrospect-kicker">03 / RETROSPECT &amp; HONEST GAPS</span>
              <h2 id="retrospect-heading" className="retrospect-heading">
                솔직하게 남은 과제
              </h2>
              <div className="retrospect-list">
                {RETROSPECT_POINTS.map((item) => (
                  <div key={item.num} className="retrospect-item">
                    <span className="retrospect-item-num">{item.num}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="retrospect-right">
              <span className="first30-label">FIRST 30 DAYS · 입사 후 첫 30일 약속</span>
              <blockquote className="first30-statement">
                “입사 후 맡은 일을 먼저 손으로 해 보며 걸리는 시간과 자주 나는 실수부터 기록하겠습니다. 그 기록을
                바탕으로 자동화할 업무를 골라, 줄어든 시간과 오류 수를 숫자로 보고하겠습니다.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Info Footer: Career & Public Channels */}
      <footer className="studio-footer">
        <div className="container">
          <div className="info-grid">
            <div className="info-career">
              <h3 className="info-section-label">CAREER &amp; EDUCATION · 2017—2026</h3>
              <div>
                {CAREER_ENTRIES.map((entry) => (
                  <div key={entry.period} className="career-row">
                    <span className="career-period">{entry.period}</span>
                    <div>
                      <div className="career-title">{entry.title}</div>
                      <div className="career-detail">{entry.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-channels">
              <h3 className="info-section-label">PUBLIC CHANNELS · 직접 확인 가능한 공개 채널</h3>
              <div>
                {CHANNEL_GROUPS.map((group) => (
                  <div key={group.name} className="channel-group-row">
                    <span className="channel-group-name">{group.name}</span>
                    <div className="channel-link-list">
                      {group.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="channel-inline-link"
                        >
                          <span>{link.label}</span>
                          <span className="mono" style={{ fontSize: '11px' }} aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-contact-note">
              이메일 및 연락처는 공개 배포 전 최종 반영 예정
            </span>
            <span className="mono">© 2026 MINWOO BAE · KOREAN STUDIO ARCHIVE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
