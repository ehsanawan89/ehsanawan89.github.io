import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onNavigate?: () => void;
}

const NAV_LINKS = [
  { label: 'Featured Work', href: '#featured-work' },
  { label: 'Cover Letter', href: '#cover-letter' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'My Projects', href: '#directory' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    onNavigate?.();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE2DE] bg-[#F7F8F7]/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          onClick={handleLinkClick}
          className="font-display text-xl font-medium tracking-tight text-[#111F1B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6B52]"
        >
          Ehsan Bashir
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3F4E48]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors duration-150 hover:text-[#111F1B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E6B52]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#111F1B] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E6B52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
          >
            Get in Touch
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE2DE] bg-white text-[#111F1B] md:hidden transition-colors hover:bg-[#EEF2EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E6B52]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#DCE2DE] bg-white px-6 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-md px-2 py-2.5 text-sm font-medium text-[#111F1B] transition-colors hover:bg-[#F2F5F3]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#111F1B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E6B52]"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
