"use client";

import { useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <a href="#top" className="navbar-mark">
          sandhiya<span>.dev</span>
        </a>

        <div className="navbar-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <a
            href="https://drive.google.com/file/d/1cYhwTmnwPtiGgMn4nCXFwNob7uJ6coAr/view?usp=drivesdk"
            target="_blank"
            rel="noreferrer"
            className="navbar-resume"
          >
            Resume
          </a>
          <button
            className="navbar-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            {open ? "close" : "menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div className="navbar-mobile-menu">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
