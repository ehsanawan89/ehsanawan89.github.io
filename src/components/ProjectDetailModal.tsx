import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { ALL_PROJECTS, ProjectItem } from '../data/projects';
import { getAdjacentProjects, getProjectDescription } from '../utils/portfolio';
import { ProjectMedia } from './ProjectMedia';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onSelectProject: (project: ProjectItem) => void;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onSelectProject,
  onClose,
}: ProjectDetailModalProps) {
  const adjacent = project
    ? getAdjacentProjects(ALL_PROJECTS, project.id)
    : { previous: null, next: null };

  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && adjacent.previous) {
        onSelectProject(adjacent.previous);
      } else if (event.key === 'ArrowRight' && adjacent.next) {
        onSelectProject(adjacent.next);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, adjacent.previous, adjacent.next, onSelectProject, onClose]);

  if (!project) {
    return null;
  }

  const description = getProjectDescription(project);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1512]/75 p-4 backdrop-blur-xs print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#DCE2DE] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#ECEFED] px-5 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 text-xs text-[#4B5A54]">
            <span className="font-medium text-[#1E6B52]">
              {project.featuredLabel ?? project.sector}
            </span>
            {project.featuredLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.sector}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {adjacent.previous && (
              <button
                type="button"
                onClick={() => onSelectProject(adjacent.previous!)}
                aria-label={`Previous project: ${adjacent.previous.name}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE2DE] text-[#111F1B] transition-colors hover:bg-[#F2F5F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {adjacent.next && (
              <button
                type="button"
                onClick={() => onSelectProject(adjacent.next!)}
                aria-label={`Next project: ${adjacent.next.name}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE2DE] text-[#111F1B] transition-colors hover:bg-[#F2F5F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE2DE] text-[#111F1B] transition-colors hover:bg-[#F2F5F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ProjectMedia project={project} priority className="w-full" />

        <div className="p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <h3
                id="modal-project-title"
                className="font-display text-2xl font-medium tracking-tight text-[#111F1B] sm:text-3xl"
              >
                {project.name}
              </h3>

              <p className="mt-1.5 text-xs font-medium text-[#1E6B52]">
                {project.engineeringFocus ?? `${project.sector} · Production WordPress Build`}
              </p>
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#111F1B] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
            >
              Visit Live Website
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#3F4E48] sm:text-base">
            {description}
          </p>

          {project.deliverables && project.deliverables.length > 0 && (
            <div className="mt-5 border-t border-[#ECEFED] pt-5">
              <p className="text-xs font-semibold tracking-[0.03em] text-[#111F1B]">
                Architecture &amp; Delivery Highlights
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#3F4E48]">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E6B52]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#ECEFED] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#DCE2DE] px-4 py-2 text-xs font-semibold text-[#111F1B] transition-colors hover:bg-[#F2F5F3]"
            >
              Close
            </button>

            <div className="flex items-center gap-2 text-xs text-[#64736D]">
              {adjacent.previous && (
                <button
                  type="button"
                  onClick={() => onSelectProject(adjacent.previous!)}
                  className="rounded-md px-2.5 py-1.5 font-medium text-[#3F4E48] transition-colors hover:bg-[#F2F5F3] hover:text-[#111F1B]"
                >
                  Prev: {adjacent.previous.name}
                </button>
              )}
              {adjacent.next && (
                <button
                  type="button"
                  onClick={() => onSelectProject(adjacent.next!)}
                  className="rounded-md px-2.5 py-1.5 font-medium text-[#3F4E48] transition-colors hover:bg-[#F2F5F3] hover:text-[#111F1B]"
                >
                  Next: {adjacent.next.name}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
