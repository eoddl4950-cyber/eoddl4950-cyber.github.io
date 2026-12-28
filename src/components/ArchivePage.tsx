import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ARCHIVE_FILTERS,
  ARCHIVE_SECTIONS,
  ARCHIVE_WORKS,
  type ArchiveCategory,
  type ArchiveCategoryKey,
  type ArchiveWorkItem,
} from '../data/archiveWorks';
import { CONTACT_EMAIL } from '../data/studioPortfolio';
import { ArchiveViewerModal } from './ArchiveViewerModal';

interface ArchivePageProps {
  onBackToMain: (sectionHash?: string) => void;
}

function getCardBadgeLabel(item: ArchiveWorkItem): string {
  if (item.viewerType === 'video') {
    return `▶ ${item.formatLabel}`;
  }
  if (item.viewerType === 'detail-scroll') {
    return `SCROLL · ${item.formatLabel}`;
  }
  if (item.viewerType === 'slide-deck') {
    return `SLIDES · ${item.formatLabel}`;
  }
  return `ZOOM · ${item.formatLabel}`;
}

function getFrameModifier(item: ArchiveWorkItem): string {
  if (item.aspect === '16:9' || item.aspect === '16:10' || item.aspect === '4:3') {
    return 'archive-card-frame--landscape';
  }
  if (item.aspect === '1:1') {
    return 'archive-card-frame--square';
  }
  return 'archive-card-frame--portrait';
}

export function ArchivePage({ onBackToMain }: ArchivePageProps) {
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>('all');
  const [selectedItem, setSelectedItem] = useState<ArchiveWorkItem | null>(null);
  const reduced = useReducedMotion();

  const itemsByCategory = useMemo(() => {
    const map: Record<ArchiveCategoryKey, ArchiveWorkItem[]> = {
      video: [],
      detail: [],
      social: [],
      thumbnail: [],
    };
    for (const item of ARCHIVE_WORKS) {
      map[item.category].push(item);
    }
    return map;
  }, []);

  const visibleSections = useMemo(() => {
    const sections =
      activeCategory === 'all'
        ? ARCHIVE_SECTIONS
        : ARCHIVE_SECTIONS.filter((sec) => sec.id === activeCategory);
    return sections.map((sec) => ({
      ...sec,
      items: itemsByCategory[sec.id],
    }));
  }, [activeCategory, itemsByCategory]);

  const visibleCount = useMemo(
    () => visibleSections.reduce((acc, sec) => acc + sec.items.length, 0),
    [visibleSections]
  );

  // Modal Prev/Next navigates cleanly within the active item's section/filtered list
  const modalItems = useMemo(() => {
    if (!selectedItem) return [];
    return itemsByCategory[selectedItem.category];
  }, [selectedItem, itemsByCategory]);

  const handleSectionJump = (secId: ArchiveCategoryKey) => {
    const el = document.getElementById(`archive-sec-${secId}`);
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="archive-page">
      <section className="section-archive" aria-labelledby="archive-heading">
        <div className="container">
          {/* Top Index Bar with Return Link */}
          <div className="archive-top-bar">
            <button
              type="button"
              className="archive-back-btn pressable"
              onClick={() => onBackToMain('#works')}
            >
              <span className="mono" aria-hidden="true">
                ←
              </span>
              <span>메인 포트폴리오</span>
            </button>
            <div className="archive-top-meta mono">
              <span>WORKS ARCHIVE / 2024—2026</span>
              <span>·</span>
              <span>TOTAL {ARCHIVE_WORKS.length} ITEMS</span>
            </div>
          </div>

          {/* Archive Heading */}
          <div className="section-head-row archive-head-row">
            <div>
              <span className="kicker-code">WORKS ARCHIVE / CURATED EXHIBITION ROOMS</span>
              <h1 id="archive-heading" className="archive-page-title">
                작업물 아카이브
              </h1>
              <p className="section-subtitle archive-page-subtitle">
                광고·홍보 영상, 상세페이지·랜딩·웹, 숏폼·캐러셀·카드뉴스, 썸네일을 카테고리별
                섹션으로 구분해 정리했습니다. 각 작업을 클릭해 바로 재생하거나 원본 해상도로
                확인할 수 있습니다.
              </p>
            </div>
            <span className="mono archive-showing-count">
              SHOWING {String(visibleCount).padStart(2, '0')} /{' '}
              {String(ARCHIVE_WORKS.length).padStart(2, '0')}
            </span>
          </div>

          {/* Sticky Filter Tabs & Section Quick-Jump Bar */}
          <div className="works-control-bar archive-control-bar">
            <div className="filter-tabs" role="tablist" aria-label="작업물 카테고리 필터">
              {ARCHIVE_FILTERS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-active={isActive}
                    className="filter-tab pressable"
                    onClick={() => setActiveCategory(tab.id)}
                  >
                    <span>{tab.label}</span>
                    <span className="filter-tab-count">({tab.count})</span>
                    {isActive && (
                      <motion.span
                        layoutId="archive-filter-underline"
                        className="filter-tab-underline"
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {activeCategory === 'all' && (
              <nav className="archive-jump-nav" aria-label="섹션 바로가기">
                <span className="archive-jump-label mono">JUMP</span>
                {ARCHIVE_SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    className="archive-jump-btn pressable"
                    onClick={() => handleSectionJump(sec.id)}
                  >
                    <span className="mono">{sec.code}</span>
                    <span>{sec.jumpLabel}</span>
                  </button>
                ))}
              </nav>
            )}
          </div>

          {/* Curated Category Exhibition Sections */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="archive-sections"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {visibleSections.map((sec, sectionIdx) => (
                <section
                  key={sec.id}
                  id={`archive-sec-${sec.id}`}
                  className="archive-section"
                  data-archive-section={sec.id}
                  aria-labelledby={`archive-sec-heading-${sec.id}`}
                >
                  <header className="archive-section-head">
                    <div className="archive-section-head-main">
                      <div className="archive-section-heading-row">
                        <span className="archive-section-code mono">{sec.code} /</span>
                        <h2
                          id={`archive-sec-heading-${sec.id}`}
                          className="archive-section-title"
                        >
                          {sec.sectionTitle}
                        </h2>
                      </div>
                      <p className="archive-section-desc">{sec.description}</p>
                    </div>
                    <span className="archive-section-count mono">
                      {sec.items.length} ITEMS
                    </span>
                  </header>

                  <div className="archive-grid">
                    {sec.items.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        className="archive-card"
                        data-viewer-type={item.viewerType}
                        data-archive-id={item.id}
                        onClick={() => setSelectedItem(item)}
                        aria-label={`${sec.sectionTitle} ${item.brand} ${item.title} 뷰어 열기`}
                      >
                        <div className={`archive-card-frame ${getFrameModifier(item)}`}>
                          <img
                            src={item.cover.src}
                            width={item.cover.width}
                            height={item.cover.height}
                            alt={`${item.brand} — ${item.title}`}
                            loading={sectionIdx === 0 && idx < 6 ? 'eager' : 'lazy'}
                            decoding="async"
                            className={`archive-card-img ${
                              item.category === 'thumbnail' || item.aspect === '16:10'
                                ? 'is-contain'
                                : 'is-cover'
                            }`}
                          />
                          <span className="archive-card-badge mono">
                            {getCardBadgeLabel(item)}
                          </span>
                          {item.viewerType === 'video' && (
                            <span className="archive-play-pill mono" aria-hidden="true">
                              ▶ PLAY
                            </span>
                          )}
                        </div>

                        <div className="archive-card-meta">
                          <div className="archive-card-line-1 mono">
                            <span className="gallery-num">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="gallery-dot">/</span>
                            <span className="archive-brand-name">{item.brand}</span>
                            <span className="gallery-dot">/</span>
                            <span className="archive-status-tag">{item.statusTag}</span>
                          </div>
                          <h3 className="archive-card-title">{item.title}</h3>
                          <p className="archive-card-desc">{item.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Return & Contact Strip */}
          <div className="archive-footer-strip">
            <button
              type="button"
              className="archive-cta-btn pressable"
              onClick={() => onBackToMain('#works')}
            >
              <span>← 메인 포트폴리오로 돌아가기</span>
            </button>
            <div className="archive-footer-contact mono">
              <span>CONTACT</span>
              <a href={`mailto:${CONTACT_EMAIL}`} className="footer-bottom-email">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>

      <ArchiveViewerModal
        item={selectedItem}
        items={modalItems}
        onClose={() => setSelectedItem(null)}
        onNavigate={setSelectedItem}
      />
    </div>
  );
}
