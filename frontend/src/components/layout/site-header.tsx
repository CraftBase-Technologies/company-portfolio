"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateHeaderState = () => {
      setIsScrolled(window.scrollY > 24);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    return () => window.removeEventListener("scroll", updateHeaderState);
  }, []);

  return (
    <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
      <div className="container header-inner">
        <Link aria-label="CraftBase Technologies home" className="brand" href="/">
          <Image
            alt="CraftBase Technologies logo"
            className="brand-logo"
            height={44}
            priority
            src="/images/company_logo.png"
            width={128}
          />
        </Link>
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
          <Link href="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link href="/#about" onClick={() => setIsMenuOpen(false)}>About</Link>
          <Link href="/services" onClick={() => setIsMenuOpen(false)}>Services</Link>
          <Link href="/#projects" onClick={() => setIsMenuOpen(false)}>Projects</Link>
          <a className="nav-cta" href="mailto:hello@craftbase.tech" onClick={() => setIsMenuOpen(false)}>
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
