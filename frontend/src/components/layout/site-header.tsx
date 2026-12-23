"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function SiteHeader({ solid = false }: { solid?: boolean }) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [homeSection, setHomeSection] = useState<"home" | "projects">("home");

  useEffect(() => {
    const updateHeaderState = () => {
      setIsScrolled(window.scrollY > 24);

      if (pathname === "/") {
        const projectsEl = document.getElementById("projects");
        if (projectsEl) {
          const rect = projectsEl.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom > 160) {
            setHomeSection("projects");
            return;
          }
        }
        setHomeSection(window.location.hash === "#projects" ? "projects" : "home");
      }
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("hashchange", updateHeaderState);
    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("hashchange", updateHeaderState);
    };
  }, [pathname]);

  const isAboutActive = pathname === "/about" || pathname.startsWith("/about/");
  const isServicesActive = pathname === "/services" || pathname.startsWith("/services/");
  const isContactActive = pathname === "/contact" || pathname.startsWith("/contact/");
  const isProjectsActive =
    pathname === "/projects" ||
    pathname.startsWith("/projects/") ||
    (pathname === "/" && homeSection === "projects");
  const isHomeActive = pathname === "/" && !isProjectsActive;

  return (
    <header
      className={`site-header${isScrolled || solid ? " site-header--scrolled" : ""}${
        solid ? " site-header--solid" : ""
      }`}
    >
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
          <Link
            aria-current={isHomeActive ? "page" : undefined}
            className={isHomeActive ? "is-active" : undefined}
            href="/"
            onClick={() => {
              setHomeSection("home");
              setIsMenuOpen(false);
            }}
          >
            Home
          </Link>
          <Link
            aria-current={isAboutActive ? "page" : undefined}
            className={isAboutActive ? "is-active" : undefined}
            href="/about"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link
            aria-current={isServicesActive ? "page" : undefined}
            className={isServicesActive ? "is-active" : undefined}
            href="/services"
            onClick={() => setIsMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            aria-current={
              pathname === "/projects" || pathname.startsWith("/projects/")
                ? "page"
                : isProjectsActive
                  ? "location"
                  : undefined
            }
            className={isProjectsActive ? "is-active" : undefined}
            href="/projects"
            onClick={() => {
              setIsMenuOpen(false);
            }}
          >
            Projects
          </Link>
          <Link
            aria-current={isContactActive ? "page" : undefined}
            className={`nav-cta${isContactActive ? " is-active" : ""}`}
            href="/contact"
            onClick={() => setIsMenuOpen(false)}
          >
            Let&apos;s talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
