import React from 'react';
import { PROFILE_META, SOCIAL_LINKS } from '../data/profileData';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-[var(--font-display)] text-base font-bold text-[#111318]">
            {PROFILE_META.name}
          </p>
          <p className="text-xs text-[#4B5563]">
            {PROFILE_META.roleSummary} · @{PROFILE_META.githubHandle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#4B5563]">
          {SOCIAL_LINKS.filter((item) => item.id !== 'email').map((link) => (
            <a
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#111318] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenContact}
            className="font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
          >
            Contact
          </button>
        </div>
      </div>
    </footer>
  );
};
