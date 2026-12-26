"use client";

import { useEffect, useRef, useState } from "react";

const inHouseProjects = [
  {
    id: "smart-invites-hub",
    name: "Smart Invites Hub",
    status: "Live",
    year: "2026",
    summary:
      "Our flagship bilingual invitation platform combining live template customization, print fulfillment, and a creator marketplace.",
    tags: ["Marketplace", "Bilingual", "Web App"],
    url: "https://smartinviteshub.com",
    displayUrl: "smartinviteshub.com",
  },
  {
    id: "craftbase-docs",
    name: "CraftBase Docs",
    status: "Beta",
    year: "2026",
    summary:
      "A lightweight documentation and handover workspace built to give clients crystal-clear architecture notes and onboarding guides.",
    tags: ["SaaS", "Knowledge Base", "Next.js"],
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com&su=CraftBase%20Docs%20early%20access",
    displayUrl: "Request access",
  },
  {
    id: "launchpulse",
    name: "LaunchPulse",
    status: "Internal",
    year: "2025",
    summary:
      "Automated release checklist, uptime monitoring, and Core Web Vitals tracking used internally across every CraftBase deployment.",
    tags: ["DevTools", "Monitoring", "CI/CD"],
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com&su=LaunchPulse%20inquiry",
    displayUrl: "Ask about it",
  },
  {
    id: "ui-kit-studio",
    name: "UI Kit Studio",
    status: "Coming Soon",
    year: "2026",
    summary:
      "An accessible library of clean React and TypeScript interface patterns crafted to accelerate MVPs without sacrificing polish.",
    tags: ["Design System", "React", "TypeScript"],
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com&su=UI%20Kit%20Studio%20waitlist",
    displayUrl: "Join waitlist",
  },
] as const;

const TOTAL_INHOUSE = inHouseProjects.length;
const AUTO_ADVANCE_MS = 4000;

export function InHouseProjects() {
  const [activeIndex, setActiveIndex] = useState<number>(TOTAL_INHOUSE);
  const [isJumping, setIsJumping] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isJumping) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setIsJumping(false);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isJumping]);

  useEffect(() => {
    if (isJumping) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;

    const scheduleNext = () => {
      window.clearTimeout(timer);
      if (media.matches) return;
      timer = window.setTimeout(() => {
        setActiveIndex((prev) => (prev >= TOTAL_INHOUSE * 2 ? prev : prev + 1));
      }, AUTO_ADVANCE_MS);
    };

    scheduleNext();
    media.addEventListener("change", scheduleNext);
    return () => {
      window.clearTimeout(timer);
      media.removeEventListener("change", scheduleNext);
    };
  }, [activeIndex, isJumping]);

  const handleTrackTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;
    if (activeIndex >= TOTAL_INHOUSE * 2) {
      setIsJumping(true);
      setActiveIndex((prev) => prev - TOTAL_INHOUSE);
    } else if (activeIndex < TOTAL_INHOUSE) {
      setIsJumping(true);
      setActiveIndex((prev) => prev + TOTAL_INHOUSE);
    }
  };

  const handlePrev = () => {
    if (isJumping) return;
    setActiveIndex((prev) => (prev <= 1 ? prev : prev - 1));
  };

  const handleNext = () => {
    if (isJumping) return;
    setActiveIndex((prev) => (prev >= TOTAL_INHOUSE * 2 ? prev : prev + 1));
  };

  const trackStyle = {
    "--active-index": activeIndex,
  } as React.CSSProperties;

  return (
    <section
      className="inhouse-section"
      id="in-house-projects"
      aria-labelledby="inhouse-heading"
    >
      <div className="container">
        <div className="inhouse-header">
          <p className="eyebrow inhouse-eyebrow">Built by CraftBase</p>
          <h2 className="section-heading inhouse-heading" id="inhouse-heading">
            In-house projects.
          </h2>
          <p className="inhouse-subtitle">
            Products, internal tools, and experiments we design and ship on our own.
          </p>
        </div>
      </div>

      <div className="inhouse-viewport">
        <div className="inhouse-scroll-buttons" role="group" aria-label="In-house project slide controls">
          <button
            type="button"
            className="projects-scroll-btn inhouse-scroll-btn"
            onClick={handlePrev}
            aria-label="Previous in-house project"
            title="Previous project"
          >
            &lt;
          </button>
          <button
            type="button"
            className="projects-scroll-btn inhouse-scroll-btn"
            onClick={handleNext}
            aria-label="Next in-house project"
            title="Next project"
          >
            &gt;
          </button>
        </div>

        <div
          ref={trackRef}
          className={`inhouse-track${isJumping ? " is-jumping" : ""}`}
          style={trackStyle}
          onTransitionEnd={handleTrackTransitionEnd}
        >
          {[0, 1, 2].map((copyIndex) =>
            inHouseProjects.map((project, projectIdx) => {
              const index = copyIndex * TOTAL_INHOUSE + projectIdx;
              const isPivot = index === activeIndex;

              return (
                <article
                  key={`${copyIndex}-${project.id}`}
                  aria-hidden={copyIndex !== 1}
                  className={`inhouse-card${isPivot ? " is-pivot" : ""}`}
                  onClick={() => {
                    if (!isPivot && !isJumping) {
                      setActiveIndex(index);
                    }
                  }}
                >
                  <div className="inhouse-card__top">
                    <span className="inhouse-card__status">
                      <span className="inhouse-card__dot" aria-hidden="true" />
                      {project.status}
                    </span>
                    <span className="inhouse-card__year">{project.year}</span>
                  </div>

                  <h3 className="inhouse-card__title">{project.name}</h3>
                  <p className="inhouse-card__summary">{project.summary}</p>

                  <div className="inhouse-card__tags" role="list">
                    {project.tags.map((tag) => (
                      <span className="inhouse-card__tag" key={tag} role="listitem">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    className="inhouse-card__link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!isPivot) e.preventDefault();
                    }}
                  >
                    <span>{project.displayUrl}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
