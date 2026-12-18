"use client";

import { useCallback, useEffect, useRef } from "react";
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react";

type MotionState = {
  angle: number;
  targetAngle: number;
  velocity: number;
  dragging: boolean;
  startX: number;
  startAngle: number;
  moved: boolean;
};

const ROPE_LENGTH = 92;
const MAX_ANGLE = 1.4;
const PENDULUM_LENGTH = ROPE_LENGTH + 100;
const GRAVITY = 3000;
const AIR_DAMPING = 2.2;

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

export default function HangingAiCard() {
  const cardElement = useRef<HTMLButtonElement | null>(null);
  const motion = useRef<MotionState>({
    angle: 0,
    targetAngle: 0,
    velocity: 0,
    dragging: false,
    startX: 0,
    startAngle: 0,
    moved: false,
  });
  const frame = useRef<number | null>(null);
  const previousFrameTime = useRef<number | null>(null);
  const step = useRef<(time: number) => void>(() => undefined);

  useEffect(() => {
    step.current = (time) => {
      frame.current = null;
      const state = motion.current;
      const delta = previousFrameTime.current === null
        ? 1 / 60
        : Math.min((time - previousFrameTime.current) / 1000, 0.04);
      previousFrameTime.current = time;

      if (state.dragging) {
        const previousAngle = state.angle;
        const difference = state.targetAngle - state.angle;
        state.angle += difference * (1 - Math.exp(-24 * delta));
        state.velocity = (state.angle - previousAngle) / delta;
        if (cardElement.current) {
          cardElement.current.style.transform = `rotate(${state.angle}rad)`;
        }

        if (Math.abs(difference) > 0.001) {
          frame.current = requestAnimationFrame((nextTime) => step.current(nextTime));
        } else {
          state.angle = state.targetAngle;
          state.velocity = 0;
          previousFrameTime.current = null;
          if (cardElement.current) {
            cardElement.current.style.transform = `rotate(${state.angle}rad)`;
          }
        }
        return;
      }

      const angularAcceleration =
        -(GRAVITY / PENDULUM_LENGTH) * Math.sin(state.angle) -
        AIR_DAMPING * state.velocity;
      state.velocity += angularAcceleration * delta;
      state.angle += state.velocity * delta;

      if (Math.abs(state.angle) < 0.002 && Math.abs(state.velocity) < 0.008) {
        state.angle = 0;
        state.velocity = 0;
        frame.current = null;
        previousFrameTime.current = null;
        if (cardElement.current) cardElement.current.style.transform = "rotate(0rad)";
        return;
      }

      if (cardElement.current) {
        cardElement.current.style.transform = `rotate(${state.angle}rad)`;
      }
      frame.current = requestAnimationFrame((nextTime) => step.current(nextTime));
    };
  }, []);

  const requestMotionFrame = () => {
    if (frame.current !== null) return;
    previousFrameTime.current = null;
    frame.current = requestAnimationFrame((time) => step.current(time));
  };

  const startMotion = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      previousFrameTime.current = null;
      motion.current.angle = 0;
      motion.current.targetAngle = 0;
      motion.current.velocity = 0;
      if (cardElement.current) cardElement.current.style.transform = "rotate(0rad)";
      return;
    }

    if (frame.current !== null) return;
    previousFrameTime.current = null;
    frame.current = requestAnimationFrame((time) => step.current(time));
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    previousFrameTime.current = null;
    event.currentTarget.setPointerCapture(event.pointerId);

    const state = motion.current;
    state.dragging = true;
    state.velocity = 0;
    state.startX = event.clientX;
    state.startAngle = state.angle;
    state.targetAngle = state.angle;
    state.moved = false;
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const state = motion.current;
    if (!state.dragging) return;

    const displacement = event.clientX - state.startX;
    const nextAngle = Math.max(
      -MAX_ANGLE,
      Math.min(MAX_ANGLE, state.startAngle - displacement / PENDULUM_LENGTH),
    );
    state.targetAngle = nextAngle;
    state.moved ||= Math.abs(displacement) > 4;
    requestMotionFrame();
  };

  const finishPointer = (event: ReactPointerEvent<HTMLButtonElement>, nudge: boolean) => {
    const state = motion.current;
    if (!state.dragging) return;

    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    const now = performance.now();
    const delta = previousFrameTime.current === null
      ? 1 / 60
      : clamp((now - previousFrameTime.current) / 1000, 1 / 120, 0.04);
    const remainingAngle = state.targetAngle - state.angle;
    const angleChange = remainingAngle * (1 - Math.exp(-24 * delta));
    state.angle += angleChange;
    state.velocity = clamp(angleChange / delta, -6, 6);
    state.targetAngle = state.angle;
    previousFrameTime.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    state.dragging = false;
    if (cardElement.current) {
      cardElement.current.style.transform = `rotate(${state.angle}rad)`;
    }

    if (
      nudge &&
      !state.moved &&
      Math.abs(state.angle) < 0.05 &&
      Math.abs(state.velocity) < 0.1
    ) {
      state.velocity = 4;
    }

    startMotion();
  };

  const handleKeyboardClick = (event: ReactMouseEvent<HTMLButtonElement>) => {
    if (event.detail !== 0) return;
    const state = motion.current;
    if (Math.abs(state.angle) < 0.05 && Math.abs(state.velocity) < 0.1) {
      state.velocity = 4;
    }
    startMotion();
  };

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const handleScroll = () => {
      const scrollDelta = window.scrollY - previousScrollY;
      previousScrollY = window.scrollY;
      if (scrollDelta === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const bounds = cardElement.current?.getBoundingClientRect();
      if (!bounds || bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

      const state = motion.current;
      if (!state.dragging) {
        state.velocity = clamp(state.velocity - clamp(scrollDelta, -120, 120) * 0.00055, -0.8, 0.8);
        startMotion();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [startMotion]);

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
  }, []);

  return (
    <button
      ref={cardElement}
      className="hanging-swing"
      type="button"
      aria-label="Interactive profile card for Kunal Yelgate. Drag or activate to swing."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(event) => finishPointer(event, true)}
      onPointerCancel={(event) => finishPointer(event, false)}
      onClick={handleKeyboardClick}
      style={{ transform: "rotate(0rad)" }}
    >
      <svg className="hanging-lanyard" viewBox="0 0 48 116" aria-hidden="true">
        <defs>
          <linearGradient id="lanyard-fabric" x1="0" x2="1">
            <stop offset="0" stopColor="#171719" />
            <stop offset=".48" stopColor="#484044" />
            <stop offset="1" stopColor="#171719" />
          </linearGradient>
          <linearGradient id="lanyard-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c2aaa2" />
            <stop offset=".5" stopColor="#514b4c" />
            <stop offset="1" stopColor="#9b7770" />
          </linearGradient>
        </defs>
        <path d="M15 0h18v79H15z" fill="url(#lanyard-fabric)" />
        <path d="M18 0v77M30 0v77" stroke="#f1ddd5" strokeOpacity=".2" strokeDasharray="3 3" />
        <rect x="12" y="75" width="24" height="10" rx="2" fill="url(#lanyard-metal)" />
        <circle cx="17" cy="80" r="1.2" fill="#e1d5d2" />
        <circle cx="31" cy="80" r="1.2" fill="#e1d5d2" />
        <path d="M17 85c0 12 14 12 14 0" fill="none" stroke="url(#lanyard-metal)" strokeWidth="3" />
        <path d="M20 91v11c0 5 8 5 8 0V91" fill="none" stroke="url(#lanyard-metal)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="hanging-id-card">
        <span className="hanging-card-topline"><span>KY<span>/</span></span><span>ENGINEERING ID</span></span>
        <span className="hanging-card-profile">
          <span className="hanging-card-avatar" aria-hidden="true">KY</span>
          <span className="hanging-card-name">Kunal Yelgate</span>
          <span className="hanging-card-role">Full-stack &amp; AI engineer</span>
        </span>
        <span className="hanging-card-divider" />
        <span className="hanging-card-skills">BUILDING THOUGHTFUL SOFTWARE</span>
        <span className="hanging-card-barcode" aria-hidden="true">
          {Array.from({ length: 28 }, (_, index) => (
            <i key={index} style={{ height: `${35 + ((index * 17) % 60)}%` }} />
          ))}
        </span>
        <span className="hanging-card-id">PORTFOLIO · INDIA</span>
      </span>
    </button>
  );
}
