import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { StudioHeader } from './components/StudioHeader';
import { OpeningSection } from './components/OpeningSection';
import { WorksArchive } from './components/WorksArchive';
import { ProjectMonograph } from './components/ProjectMonograph';
import { MethodSection } from './components/MethodSection';
import { RetrospectFooter } from './components/RetrospectFooter';
import { ArchivePage } from './components/ArchivePage';
import { STUDIO_PROJECTS, type StudioProject } from './data/studioPortfolio';

function isArchiveHash(hash: string): boolean {
  return hash.replace(/^#/, '').toLowerCase() === 'archive';
}

export function App() {
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(null);
  const [isArchiveView, setIsArchiveView] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isArchiveHash(window.location.hash) : false
  );

  useEffect(() => {
    const onHashChange = () => {
      const archiveMode = isArchiveHash(window.location.hash);
      setIsArchiveView(archiveMode);
      if (archiveMode) {
        setSelectedProject(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openArchive = useCallback(() => {
    setSelectedProject(null);
    if (!isArchiveHash(window.location.hash)) {
      window.location.hash = '#archive';
    } else {
      setIsArchiveView(true);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const navigateToSection = useCallback((href: string) => {
    if (isArchiveHash(href)) {
      openArchive();
      return;
    }

    const wasArchive = isArchiveHash(window.location.hash);
    setIsArchiveView(false);
    const targetId = href.replace(/^#/, '');

    if (wasArchive) {
      window.history.pushState(null, '', href);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = targetId ? document.getElementById(targetId) : null;
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
          }
        });
      });
    } else {
      window.location.hash = href;
    }
  }, [openArchive]);

  return (
    <MotionConfig reducedMotion="user">
      <StudioHeader
        isArchiveView={isArchiveView}
        onNavigate={navigateToSection}
      />
      <main id="main-content">
        {isArchiveView ? (
          <ArchivePage onBackToMain={(hash) => navigateToSection(hash ?? '#about')} />
        ) : (
          <>
            <OpeningSection />
            <WorksArchive
              onSelectProject={setSelectedProject}
              onOpenArchive={openArchive}
            />
            <MethodSection />
          </>
        )}
      </main>
      {!isArchiveView && <RetrospectFooter />}
      <ProjectMonograph
        project={selectedProject}
        allProjects={STUDIO_PROJECTS}
        onClose={() => setSelectedProject(null)}
        onNavigate={setSelectedProject}
      />
    </MotionConfig>
  );
}

export default App;
