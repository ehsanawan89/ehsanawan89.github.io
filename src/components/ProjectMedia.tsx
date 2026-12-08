import { useState } from 'react';
import { ProjectItem } from '../data/projects';

interface ProjectMediaProps {
  project: ProjectItem;
  className?: string;
}

function LogisticsDiagram({ domain }: { domain: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#15241F] p-6 text-[#F4F6F4]">
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        role="img"
        aria-label={`Architectural logistics route schematic for ${domain}`}
      >
        <defs>
          <pattern id="grid-logistics" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#grid-logistics)" />
        {/* Clean maritime & overland logistics arc */}
        <path
          d="M 52 215 Q 195 75 348 128"
          fill="none"
          stroke="#6EE7B7"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <path
          d="M 52 215 Q 200 185 348 128"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.25"
        />
        {/* Origin and destination nodes */}
        <circle cx="52" cy="215" r="6" fill="#6EE7B7" />
        <circle cx="52" cy="215" r="14" fill="none" stroke="rgba(110,231,183,0.35)" strokeWidth="1.5" />
        <circle cx="348" cy="128" r="6" fill="#F4F6F4" />
        <circle cx="348" cy="128" r="14" fill="none" stroke="rgba(244,246,244,0.3)" strokeWidth="1.5" />
        {/* Architectural vessel silhouette & container blocks */}
        <rect x="148" y="138" width="104" height="44" rx="4" fill="#1D332B" stroke="rgba(255,255,255,0.2)" />
        <rect x="160" y="149" width="24" height="14" rx="1.5" fill="#1E6B52" />
        <rect x="188" y="149" width="24" height="14" rx="1.5" fill="#2A8567" />
        <rect x="216" y="149" width="24" height="14" rx="1.5" fill="#6EE7B7" fillOpacity="0.4" />
        <line x1="158" y1="171" x2="242" y2="171" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
        <text
          x="52"
          y="246"
          fill="rgba(244,246,244,0.65)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          ORIGIN PORT
        </text>
        <text
          x="278"
          y="104"
          fill="rgba(244,246,244,0.65)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          DESTINATION
        </text>
      </svg>
    </div>
  );
}

export function ProjectMedia({ project, className = '' }: ProjectMediaProps) {
  const [imageError, setImageError] = useState(false);

  if (project.id === 'easy-import-auto' || !project.imagePath || imageError) {
    if (project.id === 'easy-import-auto') {
      return (
        <div className={`overflow-hidden bg-[#15241F] ${className}`}>
          <LogisticsDiagram domain={project.domain} />
        </div>
      );
    }

    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#162721] to-[#233B32] p-6 text-center text-[#F4F6F4] ${className}`}
      >
        <div>
          <p className="font-display text-2xl font-medium tracking-tight">{project.name}</p>
          <p className="mt-1 font-mono text-xs text-[#9CC5B3]">{project.domain}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E7ECE9] ${className}`}>
      <img
        src={project.imagePath}
        alt={`${project.name} — ${project.summary ?? project.sector}`}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
