import { ArrowUpRight, LayoutGrid, List, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ALL_PROJECTS, ProjectItem, SECTORS } from '../data/projects';
import {
  filterProjects,
  getSectorCounts,
  groupProjectsBySector,
  SectorFilter,
} from '../utils/portfolio';
import { ProjectMedia } from './ProjectMedia';

interface ProjectDirectorySectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: SectorFilter[] = ['All', 'Featured', ...SECTORS];

export function ProjectDirectorySection({ onSelectProject }: ProjectDirectorySectionProps) {
  const [selectedSector, setSelectedSector] = useState<SectorFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const sectorCounts = useMemo(() => getSectorCounts(ALL_PROJECTS), []);
  const filteredProjects = useMemo(
    () => filterProjects(ALL_PROJECTS, selectedSector, searchQuery),
    [selectedSector, searchQuery]
  );
  const groupedProjects = useMemo(
    () => groupProjectsBySector(filteredProjects),
    [filteredProjects]
  );

  const handleReset = () => {
    setSelectedSector('All');
    setSearchQuery('');
  };

  return (
    <section
      id="directory"
      className="scroll-mt-20 border-b border-[#DCE2DE] bg-white py-16 md:py-20 print:hidden"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.04em] text-[#1E6B52]">
              Live Screenshot Gallery
            </p>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight text-[#111F1B] sm:text-4xl">
              My Projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5A54] sm:text-base">
              Visual gallery of live client websites across e-commerce, architecture, business services, health, and travel. Click any screenshot to inspect it up close or open the live site.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="w-full sm:w-72">
              <label htmlFor="project-search" className="sr-only">
                Search projects by name or domain
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64736D]"
                  aria-hidden="true"
                />
                <input
                  id="project-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search client or domain..."
                  className="w-full rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] py-2.5 pl-10 pr-9 text-sm text-[#111F1B] placeholder:text-[#64736D] transition-colors focus:border-[#1E6B52] focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear project search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#64736D] hover:text-[#111F1B]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div
              role="group"
              aria-label="Project gallery layout"
              className="inline-flex shrink-0 items-center self-start rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] p-1 sm:self-auto"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52] ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#111F1B] shadow-xs'
                    : 'text-[#4B5A54] hover:text-[#111F1B]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                Screenshots
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52] ${
                  viewMode === 'list'
                    ? 'bg-white text-[#111F1B] shadow-xs'
                    : 'text-[#4B5A54] hover:text-[#111F1B]'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                Compact
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Sector Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8ECEA] pb-5">
          <div
            role="group"
            aria-label="Filter projects by industry"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = selectedSector === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSector(option)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52] ${
                    isSelected
                      ? 'border-[#111F1B] bg-[#111F1B] text-white'
                      : 'border-[#DCE2DE] bg-[#F7F8F7] text-[#3F4E48] hover:border-[#B5C4BC] hover:text-[#111F1B]'
                  }`}
                >
                  <span>{option}</span>
                  {option !== 'All' && (
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-[#8DE0BC]' : 'text-[#64736D]'
                      }`}
                    >
                      {sectorCounts[option]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs tabular-nums text-[#4B5A54]" aria-live="polite">
            {selectedSector === 'All' && !searchQuery.trim()
              ? 'Showing all sectors'
              : `Showing ${filteredProjects.length} matching ${filteredProjects.length === 1 ? 'project' : 'projects'}`}
          </p>
        </div>

        {/* Grouped Visual Screenshot Grid / Compact List or Empty State */}
        {groupedProjects.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#DCE2DE] bg-[#F7F8F7] px-6 py-12 text-center">
            <p className="font-display text-xl font-medium text-[#111F1B]">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-[#4B5A54]">
              Try clearing your search term or switching back to all industry sectors.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#111F1B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E6B52]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-14">
            {groupedProjects.map((group) => (
              <section key={group.sector} aria-label={group.sector}>
                <div className="flex items-baseline justify-between border-b border-[#111F1B]/15 pb-3">
                  <h3 className="font-display text-xl font-medium text-[#111F1B]">
                    {group.sector}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#64736D]">
                    {group.items.length} {group.items.length === 1 ? 'site' : 'sites'}
                  </span>
                </div>

                {viewMode === 'grid' ? (
                  <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((project) => (
                      <article
                        key={project.id}
                        className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE2DE] bg-[#F7F8F7] transition-colors duration-150 hover:border-[#A7B8B0] hover:bg-white"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          aria-label={`Inspect screenshot of ${project.name}`}
                          className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
                        >
                          <ProjectMedia project={project} />
                        </button>

                        <div className="flex items-center justify-between gap-3 border-t border-[#E6EBE8] bg-white px-4 py-3.5">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onSelectProject(project)}
                                className="truncate text-left text-sm font-semibold text-[#111F1B] underline-offset-4 transition-colors hover:text-[#1E6B52] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
                              >
                                {project.name}
                              </button>
                              {project.featured && (
                                <span className="shrink-0 text-[11px] font-medium text-[#1E6B52]">
                                  · Featured
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 truncate font-mono text-xs text-[#5E6E68]">
                              {project.domain}
                            </p>
                          </div>

                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.name} (${project.domain}) in a new tab`}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE2DE] bg-[#F7F8F7] text-[#3F4E48] transition-colors hover:border-[#1E6B52] hover:bg-[#1E6B52] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
                          >
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <ul className="mt-4 grid grid-cols-1 gap-x-8 md:grid-cols-2">
                    {group.items.map((project) => (
                      <li
                        key={project.id}
                        className="group flex items-center justify-between gap-4 border-b border-[#ECEFED] py-3"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            aria-label={`Preview screenshot of ${project.name}`}
                            className="w-24 shrink-0 overflow-hidden rounded-md border border-[#DCE2DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
                          >
                            <ProjectMedia project={project} showChrome={false} />
                          </button>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onSelectProject(project)}
                                className="truncate text-left text-sm font-semibold text-[#111F1B] underline-offset-4 hover:text-[#1E6B52] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
                              >
                                {project.name}
                              </button>
                              {project.featured && (
                                <span className="shrink-0 text-[11px] font-medium text-[#1E6B52]">
                                  · Featured
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 truncate font-mono text-xs text-[#64736D]">
                              {project.domain}
                            </p>
                          </div>
                        </div>

                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.name} (${project.domain}) in a new tab`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2E7E4] text-[#3F4E48] transition-colors hover:border-[#1E6B52] hover:text-[#1E6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
