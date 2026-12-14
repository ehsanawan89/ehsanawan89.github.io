import { ArrowUpRight, ChevronLeft, ChevronRight, Eye, FileText } from 'lucide-react';
import { useState } from 'react';
import { FEATURED_PROJECTS, PROFILE, ProjectItem } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface HeroSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentProject = FEATURED_PROJECTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % FEATURED_PROJECTS.length);
  };

  return (
    <section
      id="top"
      className="scroll-mt-20 bg-[#111F1B] text-[#F4F6F4] print:hidden"
    >
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-8 md:pb-11 md:pt-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: typographic hierarchy & primary actions */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.04em] text-[#8DE0BC]">
                {PROFILE.kicker}
              </p>

              <h1 className="font-display mt-4 max-w-xl text-balance text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                {PROFILE.name}
              </h1>

              <p className="mt-3 font-display text-xl font-normal text-[#DCE5E0] sm:text-2xl">
                {PROFILE.headline}
              </p>

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#C2CFC9]">
                {PROFILE.lead}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <a
                href="#directory"
                className="inline-flex items-center gap-2 rounded-lg bg-[#6EE7B7] px-4 py-2.5 text-xs font-semibold text-[#0B1713] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8DECC6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7] sm:px-5 sm:py-3 sm:text-sm"
              >
                Explore Live Screenshots
              </a>

              <a
                href="#cover-letter"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-medium text-[#E5ECE8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#6EE7B7]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7] sm:py-3 sm:text-sm"
              >
                <FileText className="h-4 w-4 text-[#8DE0BC]" aria-hidden="true" />
                Read Cover Letter
              </a>
            </div>
          </div>

          {/* Right column: Multi-screen live website showcase stage */}
          <div className="flex flex-col gap-3 lg:col-span-7">
            <div className="group flex flex-1 flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#162722]">
              <button
                type="button"
                onClick={() => onSelectProject(currentProject)}
                aria-label={`Inspect live screenshot of ${currentProject.name}`}
                className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7]"
              >
                <ProjectMedia project={currentProject} theme="dark" priority />
              </button>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#8DE0BC]">
                    Live Site {activeIndex + 1} of {FEATURED_PROJECTS.length} · {currentProject.featuredLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(currentProject)}
                    className="mt-0.5 text-left font-display text-lg font-medium text-white transition-colors hover:text-[#6EE7B7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7]"
                  >
                    {currentProject.name}
                  </button>
                  <p className="truncate text-xs text-[#B4C4BD]">
                    {currentProject.summary}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous featured project"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#111F1B] text-[#E5ECE8] transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next featured project"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#111F1B] text-[#E5ECE8] transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectProject(currentProject)}
                    aria-label={`Zoom screenshot of ${currentProject.name}`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#111F1B] px-3 text-xs font-medium text-[#E5ECE8] whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview
                  </button>
                  <a
                    href={currentProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${currentProject.name} live website`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#6EE7B7]/35 bg-[#111F1B] px-3.5 text-xs font-medium text-[#6EE7B7] whitespace-nowrap shrink-0 transition-colors hover:border-[#6EE7B7] hover:bg-[#6EE7B7] hover:text-[#0B1713] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7]"
                  >
                    Visit
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* 6-up live screenshot filmstrip selector */}
            <div
              role="group"
              aria-label="Select featured live website screenshot"
              className="grid grid-cols-3 gap-2 sm:grid-cols-6"
            >
              {FEATURED_PROJECTS.map((project, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isSelected}
                    aria-label={`Show live screenshot for ${project.name}`}
                    className={`group overflow-hidden rounded-lg border text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7] ${
                      isSelected
                        ? 'border-[#6EE7B7] ring-1 ring-[#6EE7B7]'
                        : 'border-white/12 opacity-75 hover:border-white/30 hover:opacity-100'
                    }`}
                  >
                    <ProjectMedia
                      project={project}
                      theme="dark"
                      showChrome={false}
                      priority
                    />
                    <span className="block truncate bg-[#14241F] px-2 py-1 text-[10px] font-medium text-[#DCE5E0]">
                      {project.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip */}
        <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-white/15 pt-6 lg:grid-cols-4 lg:gap-8">
          {PROFILE.metrics.map((metric) => (
            <div key={metric.value}>
              <dt className="font-mono text-xl font-medium tabular-nums text-[#6EE7B7] sm:text-2xl">
                {metric.value}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-[#B6C5BE] sm:text-sm">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
