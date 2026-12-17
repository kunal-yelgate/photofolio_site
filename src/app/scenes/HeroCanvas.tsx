"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

const HeroMesh = dynamic(() => import("./HeroMesh"), { ssr: false });

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export default function HeroCanvas({ variant = "hero" }: { variant?: "hero" | "contact" }) {
  const [visible, setVisible] = useState(true);
  const canvasRoot = useRef<HTMLDivElement>(null);
  const mobile = useMediaQuery("(max-width: 700px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    const element = canvasRoot.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={canvasRoot} className={`hero-canvas ${variant === "contact" ? "contact-canvas" : ""}`} aria-hidden="true">
      <Canvas
        dpr={[1, mobile ? 1.25 : 1.75]}
        camera={{ position: [0, 1.2, 7], fov: 34 }}
        frameloop={visible ? "always" : "never"}
        fallback={<div className="webgl-fallback" />}
      >
        <color attach="background" args={["#050505"]} />
        <HeroMesh mobile={mobile} reducedMotion={reducedMotion} variant={variant} />
      </Canvas>
    </div>
  );
}
