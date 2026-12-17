"use client";

import { useEffect, useMemo, useState } from "react";

type GithubEvent = { created_at?: string };
type ActivityCell = { date: string; count: number };
function dateKey(date: Date) { return date.toISOString().slice(0, 10); }

export default function GithubActivity() {
  const [events, setEvents] = useState<GithubEvent[]>([]);
  const [error, setError] = useState(false);
  useEffect(() => { const controller = new AbortController(); fetch("https://api.github.com/users/kunal-yelgate/events/public", { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }).then((response) => { if (!response.ok) throw new Error("GitHub activity unavailable"); return response.json() as Promise<GithubEvent[]>; }).then(setEvents).catch((reason: unknown) => { if (reason instanceof Error && reason.name !== "AbortError") setError(true); }); return () => controller.abort(); }, []);
  const cells = useMemo<ActivityCell[]>(() => { const counts = new Map<string, number>(); events.forEach((event) => { if (!event.created_at) return; const key = dateKey(new Date(event.created_at)); counts.set(key, (counts.get(key) ?? 0) + 1); }); const today = new Date(); return Array.from({ length: 84 }, (_, index) => { const date = new Date(today); date.setDate(today.getDate() - (83 - index)); const key = dateKey(date); return { date: key, count: counts.get(key) ?? 0 }; }); }, [events]);
  return <div className="github-activity"><div className="activity-heading"><div><p className="project-type">Live public signal</p><h3>GitHub activity</h3></div><span>{error ? "Unavailable" : events.length ? "Connected" : "Loading"}</span></div><div className="activity-grid" aria-label="GitHub public activity over the last twelve weeks">{cells.map((cell) => <span key={cell.date} className={`activity-cell level-${Math.min(cell.count, 4)}`} title={`${cell.date}: ${cell.count} public event${cell.count === 1 ? "" : "s"}`} />)}</div><div className="activity-key"><span>Less</span><i className="activity-cell level-0" /><i className="activity-cell level-1" /><i className="activity-cell level-2" /><i className="activity-cell level-3" /><i className="activity-cell level-4" /><span>More</span></div><p className="activity-note">This uses GitHub&apos;s public Events API, not private contribution history. It is a recent activity signal and may be rate-limited.</p><details className="activity-readable"><summary>Read activity data</summary><ul>{cells.filter((cell) => cell.count > 0).slice(-12).reverse().map((cell) => <li key={cell.date}>{cell.date}: {cell.count} public event{cell.count === 1 ? "" : "s"}</li>)}</ul></details></div>;
}
