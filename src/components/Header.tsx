import React from 'react';
import { PROFILE_META } from '../data/profileData';

interface HeaderProps {
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#focus', label: 'Focus' },
  { href: '#stack', label: 'Stack' },
  { href: '#readme', label: 'README' },
] as const;

export const Header: React.FC<HeaderProps> = ({ onOpenContact }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-[var(--font-display)] text-lg font-bold tracking-tight text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
        >
          {PROFILE_META.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 text-[#4B5563] hover:text-[#111318] hover:underline underline-offset-4 decoration-[#CBD5E1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="min-h-[40px] px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </header>
  );
};
