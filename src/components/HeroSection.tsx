import { ArrowUpRight, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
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
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-14 md:pb-16 md:pt-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: typographic hierarchy & primary CTA */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.04em] text-[#8DE0BC]">
                {PROFILE.kicker}
              </p>

              <h1 className="font-display mt-4 max-w-xl text-balance text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                {PROFILE.name}
              </h1>

              <p className="mt-3 font-display text-xl font-normal text-[#DCE5E0] sm:text-2xl">
                {PROFILE.headline}
              </p>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#C2CFC9]">
                {PROFILE.lead}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#cover-letter"
                className="inline-flex items-center gap-2 rounded-lg bg-[#6EE7B7] px-5 py-3 text-sm font-semibold text-[#0B1713] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8DECC6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Read Cover Letter
              </a>

              <a
                href="#directory"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#E5ECE8] underline underline-offset-4 decoration-[#6EE7B7]/60 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:decoration-[#6EE7B7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6EE7B7]"
              >
                My Projects
              </a>
            </div>
          </div>

          {/* Right column: matched-height showcase container */}
          <div className="lg:col-span-6 flex">
            <div className="flex w-full flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#162722]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <ProjectMedia project={currentProject} className="h-full w-full" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#8DE0BC]">
                    Featured {activeIndex + 1} of {FEATURED_PROJECTS.length} · {currentProject.featuredLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(currentProject)}
                    className="mt-0.5 text-left font-display text-lg font-medium text-white transition-colors hover:text-[#6EE7B7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7]"
                  >
                    {currentProject.name}
                  </button>
                  <p className="truncate font-mono text-xs text-[#9BB0A7]">
                    {currentProject.domain}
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
                  <a
                    href={currentProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${currentProject.name} live website`}
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#111F1B] px-3.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#6EE7B7]/60 hover:text-[#6EE7B7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6EE7B7]"
                  >
                    Visit
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative proof strip */}
        <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 lg:grid-cols-4 lg:gap-8">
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
