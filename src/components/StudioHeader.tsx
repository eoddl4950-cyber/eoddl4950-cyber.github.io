import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '../data/studioPortfolio';

interface StudioHeaderProps {
  isArchiveView: boolean;
  onNavigate: (href: string) => void;
}

export function StudioHeader({ isArchiveView, onNavigate }: StudioHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        본문으로 바로가기
      </a>
      <header className="studio-header">
        <div className="container studio-header-inner">
          <a
            href="#about"
            className="studio-brand"
            onClick={(e) => handleLinkClick(e, '#about')}
          >
            <span className="studio-brand-name">배민우</span>
            <span className="studio-brand-role">AX · AI 마케터</span>
          </a>

          <nav className="studio-nav" aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => {
              const isCurrent = isArchiveView && item.href === '#archive';
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="studio-nav-link"
                  data-active={isCurrent}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn pressable"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <span>{drawerOpen ? 'CLOSE' : 'MENU'}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="모바일 탐색 메뉴"
          >
            <nav className="mobile-drawer-list">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-drawer-link"
                  data-active={isArchiveView && item.href === '#archive'}
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  <span>{item.label}</span>
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mobile-drawer-meta">
              PORTFOLIO · 2026 · SEOUL — MINWOO BAE (AX · AI MARKETING)
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
