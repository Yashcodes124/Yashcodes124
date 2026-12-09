import React from 'react';
import { ENGINEERING_PRINCIPLES } from '../data/profileData';
import { Reveal } from './Reveal';

export const EngineeringApproachSection: React.FC = () => {
  return (
    <section id="approach" className="py-20 border-t border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-12">
        <Reveal>
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-[#4B5563]">
              Engineering Approach · How Systems Are Built
            </p>
            <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
              Practical engineering habits applied across every project.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#E5E7EB]">
          {ENGINEERING_PRINCIPLES.map((principle, idx) => (
            <Reveal key={principle.number} delayMs={idx * 70}>
              <article
                className={`py-7 md:py-8 border-b border-[#E5E7EB] space-y-3 h-full ${
                  idx % 2 === 0 ? 'md:pr-10 md:border-r' : 'md:pl-10'
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                    {principle.number}.
                  </span>
                  <h3 className="font-[var(--font-display)] text-lg font-bold text-[#111318]">
                    {principle.title}
                  </h3>
                </div>
                <p className="text-sm font-medium text-[#374151] leading-relaxed">
                  {principle.summary}
                </p>
                <p className="text-sm text-[#4B5563] leading-[1.65]">
                  {principle.practice}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
