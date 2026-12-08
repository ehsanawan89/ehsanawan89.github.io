import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS, ProjectItem } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface FeaturedWorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedWorkSection({ onSelectProject }: FeaturedWorkSectionProps) {
  return (
    <section
      id="featured-work"
      className="scroll-mt-20 border-b border-[#DCE2DE] bg-[#F7F8F7] py-16 md:py-20 print:hidden"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.04em] text-[#1E6B52]">
              Selected Production Builds
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#111F1B] sm:text-4xl">
              Featured work
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5A54] sm:text-base">
              Six live client platforms spanning e-commerce, architecture, local services, international logistics, and travel.
            </p>
          </div>
          <a
            href="#directory"
            className="text-xs font-semibold text-[#1E6B52] underline underline-offset-4 whitespace-nowrap shrink-0 hover:text-[#111F1B]"
          >
            Jump to My Projects
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE2DE] bg-white transition-colors duration-150 hover:border-[#B5C4BC]"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect case notes for ${project.name}`}
                className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
              >
                <ProjectMedia project={project} className="aspect-[4/3] w-full" />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5A54]">
                    <span className="font-medium text-[#1E6B52]">{project.featuredLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px]">{project.domain}</span>
                  </div>

                  <h3 className="font-display mt-2 text-xl font-medium tracking-tight text-[#111F1B]">
                    {project.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#4B5A54]">
                    {project.summary}
                  </p>

                  {project.engineeringFocus && (
                    <p className="mt-3 text-xs text-[#64736D]">{project.engineeringFocus}</p>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#ECEFED] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-semibold text-[#111F1B] whitespace-nowrap shrink-0 transition-colors hover:text-[#1E6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
                  >
                    Case notes
                  </button>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E6B52] whitespace-nowrap shrink-0 transition-colors hover:text-[#111F1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
                  >
                    Visit website
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
