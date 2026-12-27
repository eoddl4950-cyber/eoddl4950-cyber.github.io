import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { ProjectImage, StudioProject } from '../data/studioPortfolio';

interface ProjectMonographProps {
  project: StudioProject | null;
  allProjects: StudioProject[];
  onClose: () => void;
  onNavigate: (project: StudioProject) => void;
}

export function ProjectMonograph({
  project,
  allProjects,
  onClose,
  onNavigate,
}: ProjectMonographProps) {
  const [zoomImage, setZoomImage] = useState<ProjectImage | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomImage) {
          setZoomImage(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, zoomImage, onClose]);

  useEffect(() => {
    if (project && sheetRef.current) {
      sheetRef.current.scrollTo({ top: 0 });
    }
    setZoomImage(null);
  }, [project]);

  const currentIdx = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0
      ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="monograph-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="monograph-title"
        >
          <motion.div
            ref={sheetRef}
            className="monograph-sheet"
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: reduced ? 0.01 : 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Top Bar */}
            <div className="monograph-topbar">
              <div className="monograph-topbar-meta">
                <span style={{ color: 'var(--ink)', fontWeight: 600 }}>
                  MONOGRAPH {project.num} / {String(allProjects.length).padStart(2, '0')}
                </span>
                <span>/</span>
                <span>{project.englishTitle}</span>
                <span>/</span>
                <span>{project.period}</span>
              </div>
              <button
                type="button"
                className="monograph-close-btn pressable"
                onClick={onClose}
                aria-label="모노그래프 닫기"
              >
                <span>CLOSE</span>
                <span>✕</span>
              </button>
            </div>

            {/* Body */}
            <div className="monograph-body">
              <header className="monograph-header">
                <div className="gallery-line-1" style={{ marginBottom: '12px' }}>
                  <span className="gallery-num">{project.ownershipBadge}</span>
                  <span className="gallery-dot">/</span>
                  <span>{project.categoryCode}</span>
                </div>
                <h2 id="monograph-title" className="monograph-title">
                  {project.title}
                </h2>
                <p className="monograph-subtitle">{project.subtitle}</p>

                <div className="monograph-metrics-bar">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="monograph-metric-item">
                      <div className="monograph-metric-val">{metric.value}</div>
                      <div className="monograph-metric-lbl">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </header>

              {/* Visual Plate(s) or Moajo QA Spec Poster */}
              <div className="monograph-visuals">
                {project.images.length > 0 ? (
                  <div
                    className={`monograph-image-grid ${project.images.length > 1 ? 'multi' : ''}`}
                  >
                    {project.images.map((img) => (
                      <figure key={img.src} className="monograph-figure">
                        <button
                          type="button"
                          className="monograph-image-btn"
                          onClick={() => setZoomImage(img)}
                          aria-label={`${img.alt} 크게 보기`}
                        >
                          <img
                            src={img.src}
                            width={img.width}
                            height={img.height}
                            alt={img.alt}
                          />
                          <span className="monograph-zoom-hint">ZOOM +</span>
                        </button>
                        <figcaption className="monograph-figcaption">{img.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                ) : (
                  <div className="moajo-poster">
                    <div className="moajo-poster-left">
                      <div>
                        <span className="moajo-poster-kicker">
                          QA SPECIFICATION · v2.2 · PRE-RELEASE
                        </span>
                        <h3 className="moajo-poster-title">MOAJO 4-PLATFORM QA</h3>
                        <p className="moajo-poster-sub">
                          출시 전 유료 수집함 앱의 웹·macOS·iOS 시뮬레이터·Android 실기기(S20 FE) 로컬 QA 검증 명세
                        </p>
                      </div>
                      <div className="moajo-poster-note">
                        미출시 제품 보호 원칙에 따라 앱 화면 캡처는 공개하지 않습니다.
                      </div>
                    </div>
                    <div className="moajo-spec-grid">
                      <div className="moajo-spec-cell">
                        <span className="moajo-spec-platform">01 / WEB</span>
                        <span className="moajo-spec-stat">35 ISSUES</span>
                        <span className="moajo-spec-desc">웹 플랫폼 기능·레이아웃·동기화 점검</span>
                      </div>
                      <div className="moajo-spec-cell">
                        <span className="moajo-spec-platform">02 / MACOS</span>
                        <span className="moajo-spec-stat">23 ISSUES</span>
                        <span className="moajo-spec-desc">데스크톱 로컬 폴더 수집 흐름 점검</span>
                      </div>
                      <div className="moajo-spec-cell">
                        <span className="moajo-spec-platform">03 / IOS SIMULATOR</span>
                        <span className="moajo-spec-stat">VERIFIED</span>
                        <span className="moajo-spec-desc">Xcode 27.2 프로젝트 열림 오류 발견</span>
                      </div>
                      <div className="moajo-spec-cell">
                        <span className="moajo-spec-platform">04 / ANDROID S20 FE</span>
                        <span className="moajo-spec-stat">VERIFIED</span>
                        <span className="moajo-spec-desc">실기기 검증 및 데스크톱 실행 옵션 누락 제보</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Explicit Ownership vs Collaboration Metadata Grid */}
              <div className="monograph-dual-grid" aria-label="담당 및 협업 범위">
                <div className="monograph-dual-cell">
                  <div className="monograph-dual-label">
                    <span className="monograph-dual-label-accent" aria-hidden="true" />
                    <span>{project.roleSplit.mineLabel}</span>
                  </div>
                  <p className="monograph-dual-text">{project.roleSplit.mine}</p>
                </div>
                <div className="monograph-dual-cell">
                  <div className="monograph-dual-label">
                    <span>{project.roleSplit.partnerLabel}</span>
                  </div>
                  <p className="monograph-dual-text">{project.roleSplit.partner}</p>
                </div>
              </div>

              {/* Marketer Perspective + AX Perspective Side-by-Side */}
              <div className="monograph-dual-grid" aria-label="마케터 및 AX 관점 요약">
                <div className="monograph-dual-cell">
                  <div className="monograph-dual-label">
                    <span>MARKETER VIEW · 마케터 관점 요약</span>
                  </div>
                  <p className="monograph-dual-text">{project.marketerAngle}</p>
                </div>
                <div className="monograph-dual-cell">
                  <div className="monograph-dual-label">
                    <span>AX VIEW · AX 시스템 관점 요약</span>
                  </div>
                  <p className="monograph-dual-text">{project.axAngle}</p>
                </div>
              </div>

              {/* 5-Stage Narrative */}
              <div className="monograph-stages">
                <div className="monograph-stage-row">
                  <div className="monograph-stage-label">
                    <span className="monograph-stage-num">01 / BACKGROUND</span>
                    배경과 문제
                  </div>
                  <p className="monograph-stage-text">{project.stages.background}</p>
                </div>
                <div className="monograph-stage-row">
                  <div className="monograph-stage-label">
                    <span className="monograph-stage-num">02 / REFRAME</span>
                    가설 수정과 재정의
                  </div>
                  <p className="monograph-stage-text">{project.stages.reframe}</p>
                </div>
                <div className="monograph-stage-row">
                  <div className="monograph-stage-label">
                    <span className="monograph-stage-num">03 / WORKFLOW</span>
                    실행 워크플로우
                  </div>
                  <p className="monograph-stage-text">{project.stages.workflow}</p>
                </div>
                <div className="monograph-stage-row">
                  <div className="monograph-stage-label">
                    <span className="monograph-stage-num">04 / RESULTS</span>
                    수치와 결과
                  </div>
                  <p className="monograph-stage-text">{project.stages.results}</p>
                </div>
                <div className="monograph-stage-row">
                  <div className="monograph-stage-label">
                    <span className="monograph-stage-num">05 / RETROSPECT</span>
                    회고와 기준
                  </div>
                  <p className="monograph-stage-text">{project.stages.retrospect}</p>
                </div>
              </div>

              {/* Verified Live Public Links */}
              {project.links.length > 0 && (
                <div className="monograph-links" aria-label="직접 확인 가능한 공개 링크">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-ext-link pressable"
                    >
                      <span>{link.label}</span>
                      <span className="mono" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Prev / Next Navigation Footer */}
            {prevProject && nextProject && (
              <div className="monograph-footer-nav">
                <button
                  type="button"
                  className="monograph-nav-btn pressable"
                  onClick={() => onNavigate(prevProject)}
                >
                  <span className="monograph-nav-dir">← PREV · {prevProject.num}</span>
                  <span className="monograph-nav-title">{prevProject.title}</span>
                </button>
                <button
                  type="button"
                  className="monograph-nav-btn pressable"
                  onClick={() => onNavigate(nextProject)}
                >
                  <span className="monograph-nav-dir">NEXT · {nextProject.num} →</span>
                  <span className="monograph-nav-title">{nextProject.title}</span>
                </button>
              </div>
            )}
          </motion.div>

          {/* Image Lightbox */}
          <AnimatePresence>
            {zoomImage && (
              <motion.div
                className="lightbox-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomImage(null);
                }}
              >
                <button
                  type="button"
                  className="lightbox-close pressable"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomImage(null);
                  }}
                >
                  CLOSE ✕
                </button>
                <img
                  src={zoomImage.src}
                  alt={zoomImage.alt}
                  className="lightbox-img"
                  onClick={(e) => e.stopPropagation()}
                />
                <p className="lightbox-caption">{zoomImage.caption}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
