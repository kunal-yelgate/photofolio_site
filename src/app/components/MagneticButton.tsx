"use client";

import { useRef } from "react";

export default function MagneticButton({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  const button = useRef<HTMLAnchorElement>(null);
  const handleMove = (event: React.PointerEvent<HTMLAnchorElement>) => { const bounds = button.current?.getBoundingClientRect(); if (!bounds) return; button.current?.style.setProperty("--button-x", `${(event.clientX - bounds.left - bounds.width / 2) * 0.14}px`); button.current?.style.setProperty("--button-y", `${(event.clientY - bounds.top - bounds.height / 2) * 0.14}px`); };
  const reset = () => { button.current?.style.setProperty("--button-x", "0px"); button.current?.style.setProperty("--button-y", "0px"); };
  return <a ref={button} className={secondary ? "button button-secondary" : "button"} href={href} onPointerMove={handleMove} onPointerLeave={reset}>{children}<span aria-hidden="true">↗</span></a>;
}
