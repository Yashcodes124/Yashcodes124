import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE_META, SOCIAL_LINKS } from '../data/profileData';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_META.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="py-20 border-t border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium text-[#4B5563]">
                Contact · 8th-Semester Internships
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
                Open to software development internship conversations.
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#4B5563] max-w-[54ch]">
                {PROFILE_META.availabilitySummary} Reach out directly by email or connect via GitHub and LinkedIn.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${PROFILE_META.email}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-lg transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#111318] bg-white border border-[#D1D5DB] hover:border-[#9CA3AF] hover:bg-[#F3F4F6]/60 active:scale-[0.99] rounded-lg transition-[border-color,background-color,transform] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <FileText className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
                  View Resume
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#F3F4F6]">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-xs font-medium text-[#6B7280]">Direct Email</p>
                  <p className="font-mono text-sm font-medium text-[#111318] truncate">
                    {PROFILE_META.email}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#111318] bg-[#F8F9FA] border border-[#D1D5DB] hover:border-[#9CA3AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#4B5563]" aria-hidden="true" />
                      Copy address
                    </>
                  )}
                </button>
              </div>

              <div className="divide-y divide-[#F3F4F6]">
                {SOCIAL_LINKS.filter((item) => item.id !== 'email').map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded-sm"
                  >
                    <span className="font-medium text-[#111318] group-hover:text-[#1D4ED8] transition-colors">
                      {link.label}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4B5563] group-hover:text-[#1D4ED8] transition-colors truncate">
                      {link.handle}
                      <ArrowUpRight
                        className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                ))}
                <div className="pt-3.5 flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-[#111318]">Location</span>
                  <span className="text-xs text-[#4B5563]">{PROFILE_META.location}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
