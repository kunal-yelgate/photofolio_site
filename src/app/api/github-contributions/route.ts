import { NextResponse } from "next/server";

type ContributionDay = {
  date: string;
  count: number;
};

const USERNAME = "kunal-yelgate";
const DAY_IN_MS = 24 * 60 * 60 * 1000;

export const revalidate = 3600;

async function fetchYearContributions(year: number): Promise<Map<string, number>> {
  const response = await fetch(
    `https://github.com/users/${USERNAME}/contributions?to=${year}-12-31`,
    {
      headers: {
        Accept: "text/html",
        "User-Agent": "KunalYelgatePortfolio/1.0",
      },
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub contribution data request failed with status ${response.status}`);
  }

  const html = await response.text();
  const contributions = new Map<string, number>();
  const dayPattern =
    /<td\b(?=[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})")(?=[^>]*\bdata-level="\d+")[^>]*><\/td>\s*<tool-tip\b[^>]*>([\s\S]*?)<\/tool-tip>/g;

  for (const match of html.matchAll(dayPattern)) {
    const [, date, tooltip] = match;
    const countMatch = tooltip.match(/([\d,]+)\s+contributions?/i);
    const count = countMatch ? Number(countMatch[1].replaceAll(",", "")) : 0;
    contributions.set(date, count);
  }

  if (contributions.size < 350) {
    throw new Error(`GitHub returned incomplete contribution data for ${year}`);
  }

  return contributions;
}

function getLongestStreak(days: ContributionDay[]) {
  let longest = 0;
  let current = 0;

  for (const day of days) {
    current = day.count > 0 ? current + 1 : 0;
    longest = Math.max(longest, current);
  }

  return longest;
}

export async function GET() {
  const today = new Date();
  const endTime = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  const startTime = endTime - 364 * DAY_IN_MS;
  const currentYear = today.getUTCFullYear();
  const years = [...new Set([new Date(startTime).getUTCFullYear(), currentYear])];
  const yearData = await Promise.all(years.map(fetchYearContributions));
  const counts = new Map(yearData.flatMap((year) => [...year.entries()]));

  const days = Array.from({ length: 365 }, (_, index): ContributionDay => {
    const date = new Date(startTime + index * DAY_IN_MS).toISOString().slice(0, 10);
    return { date, count: counts.get(date) ?? 0 };
  });
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const busiestDay = days.reduce<ContributionDay>(
    (busiest, day) => day.count > busiest.count ? day : busiest,
    { date: days[0].date, count: 0 },
  );

  return NextResponse.json({
    from: days[0].date,
    to: days[days.length - 1].date,
    total,
    activeDays: days.filter((day) => day.count > 0).length,
    longestStreak: getLongestStreak(days),
    busiestDay,
    days,
  });
}
