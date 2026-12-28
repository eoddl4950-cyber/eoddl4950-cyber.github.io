import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import {
  STUDIO_PROJECTS,
  WORK_FILTERS,
  type StudioProject,
  type ViewMode,
  type WorkCategory,
} from '../data/studioPortfolio';
import { ARCHIVE_WORKS } from '../data/archiveWorks';

interface WorksArchiveProps {
  onSelectProject: (project: StudioProject) => void;
  onOpenArchive: () => void;
}

function CurtainReveal({
  children,
  className,
  skipScrollGate,
}: {
  children: React.ReactNode;
  className?: string;
  skipScrollGate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const reduced = useReducedMotion();
  const revealed = reduced || skipScrollGate || inView;

  return (
    <div ref={ref} className={className} style={{ width: '100%' }}>
      <motion.div
        style={{ width: '100%' }}
        initial={
          reduced || skipScrollGate
            ? { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
            : { clipPath: 'inset(0 0 18% 0)', opacity: 0.01 }
        }
        animate={
          revealed
            ? { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
            : { clipPath: 'inset(0 0 18% 0)', opacity: 0.01 }
        }
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function getGallerySlotClasses(projects: StudioProject[], isFiltered: boolean): string[] {
  if (!isFiltered) {
    let halfCount = 0;
    return projects.map((project) => {
      switch (project.layoutHint) {
        case 'wide-left':
          halfCount = 0;
          return 'span-7';
        case 'portrait-right':
          halfCount = 0;
          return 'span-5 stagger-down';
        case 'wide-full':
          halfCount = 0;
          return 'span-12';
        case 'landscape-half': {
          const isRight = halfCount % 2 === 1;
          halfCount += 1;
          return isRight ? 'span-6 stagger-down' : 'span-6';
        }
      }
    });
  }

  let halfCount = 0;
  return projects.map((project) => {
    if (project.visualKind === 'wide-panorama') {
      halfCount = 0;
      return 'span-12';
    }
    const isRight = halfCount % 2 === 1;
    halfCount += 1;
    return isRight ? 'span-6 stagger-down' : 'span-6';
  });
}

export function WorksArchive({ onSelectProject, onOpenArchive }: WorksArchiveProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('gallery');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [hoveredListProject, setHoveredListProject] = useState<StudioProject | null>(null);
  const reduced = useReducedMotion();

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const springX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return STUDIO_PROJECTS;
    return STUDIO_PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const gallerySlotClasses = useMemo(
    () => getGallerySlotClasses(filteredProjects, activeCategory !== 'all'),
    [filteredProjects, activeCategory]
  );

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isFinePointer || reduced) return;
    rawX.set(e.clientX);
    rawY.set(e.clientY);
  };

  return (
    <section
      id="works"
      className="section-works"
      aria-labelledby="works-heading"
      onPointerMove={handlePointerMove}
    >
      <div className="container">
        <div className="section-head-row">
          <div>
            <span className="kicker-code">01 / SELECTED WORKS (2024—2026)</span>
            <h2 id="works-heading" className="section-title">
              선택된 프로젝트
            </h2>
            <p className="section-subtitle">
              각 작품을 클릭하면 핵심 지표, 문제와 판단·실행과 방식·결과와 한계 3단계 서사와 직접 확인할 수 있는 공개 링크가 열립니다.
            </p>
          </div>
          <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
            SHOWING {String(filteredProjects.length).padStart(2, '0')} / {String(STUDIO_PROJECTS.length).padStart(2, '0')}
          </span>
        </div>

        {/* Studio FNT / Everyday Practice Control Bar */}
        <div className="works-control-bar">
          <div className="filter-tabs" role="tablist" aria-label="프로젝트 분야 필터">
            {WORK_FILTERS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-active={isActive}
                  className="filter-tab pressable"
                  onClick={() => {
                    setHasInteracted(true);
                    setActiveCategory(tab.id);
                  }}
                >
                  <span>{tab.label}</span>
                  <span className="filter-tab-count">({tab.count})</span>
                  {isActive && (
                    <motion.span
                      layoutId="works-filter-underline"
                      className="filter-tab-underline"
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="view-toggle" role="group" aria-label="보기 방식 전환">
            <button
              type="button"
              className="view-toggle-btn pressable"
              data-active={viewMode === 'gallery'}
              aria-pressed={viewMode === 'gallery'}
              onClick={() => {
                setHasInteracted(true);
                setViewMode('gallery');
                setHoveredListProject(null);
              }}
            >
              갤러리 뷰
            </button>
            <button
              type="button"
              className="view-toggle-btn pressable"
              data-active={viewMode === 'list'}
              aria-pressed={viewMode === 'list'}
              onClick={() => {
                setViewMode('list');
                setCursorVisible(false);
              }}
            >
              목록 뷰
            </button>
          </div>
        </div>

        {/* Gallery Wall vs Studio Index List */}
        <AnimatePresence mode="wait">
          {viewMode === 'gallery' ? (
            <motion.div
              key={`gallery-${activeCategory}`}
              className="gallery-grid"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {filteredProjects.map((project, idx) => {
                const slotClass = gallerySlotClasses[idx];
                return (
                  <button
                    key={project.id}
                    type="button"
                    className={`gallery-item ${slotClass}`}
                    onClick={() => onSelectProject(project)}
                    onPointerEnter={() => isFinePointer && setCursorVisible(true)}
                    onPointerLeave={() => setCursorVisible(false)}
                    aria-label={`${project.num} ${project.title} 모노그래프 열기`}
                  >
                    <CurtainReveal skipScrollGate={hasInteracted}>
                      {project.visualKind === 'portrait-trio' ? (
                        <div className="gallery-trio-grid">
                          <div className="gallery-trio-primary">
                            <img
                              src={project.images[0].src}
                              width={project.images[0].width}
                              height={project.images[0].height}
                              alt={project.images[0].alt}
                              className="gallery-img-zoom"
                            />
                          </div>
                          <div className="gallery-trio-stack">
                            <div className="gallery-trio-sub">
                              <img
                                src={project.images[1].src}
                                width={project.images[1].width}
                                height={project.images[1].height}
                                alt={project.images[1].alt}
                                className="gallery-img-zoom"
                              />
                            </div>
                            <div className="gallery-trio-sub">
                              <img
                                src={project.images[2].src}
                                width={project.images[2].width}
                                height={project.images[2].height}
                                alt={project.images[2].alt}
                                className="gallery-img-zoom"
                              />
                            </div>
                          </div>
                        </div>
                      ) : project.visualKind === 'wide-plate' ? (
                        <div className="gallery-frame gallery-frame-plate">
                          <img
                            src={project.images[0].src}
                            width={project.images[0].width}
                            height={project.images[0].height}
                            alt={project.images[0].alt}
                            className="gallery-img-zoom"
                          />
                        </div>
                      ) : project.visualKind === 'wide-panorama' ? (
                        <div className="gallery-frame gallery-frame-panorama">
                          <img
                            src={project.images[0].src}
                            width={project.images[0].width}
                            height={project.images[0].height}
                            alt={project.images[0].alt}
                            className="gallery-img-zoom"
                          />
                        </div>
                      ) : project.visualKind === 'wide-contain' ? (
                        <div className="gallery-frame gallery-frame-wide">
                          <img
                            src={project.images[0].src}
                            width={project.images[0].width}
                            height={project.images[0].height}
                            alt={project.images[0].alt}
                            className="gallery-img-zoom"
                          />
                        </div>
                      ) : project.visualKind === 'portrait-cover' ? (
                        <div className="gallery-frame gallery-frame-portrait">
                          <img
                            src={project.images[0].src}
                            width={project.images[0].width}
                            height={project.images[0].height}
                            alt={project.images[0].alt}
                            className="gallery-img-zoom"
                          />
                        </div>
                      ) : (
                        <div className="gallery-frame gallery-frame-landscape">
                          <img
                            src={project.images[0].src}
                            width={project.images[0].width}
                            height={project.images[0].height}
                            alt={project.images[0].alt}
                            className="gallery-img-zoom"
                          />
                        </div>
                      )}
                    </CurtainReveal>

                    <div className="gallery-meta-block">
                      <div className="gallery-line-1">
                        <span className="gallery-num">{project.num}</span>
                        <span className="gallery-dot">/</span>
                        <span>{project.ownershipBadge}</span>
                        <span className="gallery-dot">/</span>
                        <span>{project.categoryCode}</span>
                      </div>

                      <div className="gallery-line-2">
                        <div className="gallery-title-group">
                          <span className="project-logo-group project-logo-group--gallery">
                            {project.logos.map((logo) => (
                              <span
                                key={logo.src}
                                className={`project-logo-mark project-logo-mark--gallery project-logo-mark--${logo.fit}`}
                              >
                                <img src={logo.src} alt={logo.alt} width={30} height={30} />
                              </span>
                            ))}
                          </span>
                          <h3 className="gallery-title">{project.title}</h3>
                        </div>
                        <span className="gallery-key-metric">{project.headlineMetric}</span>
                      </div>

                      <p className="gallery-line-3">{project.oneLineInsight}</p>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`list-${activeCategory}`}
              className="studio-index-list"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onPointerLeave={() => setHoveredListProject(null)}
            >
              <div className="index-table-head" aria-hidden="true">
                <span>NO.</span>
                <span>프로젝트</span>
                <span>핵심 문제와 판단 (AX · 마케팅)</span>
                <span>핵심 지표</span>
                <span>역할</span>
                <span style={{ textAlign: 'right' }}>↗</span>
              </div>

              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="index-row"
                  onClick={() => onSelectProject(project)}
                  onPointerEnter={() => isFinePointer && setHoveredListProject(project)}
                  aria-label={`${project.num} ${project.title} 모노그래프 열기`}
                >
                  <span className="index-col-num">{project.num}</span>
                  <span className="index-col-title">
                    <span className="index-title-row">
                      <span className="project-logo-group project-logo-group--list">
                        {project.logos.map((logo) => (
                          <span
                            key={logo.src}
                            className={`project-logo-mark project-logo-mark--list project-logo-mark--${logo.fit}`}
                          >
                            <img src={logo.src} alt={logo.alt} width={26} height={26} />
                          </span>
                        ))}
                      </span>
                      <span className="index-title-text">
                        <span className="index-title-main">{project.title}</span>
                        <span className="index-col-sub">{project.subtitle}</span>
                      </span>
                    </span>
                  </span>
                  <span className="index-col-summary">{project.oneLineInsight}</span>
                  <span className="index-col-metric">{project.headlineMetric}</span>
                  <span className="index-col-role">{project.ownershipBadge}</span>
                  <span className="index-col-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Architectural CTA Strip to Dedicated Works Archive */}
        <div className="works-archive-cta">
          <div className="works-archive-cta-copy">
            <span className="kicker-code" style={{ marginBottom: '6px' }}>
              WORKS ARCHIVE / {ARCHIVE_WORKS.length} CREATIVE ASSETS
            </span>
            <p className="works-archive-cta-desc">
              광고·홍보 영상, 상세페이지·웹, 숏폼·캐러셀, 썸네일 원본 작업물을 카테고리별
              아카이브에서 바로 재생하고 원본 해상도로 스크롤해 볼 수 있습니다.
            </p>
          </div>
          <a
            href="#archive"
            className="archive-cta-btn archive-cta-btn--solid pressable"
            onClick={(e) => {
              e.preventDefault();
              onOpenArchive();
            }}
          >
            <span>전체 작업물 아카이브 보기 →</span>
          </a>
        </div>
      </div>

      {/* Desktop-only Custom Studio Cursor Tag over Gallery Items */}
      {isFinePointer && !reduced && cursorVisible && viewMode === 'gallery' && (
        <motion.div
          className="studio-cursor-tag"
          aria-hidden="true"
          style={{
            x: springX,
            y: springY,
            translateX: 16,
            translateY: 16,
          }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.14 }}
        >
          VIEW ↗
        </motion.div>
      )}

      {/* Desktop-only Floating Preview over Index List Rows */}
      {isFinePointer && !reduced && hoveredListProject?.previewImage && viewMode === 'list' && (
        <motion.div
          className="floating-preview"
          aria-hidden="true"
          style={{
            x: springX,
            y: springY,
            translateX: 24,
            translateY: -120,
          }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={hoveredListProject.previewImage} alt="" />
        </motion.div>
      )}
    </section>
  );
}
