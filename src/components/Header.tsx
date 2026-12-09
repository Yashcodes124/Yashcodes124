import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE_META } from '../data/profileData';

export type NavSectionId = 'work' | 'about' | 'skills' | 'activity' | 'contact';

interface HeaderProps {
  activeSection: NavSectionId | null;
  isHome: boolean;
  onNavigateHome: (sectionId?: NavSectionId) => void;
  onOpenResume: () => void;
}

const NAV_ITEMS: readonly { id: NavSectionId; label: string }[] = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'activity', label: 'Activity' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  isHome,
  onNavigateHome,
  onOpenResume,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: NavSectionId
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={(event) => handleLinkClick(event)}
          className="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
        >
          {PROFILE_META.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(event) => handleLinkClick(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm ${
                  isActive ? 'text-[#111318]' : 'text-[#4B5563] hover:text-[#111318]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[#1D4ED8] transition-[transform,opacity] duration-200 ease-out origin-center ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="min-h-[40px] px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-lg transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-lg text-[#111318] hover:bg-[#ECEEF2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`md:hidden border-b border-[#E5E7EB] bg-white overflow-hidden transition-[max-height,opacity] duration-200 ease-out ${
          mobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 border-b-0 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="max-w-[1200px] mx-auto px-6 py-3 flex flex-col divide-y divide-[#F3F4F6]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={(event) => handleLinkClick(event, item.id)}
                className={`py-3 text-sm font-medium transition-colors flex items-center justify-between ${
                  isActive ? 'text-[#1D4ED8]' : 'text-[#374151] hover:text-[#111318]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="text-[11px] font-mono text-[#1D4ED8]">Current</span>
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
