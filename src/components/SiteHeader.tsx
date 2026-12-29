import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageId =
  | 'home'
  | 'timeline'
  | 'differences'
  | 'scenarios'
  | 'glossary'
  | 'sources';

interface SiteHeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onStartWalkthrough: () => void;
}

const NAV_LINKS: { page: PageId; label: string }[] = [
  { page: 'timeline', label: '1. Timeline' },
  { page: 'differences', label: '2. Differences' },
  { page: 'scenarios', label: '3. Scenarios' },
  { page: 'glossary', label: 'Glossary' },
  { page: 'sources', label: 'Sources' },
];

export function SiteHeader({
  activePage,
  onNavigate,
  onStartWalkthrough,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleNav = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  // Close mobile navigation with Escape and return focus to toggle button
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D9D3C7] bg-[#F8F6F1]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Brand wordmark returning to Home overview */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          aria-current={activePage === 'home' ? 'page' : undefined}
          className="font-display text-base leading-tight font-semibold tracking-tight text-[#1C1917] sm:text-lg lg:whitespace-nowrap lg:shrink-0 hover:text-[#1E3A8A] transition-colors"
        >
          Educational Access Through Time
        </a>

        {/* Zone 2: Concise single-line page navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5">
          {NAV_LINKS.map((link) => {
            const isCurrent = activePage === link.page;
            return (
              <a
                key={link.page}
                href={`#${link.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.page);
                }}
                aria-current={isCurrent ? 'page' : undefined}
                className={`border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isCurrent
                    ? 'border-[#1E3A8A] text-[#1E3A8A] font-semibold'
                    : 'border-transparent text-[#524C44] hover:border-[#D9D3C7] hover:text-[#1C1917]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              if (activePage === 'home') {
                onStartWalkthrough();
              } else {
                onNavigate('home');
              }
            }}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#1E3A8A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#172554] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {activePage === 'home' ? 'Start Step 1' : 'Module Home'}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#D9D3C7] bg-white text-[#1C1917] hover:bg-[#EFECE4] lg:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#D9D3C7] bg-[#FFFFFF] px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('home');
                }}
                aria-current={activePage === 'home' ? 'page' : undefined}
                className={`flex min-h-[44px] items-center rounded-md px-3 text-base font-medium transition-colors ${
                  activePage === 'home'
                    ? 'bg-[#EFF6FF] text-[#1E3A8A] font-semibold'
                    : 'text-[#1C1917] hover:bg-[#EFECE4]'
                }`}
              >
                Overview (Home)
              </a>
            </li>
            {NAV_LINKS.map((link) => {
              const isCurrent = activePage === link.page;
              return (
                <li key={link.page}>
                  <a
                    href={`#${link.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.page);
                    }}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-md px-3 text-base font-medium transition-colors ${
                      isCurrent
                        ? 'bg-[#EFF6FF] text-[#1E3A8A] font-semibold'
                        : 'text-[#1C1917] hover:bg-[#EFECE4]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onStartWalkthrough();
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1E3A8A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#172554] transition-colors cursor-pointer"
              >
                Start Step 1: 1964
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
