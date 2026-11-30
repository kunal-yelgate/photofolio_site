
"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Respect accessibility preferences.
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) {
      setVisible(false);
      return;
    }

    // Lock scrolling while the intro is visible.
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 4200);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="portfolio-preloader">
      {/* Green background */}
      <div className="preloader-green" />

      {/* Loading message */}
      <div className="preloader-loading">
        <p>loading your experience.</p>
      </div>

      {/* Staircase reveal */}
      <div className="preloader-stairs" />

      {/* Final message */}
      <div className="preloader-revealed">
        <h2>Content Revealed!</h2>
        <p>The canvas has been handed back to you.</p>
      </div>
    </div>
  );
}
