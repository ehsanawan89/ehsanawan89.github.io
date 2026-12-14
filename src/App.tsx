import { useState } from 'react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { CoverLetterSection } from './components/CoverLetterSection';
import { FeaturedWorkSection } from './components/FeaturedWorkSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectDirectorySection } from './components/ProjectDirectorySection';
import { ProjectItem } from './data/projects';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-[#F7F8F7] text-[#111F1B]">
      <Header />

      <main>
        <HeroSection onSelectProject={setSelectedProject} />
        <FeaturedWorkSection onSelectProject={setSelectedProject} />
        <ProjectDirectorySection onSelectProject={setSelectedProject} />
        <CoverLetterSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>

      <footer className="border-t border-[#DCE2DE] bg-white py-8 print:hidden">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-[#4B5A54] sm:flex-row sm:items-center">
          <p>
            Ehsan Bashir · WordPress Developer &amp; Team Lead · Istanbul, Türkiye
          </p>
          <div className="flex items-center gap-6">
            <a href="#featured-work" className="hover:text-[#111F1B] hover:underline underline-offset-4">
              Featured Work
            </a>
            <a href="#directory" className="hover:text-[#111F1B] hover:underline underline-offset-4">
              My Projects
            </a>
            <a href="#cover-letter" className="hover:text-[#111F1B] hover:underline underline-offset-4">
              Cover Letter
            </a>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        project={selectedProject}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
