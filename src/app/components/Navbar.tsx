"use client";

import { useState } from "react";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Story", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Receipts", href: "#receipts" },
  { label: "Contribute", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="editorial-nav">
      <a href="#home" className="nav-wordmark" onClick={() => setMenuOpen(false)}>
        KY<span>®</span>
      </a>
      <span className="nav-edition">PORTFOLIO / VOL. 01</span>
      <div className="nav-links">
        {navLinks.map((link, index) => (
          <a key={link.label} href={link.href}>
            <small>0{index + 1}</small>{link.label}
          </a>
        ))}
      </div>
      <button
        type="button"
        className="nav-menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? "CLOSE ×" : "MENU +"}
      </button>
      {menuOpen && (
        <div className="nav-mobile-panel">
          {navLinks.map((link, index) => (
            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
              <small>0{index + 1}</small>{link.label}<span>↗</span>
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
