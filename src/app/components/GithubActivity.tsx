"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { FiBox, FiGrid } from "react-icons/fi";
import * as THREE from "three";

type ContributionDay = {
  date: string;
  count: number;
};

type ContributionData = {
  from: string;
  to: string;
  total: number;
  activeDays: number;
  longestStreak: number;
  busiestDay: ContributionDay;
  days: ContributionDay[];
};

type CalendarCell = {
  day: ContributionDay | null;
  week: number;
  weekday: number;
};

type MonthMarker = {
  key: string;
  label: string;
  week: number;
};

type BarInstance = {
  day: ContributionDay | null;
  x: number;
  z: number;
  height: number;
  color: string;
};

type HoveredDay = {
  day: ContributionDay;
  x: number;
  y: number;
};

const BAR_WIDTH = 0.19;
const BAR_DEPTH = 0.23;
const WEEK_GAP = 0.24;
const DAY_GAP = 0.32;
const BAR_STAGGER = 0.0009;
const BAR_RISE_DURATION = 0.72;
const GREEN_LEVELS = ["#063b26", "#087443", "#0c9b50", "#22c55e", "#69f08c"];

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function createCalendar(days: ContributionDay[]) {
  const firstDay = new Date(`${days[0].date}T00:00:00Z`);
  const leadingDays = firstDay.getUTCDay();
  const paddedDays: Array<ContributionDay | null> = [
    ...Array.from({ length: leadingDays }, () => null),
    ...days,
  ];

  while (paddedDays.length % 7 !== 0) paddedDays.push(null);

  const cells = paddedDays.map((day, index): CalendarCell => ({
    day,
    week: Math.floor(index / 7),
    weekday: index % 7,
  }));
  const months: MonthMarker[] = [];
  let previousMonth = "";

  paddedDays.forEach((day, index) => {
    if (!day) return;
    const key = day.date.slice(0, 7);
    if (key === previousMonth) return;

    months.push({
      key,
      label: new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" })
        .format(new Date(`${day.date}T00:00:00Z`)),
      week: Math.floor(index / 7),
    });
    previousMonth = key;
  });

  return { cells, months, weekCount: paddedDays.length / 7 };
}

function contributionColor(count: number, maximum: number) {
  if (count === 0) return GREEN_LEVELS[0];
  const ratio = count / maximum;
  if (ratio < 0.2) return GREEN_LEVELS[1];
  if (ratio < 0.4) return GREEN_LEVELS[2];
  if (ratio < 0.7) return GREEN_LEVELS[3];
  return GREEN_LEVELS[4];
}

function ContributionBars({
  days,
  reducedMotion,
  onHover,
}: {
  days: ContributionDay[];
  reducedMotion: boolean;
  onHover: (day: ContributionDay | null, point?: { x: number; y: number }) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const instances = useRef<THREE.InstancedMesh>(null);
  const animationStart = useRef<number | null>(null);
  const animationComplete = useRef(false);
  const transform = useMemo(() => new THREE.Object3D(), []);
  const { size } = useThree();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const calendar = useMemo(() => createCalendar(days), [days]);
  const bars = useMemo<BarInstance[]>(() => {
    const maxCount = Math.max(1, ...days.map(({ count }) => count));
    const halfWidth = ((calendar.weekCount - 1) * WEEK_GAP) / 2;
    const halfDepth = (6 * DAY_GAP) / 2;

    return calendar.cells.map(({ day, week, weekday }) => {
      const count = day?.count ?? 0;
      return {
        day,
        x: week * WEEK_GAP - halfWidth,
        z: weekday * DAY_GAP - halfDepth,
        height: count === 0 ? 0.035 : 0.09 + Math.sqrt(count / maxCount) * 1.35,
        color: contributionColor(count, maxCount),
      };
    });
  }, [calendar, days]);

  useLayoutEffect(() => {
    if (group.current && size.height > 0) {
      group.current.scale.set(
        clamp(size.width / (size.height * 2.65), 0.38, 1),
        1.3,
        1.4,
      );
    }
  }, [size.height, size.width]);

  useLayoutEffect(() => {
    const mesh = instances.current;
    if (!mesh) return;

    bars.forEach((bar, index) => {
      const initialHeight = reducedMotion ? bar.height : 0.01;
      transform.position.set(bar.x, initialHeight / 2, bar.z);
      transform.scale.set(BAR_WIDTH, initialHeight, BAR_DEPTH);
      transform.updateMatrix();
      mesh.setMatrixAt(index, transform.matrix);
      mesh.setColorAt(index, new THREE.Color(bar.color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.frustumCulled = false;
    animationStart.current = null;
    animationComplete.current = reducedMotion;
  }, [bars, reducedMotion, transform]);

  useFrame(({ clock }) => {
    if (group.current && !reducedMotion) {
      group.current.rotation.y = Math.sin(clock.elapsedTime * 0.22) * 0.06;
    }

    const mesh = instances.current;
    if (!mesh || animationComplete.current || reducedMotion) return;
    if (animationStart.current === null) animationStart.current = clock.elapsedTime;
    const elapsed = clock.elapsedTime - animationStart.current;
    bars.forEach((bar, index) => {
      const progress = clamp((elapsed - index * BAR_STAGGER) / BAR_RISE_DURATION, 0, 1);
      const eased = 1 - (1 - progress) ** 4;
      const height = bar.height * eased;
      transform.position.set(bar.x, height / 2, bar.z);
      transform.scale.set(BAR_WIDTH, height, BAR_DEPTH);
      transform.updateMatrix();
      mesh.setMatrixAt(index, transform.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (elapsed >= bars.length * BAR_STAGGER + BAR_RISE_DURATION) {
      animationComplete.current = true;
    }
  });

  const hoveredBar = hoveredIndex === null ? null : bars[hoveredIndex];

  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 9, 7]} intensity={2.2} castShadow />
      <pointLight position={[-5, 3, -4]} color="#18a957" intensity={1.4} />
      <group ref={group} position={[0, 0.12, 0]}>
        <mesh
          position={[0, -0.035, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[calendar.weekCount * WEEK_GAP + 0.22, 2.45]} />
          <meshStandardMaterial color="#07130d" roughness={0.88} metalness={0.08} />
        </mesh>
        <instancedMesh
          ref={instances}
          args={[undefined, undefined, bars.length]}
          castShadow
          receiveShadow
          frustumCulled={false}
          onPointerMove={(event) => {
            const index = event.instanceId;
            if (index === undefined) return;
            setHoveredIndex((current) => current === index ? current : index);
            const day = bars[index]?.day ?? null;
            onHover(day, { x: event.nativeEvent.offsetX, y: event.nativeEvent.offsetY });
          }}
          onPointerOut={() => {
            setHoveredIndex(null);
            onHover(null);
          }}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial roughness={0.48} metalness={0.14} />
        </instancedMesh>
        {hoveredBar?.day && (
          <mesh
            position={[hoveredBar.x, hoveredBar.height / 2 + 0.12, hoveredBar.z]}
            scale={[BAR_WIDTH * 1.45, hoveredBar.height + 0.24, BAR_DEPTH * 1.45]}
          >
            <boxGeometry />
            <meshBasicMaterial color="#d5ffe2" wireframe transparent opacity={0.75} />
          </mesh>
        )}
      </group>
    </>
  );
}

function formatDay(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function GithubActivity() {
  const [data, setData] = useState<ContributionData | null>(null);
  const [error, setError] = useState(false);
  const [mode, setMode] = useState<"3d" | "grid">("3d");
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hovered, setHovered] = useState<HoveredDay | null>(null);
  const container = useRef<HTMLDivElement>(null);
  const chartFrame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/github-contributions", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load GitHub contributions");
        return response.json() as Promise<ContributionData>;
      })
      .then(setData)
      .catch((reason: unknown) => {
        if (reason instanceof Error && reason.name !== "AbortError") setError(true);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.01,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const calendar = useMemo(() => data ? createCalendar(data.days) : null, [data]);
  const maxContributionCount = useMemo(
    () => Math.max(1, ...(data?.days.map((day) => day.count) ?? [0])),
    [data],
  );
  const handleHover = useCallback((
    day: ContributionDay | null,
    point?: { x: number; y: number },
  ) => {
    if (!day || !point || !chartFrame.current) {
      setHovered(null);
      return;
    }
    const frame = chartFrame.current;
    setHovered({
      day,
      x: clamp(point.x + 12, 8, frame.clientWidth - 180),
      y: clamp(point.y + 12, 8, frame.clientHeight - 58),
    });
  }, []);

  return (
    <div ref={container} className="github-activity">
      {data && (
        <>
          <div className="activity-overview">
            <div className="activity-total">
              <strong>{data.total.toLocaleString("en-US")}</strong>
              <span>contributions in the last year</span>
            </div>
            <p className="activity-busiest">
              Busiest on <strong>{formatDay(data.busiestDay.date)}</strong> with{" "}
              <strong>{data.busiestDay.count}</strong> in a day
            </p>
            <div className="activity-stats" aria-label="Contribution statistics">
              <span><strong>{data.activeDays}</strong> ACTIVE DAYS</span>
              <span><strong>{data.longestStreak}</strong> DAY BEST STREAK</span>
              <span><strong>{data.busiestDay.count}</strong> DAILY PEAK</span>
            </div>
          </div>
          <div className="activity-controls" role="group" aria-label="Contribution graph view">
            <button
              type="button"
              aria-pressed={mode === "grid"}
              aria-label="Show contribution grid"
              title="Grid view"
              onClick={() => {
                setHovered(null);
                setMode("grid");
              }}
            >
              <FiGrid aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-pressed={mode === "3d"}
              aria-label="Show 3D contribution graph"
              title="3D view"
              onClick={() => {
                setHovered(null);
                setMode("3d");
              }}
            >
              <FiBox aria-hidden="true" />
            </button>
          </div>
          <div ref={chartFrame} className={`activity-chart-frame is-${mode}`}>
            {mode === "3d" ? (
              <Canvas
                dpr={[1, 1.75]}
                camera={{ position: [0, 6.8, 8.5], fov: 30 }}
                frameloop={visible && !reducedMotion ? "always" : visible ? "demand" : "never"}
                shadows
                fallback={<div className="activity-webgl-fallback">3D view unavailable — switch to Grid.</div>}
              >
                <color attach="background" args={["#090b0a"]} />
                <ContributionBars
                  days={data.days}
                  reducedMotion={reducedMotion}
                  onHover={handleHover}
                />
              </Canvas>
            ) : (
              <div
                className="activity-grid"
                role="img"
                aria-label={`Daily GitHub contributions from ${formatDay(data.from)} to ${formatDay(data.to)}`}
                style={{ gridTemplateColumns: `repeat(${calendar?.weekCount ?? 53}, minmax(0, 1fr))` }}
              >
                {calendar?.cells.map((cell, index) => {
                  const count = cell.day?.count ?? 0;
                  const level = count === 0 ? 0 : Math.min(4, Math.ceil((count / maxContributionCount) * 4));
                  return (
                    <span
                      key={cell.day?.date ?? `empty-${index}`}
                      className={`activity-cell level-${level}`}
                      style={{ gridColumn: cell.week + 1, gridRow: cell.weekday + 1 }}
                      title={cell.day ? `${cell.day.date}: ${count} contributions` : undefined}
                    />
                  );
                })}
              </div>
            )}
            {hovered && mode === "3d" && (
              <div className="activity-tooltip" style={{ left: hovered.x, top: hovered.y }}>
                <strong>{hovered.day.count} contributions</strong>
                <span>on {formatDay(hovered.day.date)}</span>
              </div>
            )}
          </div>
          <div
            className="activity-month-axis"
            style={{ gridTemplateColumns: `repeat(${calendar?.weekCount ?? 53}, minmax(0, 1fr))` }}
            aria-hidden="true"
          >
            {calendar?.months.map((month, index) => (
              <span
                key={month.key}
                style={{
                  gridColumn: `${month.week + 1} / ${calendar.months[index + 1]?.week + 1 || (calendar.weekCount + 1)}`,
                }}
              >
                {month.label}
              </span>
            ))}
          </div>
          <div className="activity-legend" aria-label="Contribution intensity">
            <span>Less</span>
            {GREEN_LEVELS.map((color, index) => (
              <i key={color} className={`activity-cell level-${index}`} style={{ backgroundColor: color }} />
            ))}
            <span>More</span>
          </div>
          <p className="activity-note">
            Daily contribution counts from GitHub&apos;s public contribution calendar, refreshed hourly.
          </p>
        </>
      )}
      {!data && !error && <p className="activity-loading">Loading GitHub contribution history…</p>}
      {error && (
        <p className="activity-error" role="status">
          Could not load contribution history.{" "}
          <a href="https://github.com/kunal-yelgate" target="_blank" rel="noreferrer">
            View GitHub profile
          </a>
        </p>
      )}
    </div>
  );
}
