import { Globe, Lock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProjectItem } from '../data/projects';

interface ProjectMediaProps {
  project: ProjectItem;
  className?: string;
  theme?: 'light' | 'dark';
  showChrome?: boolean;
  priority?: boolean;
}

function BrowserFallbackPreview({
  project,
  theme,
}: {
  project: ProjectItem;
  theme: 'light' | 'dark';
}) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-5 text-left ${
        isDark
          ? 'bg-gradient-to-br from-[#14251F] via-[#1B3129] to-[#111F1B] text-[#F4F6F4]'
          : 'bg-gradient-to-br from-[#F2F5F3] via-[#E8EEEA] to-[#DDE5E0] text-[#111F1B]'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`font-mono text-[11px] ${
            isDark ? 'text-[#8DE0BC]' : 'text-[#1E6B52]'
          }`}
        >
          {project.sector}
        </span>
        <span
          className={`font-mono text-[10px] ${
            isDark ? 'text-[#9BB0A7]' : 'text-[#5A6963]'
          }`}
        >
          Live Site
        </span>
      </div>

      <div className="my-auto py-3">
        <p className="font-display text-xl font-medium tracking-tight sm:text-2xl">
          {project.name}
        </p>
        <p
          className={`mt-1 truncate font-mono text-xs ${
            isDark ? 'text-[#A6BBB2]' : 'text-[#4B5A54]'
          }`}
        >
          {project.domain}
        </p>

        {/* Clean architectural wireframe layout accent */}
        <div className="mt-4 grid grid-cols-3 gap-2" aria-hidden="true">
          <div
            className={`col-span-2 h-8 rounded border ${
              isDark
                ? 'border-white/10 bg-white/5'
                : 'border-[#C8D3CD] bg-white/75'
            }`}
          />
          <div
            className={`h-8 rounded border ${
              isDark
                ? 'border-[#6EE7B7]/25 bg-[#6EE7B7]/10'
                : 'border-[#1E6B52]/20 bg-[#1E6B52]/10'
            }`}
          />
        </div>
      </div>

      <p
        className={`text-[11px] ${
          isDark ? 'text-[#9BB0A7]' : 'text-[#5A6963]'
        }`}
      >
        Protected against automated capture · Open live URL to inspect
      </p>
    </div>
  );
}

export function ProjectMedia({
  project,
  className = '',
  theme = 'light',
  showChrome = true,
  priority = false,
}: ProjectMediaProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project.id, project.screenshotPath]);

  const isDark = theme === 'dark';
  const hasScreenshot = Boolean(project.screenshotPath) && !imageError;

  return (
    <div
      className={`flex flex-col overflow-hidden ${
        isDark ? 'bg-[#101D19]' : 'bg-[#EEF2EF]'
      } ${className}`}
    >
      {showChrome && (
        <div
          className={`flex items-center justify-between gap-3 border-b px-3 py-2 ${
            isDark
              ? 'border-white/10 bg-[#12221D] text-[#B8C7C0]'
              : 'border-[#DCE2DE] bg-[#F3F6F4] text-[#4B5A54]'
          }`}
        >
          <div className="flex min-w-0 items-center gap-2">
            {hasScreenshot ? (
              <Lock
                className={`h-3 w-3 shrink-0 ${
                  isDark ? 'text-[#6EE7B7]' : 'text-[#1E6B52]'
                }`}
                aria-hidden="true"
              />
            ) : (
              <Globe className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
            )}
            <span className="truncate font-mono text-[11px]">
              {project.domain}
            </span>
          </div>

          <span
            className={`shrink-0 font-mono text-[10px] ${
              isDark ? 'text-[#849990]' : 'text-[#64736D]'
            }`}
          >
            {project.featured ? 'Featured' : 'Live'}
          </span>
        </div>
      )}

      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {hasScreenshot ? (
          <img
            src={project.screenshotPath}
            alt={`Live website screenshot of ${project.name} (${project.domain})`}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <BrowserFallbackPreview project={project} theme={theme} />
        )}
      </div>
    </div>
  );
}
