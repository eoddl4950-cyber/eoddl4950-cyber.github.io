import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ARCHIVE_FILTERS,
  ARCHIVE_WORKS,
  type ArchiveCategory,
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

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return ARCHIVE_WORKS;
    return ARCHIVE_WORKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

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
              <span>TOTAL {String(ARCHIVE_WORKS.length).padStart(2, '0')} ITEMS</span>
            </div>
          </div>

          {/* Archive Heading */}
          <div className="section-head-row archive-head-row">
            <div>
              <span className="kicker-code">WORKS ARCHIVE / DIRECT PLAY &amp; INSPECTION</span>
              <h1 id="archive-heading" className="archive-page-title">
                작업물 아카이브
              </h1>
              <p className="section-subtitle archive-page-subtitle">
                광고·브랜드 영상, 상세페이지·웹 콘셉트, 숏폼·캐러셀, 썸네일·브랜딩 작업물을
                클릭해 직접 재생하거나 원본 해상도로 스크롤해 확인할 수 있습니다.
              </p>
            </div>
            <span className="mono archive-showing-count">
              SHOWING {String(filteredItems.length).padStart(2, '0')} /{' '}
              {String(ARCHIVE_WORKS.length).padStart(2, '0')}
            </span>
          </div>

          {/* Studio FNT Sharp Underline Filter Tabs */}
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
          </div>

          {/* Archive Gallery Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="archive-grid"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="archive-card"
                  data-viewer-type={item.viewerType}
                  data-archive-id={item.id}
                  onClick={() => setSelectedItem(item)}
                  aria-label={`${item.brand} ${item.title} 뷰어 열기`}
                >
                  <div className={`archive-card-frame ${getFrameModifier(item)}`}>
                    <img
                      src={item.cover.src}
                      width={item.cover.width}
                      height={item.cover.height}
                      alt={`${item.brand} — ${item.title}`}
                      loading={idx < 9 ? 'eager' : 'lazy'}
                      decoding="async"
                      className={`archive-card-img ${
                        item.category === 'branding' || item.aspect === '16:10'
                          ? 'is-contain'
                          : 'is-cover'
                      }`}
                    />
                    <span className="archive-card-badge mono">{getCardBadgeLabel(item)}</span>
                    {item.viewerType === 'video' && (
                      <span className="archive-play-pill mono" aria-hidden="true">
                        ▶ PLAY
                      </span>
                    )}
                  </div>

                  <div className="archive-card-meta">
                    <div className="archive-card-line-1 mono">
                      <span className="gallery-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="gallery-dot">/</span>
                      <span>{item.brand}</span>
                      <span className="gallery-dot">/</span>
                      <span className="archive-status-tag">{item.statusTag}</span>
                    </div>
                    <h2 className="archive-card-title">{item.title}</h2>
                    <p className="archive-card-desc">{item.description}</p>
                  </div>
                </button>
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
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onNavigate={setSelectedItem}
      />
    </div>
  );
}
