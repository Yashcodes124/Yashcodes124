import React, { useEffect, useState } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { HERO_STATEMENTS, PROFILE_META, TECH_STACK, FOCUS_AREAS } from '../data/profileData';
import heroWorkspaceImg from '../assets/images/hero_workspace_studio_1796661334827.jpg';

export const HeroSection: React.FC = () => {
  const [statementIndex, setStatementIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setStatementIndex((prev) => (prev + 1) % HERO_STATEMENTS.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-1">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-[#4B5563]">
                <span>{PROFILE_META.discipline}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE_META.roleSummary}</span>
                <span className="hidden sm:inline" aria-hidden="true">·</span>
                <span className="font-mono text-[#111318] w-full sm:w-auto">
                  @{PROFILE_META.githubHandle}
                </span>
              </div>

              <h1 className="font-[var(--font-display)] text-[clamp(2.25rem,3.6vw,3.45rem)] leading-[1.08] tracking-tight font-bold text-[#111318] [text-wrap:balance]">
                {PROFILE_META.headline}
              </h1>

              <p
                aria-live="polite"
                className="font-mono text-sm font-medium text-[#1D4ED8] min-h-[1.5rem]"
              >
                {HERO_STATEMENTS[statementIndex]}
              </p>

              <p className="text-[16px] leading-[1.65] text-[#4B5563] max-w-[56ch]">
                {PROFILE_META.lead}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="#stack"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                Explore Tech Stack
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#readme"
                className="inline-flex items-center gap-1.5 min-h-[44px] py-2 text-sm font-medium text-[#111318] hover:text-[#1D4ED8] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
              >
                Inspect README.md
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[320px] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-[#ECEEF2]">
              {!imageError ? (
                <img
                  src={heroWorkspaceImg}
                  alt="Minimalist daylight developer desk with laptop running code editor, architecture notebook, and coffee cup"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 text-center bg-[#EEF0F4] text-[#4B5563]">
                  <Code2 className="w-8 h-8 text-[#1D4ED8]" aria-hidden="true" />
                  <p className="font-[var(--font-display)] text-lg font-semibold text-[#111318]">
                    {PROFILE_META.name} · {PROFILE_META.roleSummary}
                  </p>
                  <p className="text-sm text-[#4B5563]">
                    React · TypeScript · Node.js · PostgreSQL
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E5E7EB] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          <div className="space-y-1">
            <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] tabular-nums">
              {TECH_STACK.length}
            </p>
            <p className="text-sm font-medium text-[#111318]">Core Technologies</p>
            <p className="text-xs text-[#4B5563]">React, TypeScript, Node.js, SQL &amp; Cloud</p>
          </div>

          <div className="space-y-1">
            <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] tabular-nums">
              0{FOCUS_AREAS.length}
            </p>
            <p className="text-sm font-medium text-[#111318]">Active Focus Areas</p>
            <p className="text-xs text-[#4B5563]">Full stack delivery to backend systems</p>
          </div>

          <div className="space-y-1">
            <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]">
              Java
            </p>
            <p className="text-sm font-medium text-[#111318]">DSA &amp; Algorithms</p>
            <p className="text-xs text-[#4B5563]">Consistent daily problem-solving practice</p>
          </div>

          <div className="space-y-1">
            <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#1D4ED8]">
              Open
            </p>
            <p className="text-sm font-medium text-[#111318]">SWE Internships</p>
            <p className="text-xs text-[#4B5563]">Seeking software engineering roles</p>
          </div>
        </div>
      </div>
    </section>
  );
};
