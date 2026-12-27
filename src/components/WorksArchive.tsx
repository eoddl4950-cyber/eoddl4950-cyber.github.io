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

interface WorksArchiveProps {
  onSelectProject: (project: StudioProject) => void;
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

function MoajoSpecPoster() {
  return (
    <div className="moajo-poster" role="img" aria-label="모아조 4플랫폼 v2.2 로컬 QA 검증 명세서 — 웹 35건, macOS 23건, 실행 가이드 오류 2건 발견">
      <div className="moajo-poster-left">
        <div>
          <span className="moajo-poster-kicker">QA SPECIFICATION SHEET · v2.2 · PRE-RELEASE</span>
          <h4 className="moajo-poster-title">MOAJO 4-PLATFORM QA</h4>
          <p className="moajo-poster-sub">
            유료 수집함 앱 출시 전 웹 · macOS · iOS 시뮬레이터 · Android 실기기(S20 FE) 크로스플랫폼 로컬 검증
          </p>
        </div>
        <div className="moajo-poster-note">
          CONFIDENTIALITY PROTOCOL — 미출시 제품 보호를 위해 화면 캡처 없이 검증 범위와 발견 이슈 명세만 기록
        </div>
      </div>

      <div className="moajo-spec-grid">
        <div className="moajo-spec-cell">
          <span className="moajo-spec-platform">01 / WEB BROWSER</span>
          <span className="moajo-spec-stat">35 ISSUES</span>
          <span className="moajo-spec-desc">웹 플랫폼 기능·레이아웃·동기화 흐름 이슈 발견</span>
        </div>
        <div className="moajo-spec-cell">
          <span className="moajo-spec-platform">02 / MACOS DESKTOP</span>
          <span className="moajo-spec-stat">23 ISSUES</span>
          <span className="moajo-spec-desc">데스크톱 빌드 로컬 폴더 연동 및 UI 결함 점검</span>
        </div>
        <div className="moajo-spec-cell">
          <span className="moajo-spec-platform">03 / IOS SIMULATOR</span>
          <span className="moajo-spec-stat">VERIFIED</span>
          <span className="moajo-spec-desc">시뮬레이터 화면 대조 · Xcode 27.2 열림 오류 제보</span>
        </div>
        <div className="moajo-spec-cell">
          <span className="moajo-spec-platform">04 / ANDROID S20 FE</span>
          <span className="moajo-spec-stat">VERIFIED</span>
          <span className="moajo-spec-desc">실기기 전송·수집 흐름 검증 및 이슈 문서화</span>
        </div>
        <div className="moajo-spec-footer">
          <span>DOCS DEFECTS FOUND: +2</span>
          <span>데스크톱 실행 옵션 누락 · Xcode 27.2 프로젝트 열림 오류</span>
        </div>
      </div>
    </div>
  );
}

function getGallerySlotClass(project: StudioProject, index: number, isFiltered: boolean): string {
  if (!isFiltered) {
    switch (project.layoutHint) {
      case 'wide-left':
        return 'span-7';
      case 'portrait-right':
        return 'span-5 stagger-down';
      case 'wide-full':
        return 'span-12';
      case 'landscape-half':
        return index === 6 ? 'span-6 stagger-down' : 'span-6';
      case 'qa-poster':
        return 'span-12';
    }
  }

  if (project.visualKind === 'moajo-poster' || project.visualKind === 'wide-panorama') {
    return 'span-12';
  }
  return index % 2 === 1 ? 'span-6 stagger-down' : 'span-6';
}

export function WorksArchive({ onSelectProject }: WorksArchiveProps) {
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
              각 작품을 클릭하면 본인 담당 범위, 마케터·AX 관점 요약, 5단계 서사와 검증 링크가 담긴 모노그래프 시트가 열립니다.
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
                const slotClass = getGallerySlotClass(project, idx, activeCategory !== 'all');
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
                      {project.visualKind === 'moajo-poster' ? (
                        <MoajoSpecPoster />
                      ) : project.visualKind === 'portrait-trio' ? (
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
                        <h3 className="gallery-title">{project.title}</h3>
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
                <span>핵심 문제 해결 (AX · 마케팅)</span>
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
                    {project.title}
                    <span className="index-col-sub">{project.subtitle}</span>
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
