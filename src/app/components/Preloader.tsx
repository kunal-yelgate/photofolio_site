"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Keep a short, static intro for users who prefer reduced motion.
    // Everyone else gets the full staircase animation.
    const duration = prefersReducedMotion ? 1800 : 4200;

    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, duration);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="portfolio-preloader"
      role="status"
      aria-label="Loading your experience"
      aria-live="polite"
    >
      <div className="preloader-green" />

      <div className="preloader-loading" aria-hidden="true">
        <p>loading your experience.</p>
      </div>

      <div className="preloader-stairs" aria-hidden="true" />

      <div className="preloader-revealed" aria-hidden="true">
        <h2>Content Revealed!</h2>
        <p>The canvas has been handed back to you.</p>
      </div>
    </div>
  );
}
