"use client";

import { useEffect } from "react";

export default function PointerAtmosphere() {
  useEffect(() => { let frame = 0; let x = 0; let y = 0; let targetX = 0; let targetY = 0; const move = (event: PointerEvent) => { targetX = (event.clientX / window.innerWidth - 0.5) * 2; targetY = (event.clientY / window.innerHeight - 0.5) * 2; }; const tick = () => { x += (targetX - x) * 0.06; y += (targetY - y) * 0.06; document.documentElement.style.setProperty("--pointer-shift-x", `${x * -10}px`); document.documentElement.style.setProperty("--pointer-shift-y", `${y * -7}px`); frame = requestAnimationFrame(tick); }; window.addEventListener("pointermove", move, { passive: true }); frame = requestAnimationFrame(tick); return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(frame); }; }, []);
  return null;
}
