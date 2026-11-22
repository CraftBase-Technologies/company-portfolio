"use client";

import Image from "next/image";
import { useState } from "react";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a aria-label="CraftBase Technologies home" className="brand" href="#">
          <Image
            alt="CraftBase Technologies logo"
            className="brand-logo"
            height={44}
            priority
            src="/images/company_logo.png"
            width={128}
          />
        </a>
        <button
          aria-controls="site-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`mobile-nav-toggle${isMenuOpen ? " mobile-nav-toggle--open" : ""}`}
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          aria-label="Main navigation"
          className={`site-nav${isMenuOpen ? " site-nav--open" : ""}`}
          id="site-navigation"
        >
          <a href="#" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
          <a href="#pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={() => setIsMenuOpen(false)}>
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
