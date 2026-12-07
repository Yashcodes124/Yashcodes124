import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, FOCUS_AREAS, PROFILE_META } from '../data/profileData';

interface AboutFocusSectionProps {
  onSelectTechQuery: (query: string) => void;
}

export const AboutFocusSection: React.FC<AboutFocusSectionProps> = ({
  onSelectTechQuery,
}) => {
  const [expandedId, setExpandedId] = useState<string>(FOCUS_AREAS[0].id);

  return (
    <section id="about" className="py-20 border-t border-[#E5E7EB]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#4B5563]">
                Background · Engineering Profile
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
                Turning ideas into dependable web products.
              </h2>
            </div>

            <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.id} className="py-5 space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#111318]">
                    {item.label}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#4B5563]">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-sm leading-relaxed text-[#4B5563]">
              <span className="font-semibold text-[#111318]">Guiding principle: </span>
              {PROFILE_META.funFact}
            </p>
          </div>

          <div id="focus" className="lg:col-span-7 space-y-8 scroll-mt-24">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#4B5563]">
                Roadmap · Five Priorities
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
                Current Focus
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#4B5563] max-w-[60ch]">
                Select any engineering track below to inspect details and jump straight to the matching tools in the stack.
              </p>
            </div>

            <div className="divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              {FOCUS_AREAS.map((area) => {
                const isExpanded = expandedId === area.id;
                return (
                  <div key={area.id} className="py-1">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedId(isExpanded ? '' : area.id)
                      }
                      className="w-full py-4 flex items-start justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded-md"
                    >
                      <div className="space-y-1">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-xs font-medium text-[#4B5563] tabular-nums">
                            {area.number}.
                          </span>
                          <span className="font-[var(--font-display)] text-lg font-semibold text-[#111318] group-hover:text-[#1D4ED8] transition-colors">
                            {area.title}
                          </span>
                        </div>
                        <p className="pl-7 text-sm text-[#4B5563]">
                          {area.summary}
                        </p>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4B5563] shrink-0 mt-1 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180 text-[#1D4ED8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <div className="pl-7 pb-5 pr-4 space-y-4">
                        <p className="text-[15px] leading-[1.65] text-[#374151]">
                          {area.details}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#4B5563]">
                          <span className="font-medium text-[#111318]">
                            Related stack:
                          </span>
                          {area.stackHighlights.map((tech) => (
                            <button
                              key={tech}
                              type="button"
                              onClick={() => onSelectTechQuery(tech)}
                              className="inline-flex items-center gap-1 min-h-[32px] font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 decoration-[#BFDBFE] hover:decoration-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded-sm"
                            >
                              {tech}
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
