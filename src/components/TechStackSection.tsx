import React, { useMemo } from 'react';
import { SKILL_GROUPS, type SkillGroupId } from '../data/profileData';
import { countTotalSkills, filterSkillGroups } from '../utils/profile';
import { Reveal } from './Reveal';

interface TechStackSectionProps {
  activeGroup: 'all' | SkillGroupId;
  onGroupChange: (group: 'all' | SkillGroupId) => void;
}

const FILTER_TABS: readonly { id: 'all' | SkillGroupId; label: string }[] = [
  { id: 'all', label: 'All Groups' },
  { id: 'project-experience', label: 'Project Experience' },
  { id: 'project-specific', label: 'Project-Specific' },
  { id: 'academic-foundation', label: 'Academic' },
  { id: 'currently-learning', label: 'Learning' },
  { id: 'tools', label: 'Tools' },
];

export const TechStackSection: React.FC<TechStackSectionProps> = ({
  activeGroup,
  onGroupChange,
}) => {
  const totalSkills = useMemo(() => countTotalSkills(SKILL_GROUPS), []);
  const visibleGroups = useMemo(
    () => filterSkillGroups(SKILL_GROUPS, activeGroup, ''),
    [activeGroup]
  );

  return (
    <section id="skills" className="py-20 border-t border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium text-[#4B5563]">
                Technical Skills · Provenance &amp; Scope
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
                Technologies organized by how they are used.
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#4B5563]">
                Grouped clearly to separate hands-on project stacks, repository-specific tools, core CS coursework, and technologies currently being studied.
              </p>
            </div>

            <p className="text-xs font-mono text-[#6B7280] tabular-nums shrink-0">
              {totalSkills} verified entries across {SKILL_GROUPS.length} groups
            </p>
          </div>
        </Reveal>

        <div
          role="group"
          aria-label="Filter technical skills by provenance group"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEEF2] rounded-xl w-fit max-w-full"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeGroup === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onGroupChange(tab.id)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-[background-color,color,box-shadow] duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                  isActive
                    ? 'bg-white text-[#111318] shadow-xs'
                    : 'text-[#4B5563] hover:text-[#111318]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          data-testid="skills-groups-grid"
          className={`grid grid-cols-1 ${
            visibleGroups.length === 1 ? 'lg:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
          } gap-5`}
        >
          {visibleGroups.map((group, idx) => (
            <Reveal
              key={group.id}
              delayMs={idx * 60}
              className={
                group.id === 'project-experience' && visibleGroups.length > 1
                  ? 'md:col-span-2'
                  : ''
              }
            >
              <article className="h-full bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-[#CBD5E1] transition-colors duration-150">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-[var(--font-display)] text-base sm:text-lg font-bold text-[#111318]">
                      {group.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4B5563]">{group.subtitle}</p>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="inline-flex items-baseline gap-2 px-3 py-1.5 bg-[#F8F9FA] border border-[#E5E7EB] rounded-md text-xs sm:text-sm"
                      >
                        <span className="font-medium text-[#111318]">{item.name}</span>
                        {item.provenance && (
                          <span className="font-mono text-[11px] text-[#4B5563]">
                            {item.provenance}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {group.note && (
                  <p className="pt-3 border-t border-[#F3F4F6] text-xs text-[#6B7280]">
                    {group.note}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
