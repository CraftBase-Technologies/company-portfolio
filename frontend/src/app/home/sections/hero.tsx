"use client";

import { useEffect, useRef, useState } from "react";

const heroServicePool = [
  {
    eyebrow: "Pre-vetted",
    title: "AI Experts",
    variant: "mint",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    ),
  },
  {
    eyebrow: "Custom-built",
    title: "Web & Mobile",
    variant: "white",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    eyebrow: "Scalable",
    title: "Cloud & DevOps",
    variant: "emerald",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    ),
  },
  {
    eyebrow: "Risk-Free",
    title: "Guarantee",
    variant: "white",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    eyebrow: "Human-first",
    title: "UI/UX Design",
    variant: "mint",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
  },
  {
    eyebrow: "Reliable",
    title: "API & Data",
    variant: "white",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        <path d="M3 12a9 3 0 0 0 18 0" />
      </svg>
    ),
  },
  {
    eyebrow: "End-to-End",
    title: "Product Launch",
    variant: "emerald",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    eyebrow: "Production-grade",
    title: "QA & Security",
    variant: "mint",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
] as const;

const SLOT_COUNT = 5;

export function Hero() {
  const [slotIndices, setSlotIndices] = useState<number[]>([0, 1, 2, 3, 4]);
  const [fadingSlot, setFadingSlot] = useState<number | null>(null);
  const activeSlotRef = useRef(0);
  const nextPoolRef = useRef(SLOT_COUNT);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    let swapTimer = 0;
    const interval = window.setInterval(() => {
      if (media.matches) return;
      const targetSlot = activeSlotRef.current;
      setFadingSlot(targetSlot);

      window.clearTimeout(swapTimer);
      swapTimer = window.setTimeout(() => {
        const nextIdx = nextPoolRef.current;
        nextPoolRef.current = (nextIdx + 1) % heroServicePool.length;
        activeSlotRef.current = (targetSlot + 1) % SLOT_COUNT;

        setSlotIndices((prev) => {
          const updated = [...prev];
          updated[targetSlot] = nextIdx;
          return updated;
        });
        setFadingSlot(null);
      }, 420);
    }, 2600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(swapTimer);
    };
  }, []);

  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-message">
          <h1>
            <span>We turn</span>
            <span aria-label="Possibility" className="word-rotator" role="img">
              <span className="word-rotator__word word-rotator__word--possibility">
                Possibility
              </span>
              <span className="word-rotator__word word-rotator__word--solutions">
                Solutions
              </span>
              <span className="word-rotator__word word-rotator__word--innovation">
                Innovation
              </span>
            </span>
            <span>into reality.</span>
          </h1>
          <p className="hero-copy">
            As a trusted software development company, CraftBase Technologies combines engineering expertise,
            scalable software solutions, and AI development to turn complex ideas into reliable digital products.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#projects">
              Explore our work
            </a>
            <a
              className="secondary-btn"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com&su=Book%20a%20call"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
          </div>
        </div>

        <div className="hero-floating-cards" aria-label="Core service highlights" role="list">
          {slotIndices.map((poolIdx, slot) => {
            const card = heroServicePool[poolIdx];
            const isFading = fadingSlot === slot;

            return (
              <div
                className={`hero-float-slot hero-float-slot--${slot + 1}`}
                key={`slot-${slot}`}
                role="listitem"
              >
                <div
                  className={`hero-float-card hero-float-card--${card.variant}${
                    isFading ? " is-fading" : ""
                  }`}
                >
                  <span className="hero-float-card__eyebrow">{card.eyebrow}</span>
                  <div className="hero-float-card__bottom">
                    <strong className="hero-float-card__title">{card.title}</strong>
                    <span className="hero-float-card__icon" aria-hidden="true">
                      {card.icon}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
