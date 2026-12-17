"use client";

import { useState } from "react";

const links = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Playground", "#playground"],
  ["Contact", "#contact"],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Kunal Yelgate home">KY<span>/</span></a>
      <nav className={open ? "site-nav is-open" : "site-nav"} aria-label="Primary navigation">
        {links.map(([label, href], index) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            <span>0{index + 1}</span>{label}
          </a>
        ))}
      </nav>
      <button className="menu-toggle" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{open ? "Close" : "Menu"}</span>
      </button>
    </header>
  );
}
