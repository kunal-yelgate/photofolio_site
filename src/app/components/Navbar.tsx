"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { FiActivity, FiBriefcase, FiCode, FiHome, FiMail, FiUser } from "react-icons/fi";

const links = [
  { label: "Home", href: "#top", icon: FiHome },
  { label: "Work", href: "#work", icon: FiBriefcase },
  { label: "About", href: "#about", icon: FiUser },
  { label: "Playground", href: "#playground", icon: FiCode },
  { label: "Activities", href: "#activities", icon: FiActivity },
  { label: "Contact", href: "#contact", icon: FiMail },
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#top");
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [glow, setGlow] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const highlightedHref = hoveredHref ?? activeHref;

  useEffect(() => {
    const sections = links
      .filter(({ href }) => href !== "#top")
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (visibleSection) setActiveHref(`#${visibleSection.target.id}`);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    const handleScroll = () => {
      if (window.scrollY < 120) setActiveHref("#top");
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const updateGlow = () => {
      const nav = navRef.current;
      const activeIndex = links.findIndex(({ href }) => href === highlightedHref);
      const link = linkRefs.current[activeIndex];

      if (!nav || !link) {
        setGlow(null);
        return;
      }

      const navBounds = nav.getBoundingClientRect();
      const linkBounds = link.getBoundingClientRect();
      setGlow({
        left: linkBounds.left - navBounds.left,
        top: linkBounds.top - navBounds.top,
        width: linkBounds.width,
        height: linkBounds.height,
      });
    };

    updateGlow();
    window.addEventListener("resize", updateGlow);
    return () => window.removeEventListener("resize", updateGlow);
  }, [highlightedHref, open]);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Kunal Yelgate home">KY<span>/</span></a>
      <nav
        ref={navRef}
        id="primary-navigation"
        className={open ? "site-nav is-open" : "site-nav"}
        aria-label="Primary navigation"
        onPointerLeave={() => setHoveredHref(null)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHoveredHref(null);
        }}
        style={glow ? {
          "--nav-glow-left": `${glow.left}px`,
          "--nav-glow-top": `${glow.top}px`,
          "--nav-glow-width": `${glow.width}px`,
          "--nav-glow-height": `${glow.height}px`,
        } as CSSProperties : undefined}
      >
        {links.map(({ label, href, icon: Icon }, index) => (
          <a
            key={href}
            href={href}
            ref={(element) => { linkRefs.current[index] = element; }}
            className={highlightedHref === href ? "is-active" : undefined}
            aria-current={activeHref === href ? "location" : undefined}
            aria-label={label}
            title={label}
            onClick={() => {
              setActiveHref(href);
              setHoveredHref(null);
              setOpen(false);
            }}
            onPointerEnter={() => setHoveredHref(href)}
            onFocus={() => setHoveredHref(href)}
          >
            <Icon aria-hidden="true" focusable="false" />
          </a>
        ))}
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-controls="primary-navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>{open ? "Close" : "Menu"}</span>
      </button>
    </header>
  );
}
