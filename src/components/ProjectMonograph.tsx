import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { ProjectImage, StudioProject } from '../data/studioPortfolio';

interface ProjectMonographProps {
  project: StudioProject | null;
  allProjects: StudioProject[];
  onClose: () => void;
  onNavigate: (project: StudioProject) => void;
}

function renderStageCopy(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((segment, index) => {
    if (segment.startsWith('**') && segment.endsWith('**')) {
      return <strong key={index}>{segment.slice(2, -2)}</strong>;
    }
    return segment;
  });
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
                <div className="monograph-title-row">
                  <span className="project-logo-group project-logo-group--monograph">
                    {project.logos.map((logo) => (
                      <span
                        key={logo.src}
                        className={`project-logo-mark project-logo-mark--monograph project-logo-mark--${logo.fit}`}
                      >
                        <img src={logo.src} alt={logo.alt} width={38} height={38} />
                      </span>
                    ))}
                  </span>
                  <h2 id="monograph-title" className="monograph-title">
                    {project.title}
                  </h2>
                </div>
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

              {/* Visual Plate(s) */}
              <div className="monograph-visuals">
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
              </div>

              {/* Concise 1-Line Role & Period Metadata Bar */}
              <div className="monograph-meta-strip">
                <div className="monograph-meta-role">
                  <span className="monograph-meta-key">역할</span>
                  <span className="monograph-meta-val">{project.roleLine}</span>
                </div>
                <div className="monograph-meta-period">
                  <span className="monograph-meta-key">기간</span>
                  <span className="monograph-meta-val mono">{project.period}</span>
                </div>
              </div>

              {/* Crisp 3-Stage Case Study */}
              <div className="monograph-stages">
                <div className="monograph-stage-row">
                  <div className="monograph-stage-label">
                    <span className="monograph-stage-num">PROBLEM &amp; DECISION</span>
                    01 문제와 판단
                  </div>
                  <p className="monograph-stage-text">
                    {renderStageCopy(project.stages.problemAndPlan)}
                  </p>
                </div>
                <div className="monograph-stage-row">
                  <div className="monograph-stage-label">
                    <span className="monograph-stage-num">EXECUTION</span>
                    02 실행과 방식
                  </div>
                  <p className="monograph-stage-text">
                    {renderStageCopy(project.stages.execution)}
                  </p>
                </div>
                <div className="monograph-stage-row">
                  <div className="monograph-stage-label">
                    <span className="monograph-stage-num">OUTCOME &amp; LIMITS</span>
                    03 결과와 한계
                  </div>
                  <p className="monograph-stage-text">
                    {renderStageCopy(project.stages.outcomeAndInsight)}
                  </p>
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
