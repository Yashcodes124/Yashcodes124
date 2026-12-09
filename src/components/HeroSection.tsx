import React, { useState } from 'react';
import { ArrowRight, Code2, FileText } from 'lucide-react';
import { PROFILE_META, PROJECTS } from '../data/profileData';
import heroWorkspaceImg from '../assets/images/hero_workspace_studio_1796661334827.jpg';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-1">
            <div className="space-y-5">
              <div
                className="animate-hero-enter flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-[#4B5563]"
                style={{ animationDelay: '0ms' }}
              >
                <span className="font-semibold text-[#111318]">
                  {PROFILE_META.roleTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span>Full-Stack &amp; Backend Development</span>
                <span aria-hidden="true">·</span>
                <span>CS Engineering Student</span>
              </div>

              <h1
                className="animate-hero-enter font-[var(--font-display)] text-[clamp(2.2rem,3.6vw,3.35rem)] leading-[1.08] tracking-tight font-bold text-[#111318] [text-wrap:balance]"
                style={{ animationDelay: '70ms' }}
              >
                {PROFILE_META.headline}
              </h1>

              <p
                className="animate-hero-enter text-[16px] leading-[1.65] text-[#4B5563] max-w-[56ch]"
                style={{ animationDelay: '140ms' }}
              >
                {PROFILE_META.lead}
              </p>
            </div>

            <div
              className="animate-hero-enter flex flex-wrap items-center gap-4 pt-2"
              style={{ animationDelay: '210ms' }}
            >
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-lg transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                Selected Work
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#111318] bg-white border border-[#D1D5DB] hover:border-[#9CA3AF] hover:bg-[#F3F4F6]/60 active:scale-[0.99] rounded-lg transition-[border-color,background-color,transform] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <FileText className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
                Resume
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 animate-hero-visual">
            <div className="group relative w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#ECEEF2]">
              {!imageError ? (
                <img
                  src={heroWorkspaceImg}
                  alt="Minimalist daylight developer workspace with laptop, engineering notebook, and desk architecture"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center bg-[#EEF0F4] text-[#4B5563]">
                  <Code2 className="w-8 h-8 text-[#1D4ED8]" aria-hidden="true" />
                  <p className="font-[var(--font-display)] text-lg font-semibold text-[#111318]">
                    {PROFILE_META.name} · {PROFILE_META.roleTitle}
                  </p>
                  <p className="text-sm text-[#4B5563]">
                    React.js · TypeScript · Node.js · PostgreSQL
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          className="animate-hero-enter mt-12 pt-8 border-t border-[#E5E7EB] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6"
          style={{ animationDelay: '260ms' }}
        >
          <div className="space-y-1">
            <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] tabular-nums">
              0{PROJECTS.length}
            </p>
            <p className="text-sm font-medium text-[#111318]">Featured Systems</p>
            <p className="text-xs text-[#4B5563]">TrueHire and FocusFlow full-stack apps</p>
          </div>

          <div className="space-y-1">
            <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]">
              Full-Stack
            </p>
            <p className="text-sm font-medium text-[#111318]">Primary Focus</p>
            <p className="text-xs text-[#4B5563]">React.js, TypeScript, Node.js &amp; PostgreSQL</p>
          </div>

          <div className="space-y-1">
            <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]">
              Bengaluru
            </p>
            <p className="text-sm font-medium text-[#111318]">Location</p>
            <p className="text-xs text-[#4B5563]">Karnataka, India</p>
          </div>

          <div className="space-y-1">
            <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1D4ED8]">
              8th Sem
            </p>
            <p className="text-sm font-medium text-[#111318]">Internship Target</p>
            <p className="text-xs text-[#4B5563]">Full-Stack, Backend, Web &amp; SWE roles</p>
          </div>
        </div>
      </div>
    </section>
  );
};
