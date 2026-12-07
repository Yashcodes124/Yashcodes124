import React, { useMemo } from 'react';
import { Search, X } from 'lucide-react';
import {
  FOCUS_AREAS,
  STACK_CATEGORIES,
  TECH_STACK,
  type StackCategory,
} from '../data/profileData';
import { filterTechStack, getCategoryCounts } from '../utils/profile';

interface TechStackSectionProps {
  activeCategory: StackCategory;
  searchQuery: string;
  onCategoryChange: (category: StackCategory) => void;
  onSearchChange: (query: string) => void;
  onClearFilters: () => void;
}

export const TechStackSection: React.FC<TechStackSectionProps> = ({
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onClearFilters,
}) => {
  const counts = useMemo(() => getCategoryCounts(TECH_STACK), []);
  const filteredItems = useMemo(
    () => filterTechStack(TECH_STACK, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  const focusLookup = useMemo(() => {
    const map = new Map<string, string>();
    for (const area of FOCUS_AREAS) {
      map.set(area.id, area.title);
    }
    return map;
  }, []);

  const hasFilters = activeCategory !== 'all' || searchQuery.trim().length > 0;

  return (
    <section id="stack" className="py-20 border-t border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-[#4B5563]">
              Technical Capabilities · 18 Tools &amp; Technologies
            </p>
            <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
              Tech Stack
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#4B5563]">
              Every language, framework, database, and deployment platform documented in Yashwanth&apos;s developer profile. Filter by layer or search by role.
            </p>
          </div>

          <div className="w-full lg:w-72">
            <label
              htmlFor="stack-search"
              className="block text-xs font-medium text-[#4B5563] mb-1.5"
            >
              Search technologies
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="stack-search"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="React, Prisma, Docker..."
                className="w-full min-h-[42px] pl-10 pr-10 py-2 text-sm text-[#111318] bg-white border border-[#D1D5DB] rounded-lg placeholder:text-[#6B7280] focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[#6B7280] hover:text-[#111318] rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter tech stack by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ECEEF2] rounded-xl w-fit"
          >
            {STACK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onCategoryChange(category.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-[#111318] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111318]'
                  }`}
                >
                  {category.label}{' '}
                  <span className={isActive ? 'text-[#1D4ED8]' : 'text-[#6B7280]'}>
                    ({counts[category.id]})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-[#4B5563] tabular-nums">
            <span data-testid="stack-count">
              Showing {filteredItems.length} of {TECH_STACK.length} technologies
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded-sm"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div
            data-testid="stack-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredItems.map((item) => {
              const primaryFocus = item.relatedFocusIds[0]
                ? focusLookup.get(item.relatedFocusIds[0])
                : null;

              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between gap-4 hover:border-[#CBD5E1] transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#4B5563]">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.role}</span>
                    </div>
                    <h3 className="font-[var(--font-display)] text-lg font-bold text-[#111318]">
                      {item.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4B5563]">
                      {item.usage}
                    </p>
                  </div>

                  {primaryFocus && (
                    <p className="pt-3 border-t border-[#F3F4F6] text-xs text-[#6B7280]">
                      Focus: <span className="text-[#374151]">{primaryFocus}</span>
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-10 text-center space-y-4">
            <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#111318]">
              No matching technologies found
            </h3>
            <p className="text-sm text-[#4B5563] max-w-md mx-auto">
              No items in the selected category match &ldquo;{searchQuery}&rdquo;. Try clearing your filters to view all {TECH_STACK.length} technologies.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="min-h-[40px] px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
