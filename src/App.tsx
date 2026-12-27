import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { StudioHeader } from './components/StudioHeader';
import { OpeningSection } from './components/OpeningSection';
import { WorksArchive } from './components/WorksArchive';
import { ProjectMonograph } from './components/ProjectMonograph';
import { MethodSection } from './components/MethodSection';
import { RetrospectFooter } from './components/RetrospectFooter';
import { STUDIO_PROJECTS, type StudioProject } from './data/studioPortfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<StudioProject | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <StudioHeader />
      <main id="main-content">
        <OpeningSection />
        <WorksArchive onSelectProject={setSelectedProject} />
        <MethodSection />
      </main>
      <RetrospectFooter />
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
