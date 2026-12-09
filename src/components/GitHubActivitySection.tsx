import React, { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { PROFILE_META } from '../data/profileData';
import {
  buildContributionCalendar,
  formatContributionDate,
  GITHUB_CONTRIBUTIONS_ENDPOINT,
  type ContributionApiResponse,
  type ContributionDay,
  type NormalizedContributionCalendar,
} from '../utils/githubActivity';
import { Reveal } from './Reveal';

type FetchStatus = 'loading' | 'ready' | 'error';

const LEVEL_STYLES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#ECEEF2] border-[#E2E6EC]',
  1: 'bg-[#DBEAFE] border-[#BFDBFE]',
  2: 'bg-[#93C5FD] border-[#60A5FA]',
  3: 'bg-[#3B82F6] border-[#2563EB]',
  4: 'bg-[#1D4ED8] border-[#1E40AF]',
};

const WEEKDAY_LABELS: readonly { row: number; label: string }[] = [
  { row: 1, label: 'Mon' },
  { row: 3, label: 'Wed' },
  { row: 5, label: 'Fri' },
];

export const GitHubActivitySection: React.FC = () => {
  const [status, setStatus] = useState<FetchStatus>('loading');
  const [calendar, setCalendar] = useState<NormalizedContributionCalendar | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);

  const loadContributions = useCallback(async (signal?: AbortSignal) => {
    setStatus('loading');
    setErrorMessage(null);

    try {
      const response = await fetch(
        GITHUB_CONTRIBUTIONS_ENDPOINT(PROFILE_META.githubHandle),
        {
          headers: { Accept: 'application/json' },
          signal,
        }
      );

      if (!response.ok) {
        throw new Error(`Public contribution endpoint returned HTTP ${response.status}.`);
      }

      const data = (await response.json()) as ContributionApiResponse;
      const normalized = buildContributionCalendar(data);
      setCalendar(normalized);
      setStatus('ready');
    } catch (error) {
      if (signal?.aborted) {
        return;
      }
      setCalendar(null);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to load public GitHub contribution data right now.'
      );
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadContributions(controller.signal);
    return () => controller.abort();
  }, [loadContributions]);

  return (
    <section id="activity" className="py-20 border-t border-[#E5E7EB] scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 space-y-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium text-[#4B5563]">
                GitHub Activity · Public Contributions
              </p>
              <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] [text-wrap:balance]">
                Consistent public commits and project iteration.
              </h2>
            </div>

            <a
              href={PROFILE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4 decoration-[#BFDBFE] hover:decoration-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded-sm"
            >
              @{PROFILE_META.githubHandle} on GitHub
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div
            data-testid="github-activity-card"
            className="bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-7 space-y-5"
          >
            {status === 'loading' && (
              <div
                role="status"
                aria-live="polite"
                className="space-y-4"
                data-testid="github-activity-loading"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="h-4 w-56 rounded bg-[#ECEEF2] animate-pulse" />
                  <div className="h-4 w-32 rounded bg-[#ECEEF2] animate-pulse" />
                </div>
                <div className="h-[118px] w-full rounded-lg bg-[#F3F4F6] animate-pulse" />
                <p className="text-xs text-[#6B7280]">
                  Loading public contribution calendar for @{PROFILE_META.githubHandle}...
                </p>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                data-testid="github-activity-error"
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#111318]">
                    Public GitHub contribution graph is temporarily unavailable.
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    {errorMessage ?? 'Please retry or view the live contribution calendar directly on GitHub.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => void loadContributions()}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#111318] bg-[#F8F9FA] border border-[#D1D5DB] hover:border-[#9CA3AF] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    Retry
                  </button>
                  <a
                    href={PROFILE_META.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    Open GitHub Profile
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            {status === 'ready' && calendar && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
                  <p className="font-medium text-[#111318] tabular-nums">
                    <span className="font-mono font-semibold text-[#1D4ED8]">
                      {calendar.totalLastYear}
                    </span>{' '}
                    public contributions in the last 12 months
                  </p>
                  <p className="font-mono text-xs text-[#6B7280] tabular-nums">
                    {calendar.dateRangeLabel}
                  </p>
                </div>

                <div
                  className="overflow-x-auto pb-1"
                  aria-label={`GitHub contribution calendar for ${PROFILE_META.githubHandle}`}
                >
                  <div className="inline-flex flex-col gap-2 min-w-max">
                    <div className="relative h-4 ml-8" aria-hidden="true">
                      {calendar.monthLabels.map((month) => (
                        <span
                          key={`${month.label}-${month.weekIndex}`}
                          style={{ left: `${month.weekIndex * 15}px` }}
                          className="absolute top-0 text-[11px] font-mono text-[#6B7280] select-none"
                        >
                          {month.label}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-start gap-2">
                      <div
                        className="grid grid-rows-7 gap-[3px] w-6 text-[10px] font-mono text-[#6B7280] select-none"
                        aria-hidden="true"
                      >
                        {Array.from({ length: 7 }).map((_, rowIndex) => {
                          const match = WEEKDAY_LABELS.find((item) => item.row === rowIndex);
                          return (
                            <span
                              key={rowIndex}
                              className="h-[12px] leading-[12px] text-right pr-0.5"
                            >
                              {match?.label ?? ''}
                            </span>
                          );
                        })}
                      </div>

                      <div
                        role="grid"
                        aria-label="Daily GitHub contributions over the last year"
                        className="flex gap-[3px]"
                      >
                        {calendar.weeks.map((week, weekIndex) => (
                          <div key={weekIndex} role="row" className="grid grid-rows-7 gap-[3px]">
                            {week.days.map((day, dayIndex) => {
                              if (!day) {
                                return (
                                  <span
                                    key={`empty-${weekIndex}-${dayIndex}`}
                                    className="w-[12px] h-[12px]"
                                    aria-hidden="true"
                                  />
                                );
                              }

                              const isSelected = selectedDay?.date === day.date;
                              const label = `${day.count} ${
                                day.count === 1 ? 'contribution' : 'contributions'
                              } on ${formatContributionDate(day.date)}`;

                              return (
                                <button
                                  key={day.date}
                                  type="button"
                                  role="gridcell"
                                  aria-label={label}
                                  title={label}
                                  onMouseEnter={() => setSelectedDay(day)}
                                  onFocus={() => setSelectedDay(day)}
                                  onClick={() => setSelectedDay(day)}
                                  className={`w-[12px] h-[12px] rounded-[2.5px] border transition-transform duration-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] ${
                                    LEVEL_STYLES[day.level]
                                  } ${isSelected ? 'scale-125 ring-1 ring-[#1D4ED8]' : 'hover:scale-110'}`}
                                />
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F3F4F6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4B5563]">
                  <p aria-live="polite" className="min-h-[1.25rem] tabular-nums">
                    {selectedDay ? (
                      <>
                        <span className="font-semibold text-[#111318]">
                          {selectedDay.count}{' '}
                          {selectedDay.count === 1 ? 'contribution' : 'contributions'}
                        </span>{' '}
                        on {formatContributionDate(selectedDay.date)}
                      </>
                    ) : (
                      <span>
                        Hover or focus any day cell to inspect exact public contribution counts.
                      </span>
                    )}
                  </p>

                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="text-[11px] text-[#6B7280] mr-1">Less</span>
                    {([0, 1, 2, 3, 4] as const).map((lvl) => (
                      <span
                        key={lvl}
                        className={`w-[11px] h-[11px] rounded-[2px] border ${LEVEL_STYLES[lvl]}`}
                      />
                    ))}
                    <span className="text-[11px] text-[#6B7280] ml-1">More</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
