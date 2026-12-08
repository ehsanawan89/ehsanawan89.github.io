import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { ProjectItem } from '../data/projects';
import { ProjectMedia } from './ProjectMedia';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1512]/70 p-4 backdrop-blur-xs print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#DCE2DE] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#ECEFED] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#4B5A54]">
            <span className="font-medium text-[#1E6B52]">
              {project.featuredLabel ?? project.sector}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{project.domain}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE2DE] text-[#111F1B] transition-colors hover:bg-[#F2F5F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ProjectMedia project={project} className="h-56 w-full sm:h-64" />

        <div className="p-6 sm:p-8">
          <h3
            id="modal-project-title"
            className="font-display text-2xl font-medium tracking-tight text-[#111F1B] sm:text-3xl"
          >
            {project.name}
          </h3>

          {project.engineeringFocus && (
            <p className="mt-1.5 text-xs font-medium text-[#1E6B52]">
              {project.engineeringFocus}
            </p>
          )}

          {project.summary && (
            <p className="mt-4 text-sm leading-relaxed text-[#3F4E48] sm:text-base">
              {project.summary}
            </p>
          )}

          {project.deliverables && project.deliverables.length > 0 && (
            <div className="mt-6 border-t border-[#ECEFED] pt-5">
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

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#ECEFED] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#DCE2DE] px-4 py-2 text-xs font-semibold text-[#111F1B] transition-colors hover:bg-[#F2F5F3]"
            >
              Close
            </button>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#111F1B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E6B52]"
            >
              Visit Live Website
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
