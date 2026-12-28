import { useEffect, useRef, useState } from 'react';
import { CAREER_ENTRIES, CHANNEL_GROUPS, CONTACT_EMAIL } from '../data/studioPortfolio';

export function RetrospectFooter() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="info" className="studio-footer">
      <div className="container">
        <div className="section-head-row" style={{ marginBottom: 'clamp(36px, 5vw, 56px)' }}>
          <div>
            <span className="kicker-code">03 / BACKGROUND · CHANNELS · CONTACT</span>
            <h2 className="section-title">배경 · 채널 · 연락처</h2>
          </div>
          <div className="footer-contact-inline">
            <a href={`mailto:${CONTACT_EMAIL}`} className="footer-email-link mono">
              {CONTACT_EMAIL} ↗
            </a>
            <button
              type="button"
              className="footer-copy-btn pressable"
              data-copied={copied}
              onClick={handleCopyEmail}
              aria-live="polite"
            >
              {copied ? '복사됨 ✓' : '이메일 복사'}
            </button>
          </div>
        </div>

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
          <div className="footer-bottom-contact">
            <span className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-muted)' }}>
              CONTACT
            </span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="footer-bottom-email mono">
              {CONTACT_EMAIL}
            </a>
          </div>
          <span className="mono">© 2026 MINWOO BAE · KOREAN STUDIO ARCHIVE</span>
        </div>
      </div>
    </footer>
  );
}
