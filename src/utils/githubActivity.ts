export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionApiResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

export interface ContributionWeek {
  days: (ContributionDay | null)[];
}

export interface MonthLabel {
  label: string;
  weekIndex: number;
}

export interface NormalizedContributionCalendar {
  totalLastYear: number;
  weeks: ContributionWeek[];
  monthLabels: MonthLabel[];
  dateRangeLabel: string;
  activeDays: number;
}

export const GITHUB_CONTRIBUTIONS_ENDPOINT = (username: string) =>
  `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export function parseIsoDateUtc(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(year, (month || 1) - 1, day || 1));
}

export function formatContributionDate(isoDate: string): string {
  const date = parseIsoDateUtc(isoDate);
  const month = MONTH_NAMES[date.getUTCMonth()];
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  return `${month} ${day}, ${year}`;
}

export function clampContributionLevel(level: unknown): 0 | 1 | 2 | 3 | 4 {
  if (typeof level !== 'number' || Number.isNaN(level)) {
    return 0;
  }
  if (level <= 0) return 0;
  if (level === 1) return 1;
  if (level === 2) return 2;
  if (level === 3) return 3;
  return 4;
}

export function buildContributionCalendar(
  payload: ContributionApiResponse
): NormalizedContributionCalendar {
  if (!payload || !Array.isArray(payload.contributions) || payload.contributions.length === 0) {
    throw new Error('Contribution data is empty or malformed.');
  }

  const sanitized: ContributionDay[] = payload.contributions
    .filter(
      (entry): entry is ContributionDay =>
        Boolean(entry) &&
        typeof entry.date === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(entry.date) &&
        typeof entry.count === 'number' &&
        Number.isFinite(entry.count) &&
        entry.count >= 0
    )
    .map((entry) => ({
      date: entry.date,
      count: entry.count,
      level: clampContributionLevel(entry.level),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (sanitized.length === 0) {
    throw new Error('No valid contribution entries returned.');
  }

  const weeks: ContributionWeek[] = [];
  let currentWeek: (ContributionDay | null)[] = new Array(7).fill(null);

  const firstWeekday = parseIsoDateUtc(sanitized[0].date).getUTCDay();
  let dayCursor = firstWeekday;

  for (const day of sanitized) {
    currentWeek[dayCursor] = day;
    dayCursor += 1;
    if (dayCursor === 7) {
      weeks.push({ days: currentWeek });
      currentWeek = new Array(7).fill(null);
      dayCursor = 0;
    }
  }

  if (dayCursor > 0) {
    weeks.push({ days: currentWeek });
  }

  const monthLabels: MonthLabel[] = [];
  let lastMonth = -1;
  weeks.forEach((week, weekIndex) => {
    const firstValidDay = week.days.find((d): d is ContributionDay => d !== null);
    if (!firstValidDay) {
      return;
    }
    const month = parseIsoDateUtc(firstValidDay.date).getUTCMonth();
    if (month !== lastMonth) {
      const previousLabel = monthLabels[monthLabels.length - 1];
      if (!previousLabel || weekIndex - previousLabel.weekIndex >= 3) {
        monthLabels.push({
          label: MONTH_NAMES[month],
          weekIndex,
        });
      }
      lastMonth = month;
    }
  });

  const computedSum = sanitized.reduce((sum, item) => sum + item.count, 0);
  const totalLastYear =
    typeof payload.total?.lastYear === 'number' && Number.isFinite(payload.total.lastYear)
      ? payload.total.lastYear
      : computedSum;

  const activeDays = sanitized.filter((item) => item.count > 0).length;
  const dateRangeLabel = `${formatContributionDate(sanitized[0].date)} – ${formatContributionDate(
    sanitized[sanitized.length - 1].date
  )}`;

  return {
    totalLastYear,
    weeks,
    monthLabels,
    dateRangeLabel,
    activeDays,
  };
}
