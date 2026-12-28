import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  getArchiveSectionMeta,
  type ArchiveMediaFrame,
  type ArchiveWorkItem,
} from '../data/archiveWorks';

interface ArchiveViewerModalProps {
  item: ArchiveWorkItem | null;
  items: ArchiveWorkItem[];
  onClose: () => void;
  onNavigate: (item: ArchiveWorkItem) => void;
}

export function ArchiveViewerModal({
  item,
  items,
  onClose,
  onNavigate,
}: ArchiveViewerModalProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [zoomFrame, setZoomFrame] = useState<ArchiveMediaFrame | null>(null);
  const scrollSheetRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const currentIdx = item ? items.findIndex((x) => x.id === item.id) : -1;
  const prevItem =
    currentIdx >= 0 && items.length > 1
      ? items[(currentIdx - 1 + items.length) % items.length]
      : null;
  const nextItem =
    currentIdx >= 0 && items.length > 1
      ? items[(currentIdx + 1) % items.length]
      : null;

  useEffect(() => {
    setSlideIdx(0);
    setZoomFrame(null);
    if (scrollSheetRef.current) {
      scrollSheetRef.current.scrollTo({ top: 0 });
    }
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomFrame) {
          setZoomFrame(null);
        } else {
          onClose();
        }
        return;
      }
      if (zoomFrame) return;

      if (item.viewerType === 'slide-deck' && item.slides && item.slides.length > 1) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setSlideIdx((prev) => (prev - 1 + item.slides!.length) % item.slides!.length);
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setSlideIdx((prev) => (prev + 1) % item.slides!.length);
          return;
        }
      } else {
        if (e.key === 'ArrowLeft' && prevItem) {
          e.preventDefault();
          onNavigate(prevItem);
        } else if (e.key === 'ArrowRight' && nextItem) {
          e.preventDefault();
          onNavigate(nextItem);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, zoomFrame, prevItem, nextItem, onClose, onNavigate]);

  const activeSlide =
    item?.viewerType === 'slide-deck' && item.slides
      ? item.slides[Math.min(slideIdx, item.slides.length - 1)]
      : null;

  const sectionMeta = item ? getArchiveSectionMeta(item.category) : null;
  const isWideDetail = item?.aspect === '16:10' || item?.aspect === '16:9';

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="archive-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-viewer-title"
        >
          {/* 1. VIDEO PLAYER MODAL */}
          {item.viewerType === 'video' && item.video && (
            <motion.div
              className={`archive-modal-shell archive-modal-shell--video ${
                item.aspect === '16:9' ? 'is-landscape' : 'is-portrait'
              }`}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: reduced ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="archive-modal-topbar">
                <div className="archive-modal-meta mono">
                  {sectionMeta && (
                    <>
                      <span className="archive-modal-category">
                        {sectionMeta.code} / {sectionMeta.sectionTitle}
                      </span>
                      <span>·</span>
                    </>
                  )}
                  <span className="archive-modal-index">
                    {String(currentIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </span>
                  <span>/</span>
                  <span>{item.brand}</span>
                </div>
                <div className="archive-modal-controls">
                  {prevItem && (
                    <button
                      type="button"
                      className="archive-modal-nav-btn pressable"
                      onClick={() => onNavigate(prevItem)}
                      aria-label="이전 작업물"
                    >
                      ← PREV
                    </button>
                  )}
                  {nextItem && (
                    <button
                      type="button"
                      className="archive-modal-nav-btn pressable"
                      onClick={() => onNavigate(nextItem)}
                      aria-label="다음 작업물"
                    >
                      NEXT →
                    </button>
                  )}
                  <button
                    type="button"
                    className="monograph-close-btn pressable"
                    onClick={onClose}
                    aria-label="뷰어 닫기"
                  >
                    <span>CLOSE</span>
                    <span>✕</span>
                  </button>
                </div>
              </div>

              <div className="archive-video-layout">
                <div
                  className={`archive-video-stage archive-video-stage--${
                    item.aspect === '16:9'
                      ? '16x9'
                      : item.aspect === '4:5'
                      ? '4x5'
                      : '9x16'
                  }`}
                >
                  <video
                    key={item.id}
                    className="archive-video-el"
                    controls
                    playsInline
                    preload="metadata"
                    poster={item.cover.src}
                  >
                    <source src={item.video.src} type="video/mp4" />
                  </video>
                </div>

                <div className="archive-viewer-info">
                  <div className="archive-viewer-kicker mono">
                    <span>{item.brand}</span>
                    <span>·</span>
                    <span>{item.statusTag}</span>
                    <span>·</span>
                    <span>{item.formatLabel}</span>
                    <span>·</span>
                    <span>{item.video.hasAudio ? '오디오 포함' : '무성 영상'}</span>
                  </div>
                  <h2 id="archive-viewer-title" className="archive-viewer-title">
                    {item.title}
                  </h2>
                  <p className="archive-viewer-desc">{item.description}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. SCROLLABLE DETAIL PAGE VIEWER (Seamless Vertical Slices) */}
          {item.viewerType === 'detail-scroll' && item.slices && (
            <motion.div
              ref={scrollSheetRef}
              className={`archive-detail-sheet ${isWideDetail ? 'is-wide' : ''}`}
              initial={reduced ? { opacity: 0 } : { x: '100%' }}
              animate={reduced ? { opacity: 1 } : { x: 0 }}
              exit={reduced ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: reduced ? 0.01 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="archive-modal-topbar archive-modal-topbar--sticky">
                <div className="archive-modal-meta mono">
                  {sectionMeta && (
                    <>
                      <span className="archive-modal-category">
                        {sectionMeta.code} / {sectionMeta.sectionTitle}
                      </span>
                      <span>·</span>
                    </>
                  )}
                  <span className="archive-modal-index">
                    {String(currentIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </span>
                  <span>/</span>
                  <span>{item.brand}</span>
                </div>
                <div className="archive-modal-controls">
                  {prevItem && (
                    <button
                      type="button"
                      className="archive-modal-nav-btn pressable"
                      onClick={() => onNavigate(prevItem)}
                      aria-label="이전 작업물"
                    >
                      ← PREV
                    </button>
                  )}
                  {nextItem && (
                    <button
                      type="button"
                      className="archive-modal-nav-btn pressable"
                      onClick={() => onNavigate(nextItem)}
                      aria-label="다음 작업물"
                    >
                      NEXT →
                    </button>
                  )}
                  <button
                    type="button"
                    className="monograph-close-btn pressable"
                    onClick={onClose}
                    aria-label="상세페이지 뷰어 닫기"
                  >
                    <span>CLOSE</span>
                    <span>✕</span>
                  </button>
                </div>
              </div>

              <div className="archive-detail-header">
                <div className="archive-viewer-kicker mono">
                  <span>{item.brand}</span>
                  <span>·</span>
                  <span>{item.statusTag}</span>
                  <span>·</span>
                  <span>{item.formatLabel}</span>
                </div>
                <h2 id="archive-viewer-title" className="archive-viewer-title">
                  {item.title}
                </h2>
                <p className="archive-viewer-desc">{item.description}</p>
                <div className="archive-detail-scroll-hint mono">
                  ↓ 아래로 스크롤하여 전체 페이지 원본 해상도로 확인하세요 ({item.slices.length}개 분할 로드)
                </div>
              </div>

              <div className="archive-detail-canvas">
                <div className={`archive-detail-stack ${isWideDetail ? 'is-wide' : ''}`}>
                  {item.slices.map((slice, idx) => (
                    <img
                      key={slice.src}
                      src={slice.src}
                      width={slice.width}
                      height={slice.height}
                      alt={`${item.title} 섹션 ${idx + 1}`}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="archive-detail-slice"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* 3. MULTI-SLIDE DECK VIEWER (with Thumbnail Strip & Click-to-Zoom Lightbox) */}
          {item.viewerType === 'slide-deck' && item.slides && activeSlide && (
            <motion.div
              className="archive-modal-shell archive-modal-shell--slides"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: reduced ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="archive-modal-topbar">
                <div className="archive-modal-meta mono">
                  {sectionMeta && (
                    <>
                      <span className="archive-modal-category">
                        {sectionMeta.code} / {sectionMeta.sectionTitle}
                      </span>
                      <span>·</span>
                    </>
                  )}
                  <span className="archive-modal-index">
                    {String(currentIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </span>
                  <span>·</span>
                  <span>
                    SLIDE {String(slideIdx + 1).padStart(2, '0')} / {String(item.slides.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="archive-modal-controls">
                  {prevItem && (
                    <button
                      type="button"
                      className="archive-modal-nav-btn pressable"
                      onClick={() => onNavigate(prevItem)}
                      aria-label="이전 작업물"
                    >
                      ← 이전 작품
                    </button>
                  )}
                  {nextItem && (
                    <button
                      type="button"
                      className="archive-modal-nav-btn pressable"
                      onClick={() => onNavigate(nextItem)}
                      aria-label="다음 작업물"
                    >
                      다음 작품 →
                    </button>
                  )}
                  <button
                    type="button"
                    className="monograph-close-btn pressable"
                    onClick={onClose}
                    aria-label="슬라이드 뷰어 닫기"
                  >
                    <span>CLOSE</span>
                    <span>✕</span>
                  </button>
                </div>
              </div>

              <div className="archive-slide-body">
                <div className="archive-slide-stage">
                  {item.slides.length > 1 && (
                    <button
                      type="button"
                      className="archive-slide-arrow archive-slide-arrow--prev pressable"
                      onClick={() =>
                        setSlideIdx((prev) => (prev - 1 + item.slides!.length) % item.slides!.length)
                      }
                      aria-label="이전 슬라이드"
                    >
                      ←
                    </button>
                  )}

                  <button
                    type="button"
                    className="archive-slide-img-btn"
                    onClick={() => setZoomFrame(activeSlide)}
                    aria-label="현재 이미지 크게 확대 보기"
                  >
                    <img
                      key={activeSlide.src}
                      src={activeSlide.src}
                      width={activeSlide.width}
                      height={activeSlide.height}
                      alt={activeSlide.caption ?? `${item.title} ${slideIdx + 1}번 이미지`}
                      className="archive-slide-main-img"
                    />
                    <span className="monograph-zoom-hint">ZOOM +</span>
                  </button>

                  {item.slides.length > 1 && (
                    <button
                      type="button"
                      className="archive-slide-arrow archive-slide-arrow--next pressable"
                      onClick={() => setSlideIdx((prev) => (prev + 1) % item.slides!.length)}
                      aria-label="다음 슬라이드"
                    >
                      →
                    </button>
                  )}
                </div>

                {item.slides.length > 1 && (
                  <div className="archive-slide-thumbs" role="tablist" aria-label="슬라이드 선택">
                    {item.slides.map((sl, idx) => (
                      <button
                        key={sl.src}
                        type="button"
                        role="tab"
                        aria-selected={idx === slideIdx}
                        data-active={idx === slideIdx}
                        className="archive-slide-thumb-btn"
                        onClick={() => setSlideIdx(idx)}
                      >
                        <img
                          src={sl.src}
                          width={sl.width}
                          height={sl.height}
                          alt={`${idx + 1}번 슬라이드 썸네일`}
                          loading="lazy"
                        />
                        <span className="archive-slide-thumb-num mono">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="archive-viewer-info">
                  <div className="archive-viewer-kicker mono">
                    <span>{item.brand}</span>
                    <span>·</span>
                    <span>{item.statusTag}</span>
                    <span>·</span>
                    <span>{item.formatLabel}</span>
                  </div>
                  <h2 id="archive-viewer-title" className="archive-viewer-title">
                    {item.title}
                  </h2>
                  <p className="archive-viewer-desc">
                    {activeSlide.caption ? `${activeSlide.caption} — ` : ''}
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* 4. SINGLE IMAGE LIGHTBOX VIEWER */}
          {item.viewerType === 'lightbox' && (
            <div
              className="lightbox-overlay"
              onClick={onClose}
              style={{ position: 'relative', inset: 'auto', width: '100%', height: '100%' }}
            >
              <button
                type="button"
                className="lightbox-close pressable"
                onClick={onClose}
              >
                CLOSE ✕
              </button>
              <img
                src={item.cover.src}
                alt={item.title}
                className="lightbox-img"
                onClick={(e) => e.stopPropagation()}
              />
              <p className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
                <strong>{item.brand}</strong> · {item.title} — {item.description}
              </p>
            </div>
          )}

          {/* Secondary Zoom Lightbox triggered from Slide Deck */}
          <AnimatePresence>
            {zoomFrame && (
              <motion.div
                className="lightbox-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomFrame(null);
                }}
              >
                <button
                  type="button"
                  className="lightbox-close pressable"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomFrame(null);
                  }}
                >
                  CLOSE ✕
                </button>
                <img
                  src={zoomFrame.src}
                  alt={zoomFrame.caption ?? item.title}
                  className="lightbox-img"
                  onClick={(e) => e.stopPropagation()}
                />
                {zoomFrame.caption && (
                  <p className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
                    {zoomFrame.caption}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
