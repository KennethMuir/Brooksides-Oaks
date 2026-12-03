"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Residences", href: "/residences" },
  { label: "Amenities", href: "/amenities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <Link className="brand" href="/" onClick={closeMenu} aria-label="Brooksides Oaks home">
        <span className="brand-symbol">B<span>O</span></span>
        <span className="brand-copy">
          <strong>BROOKSIDES OAKS</strong>
          <small>RESIDENCES · NAIROBI</small>
        </span>
      </Link>

      <button
        className="menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>

      <nav
        id="primary-navigation"
        className={`main-nav ${menuOpen ? "nav-open" : ""}`}
      >
        {navigation.map((item) => (
          <Link key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </Link>
        ))}
        <Link
          className="nav-cta"
          href="/arrange-a-viewing"
          onClick={closeMenu}
        >
          Arrange a viewing <span>↗</span>
        </Link>
      </nav>
    </header>
  );
}