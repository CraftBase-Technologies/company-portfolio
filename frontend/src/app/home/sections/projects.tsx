"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useCallback } from "react";
import { projects } from "../data/projects";

export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [animCount, setAnimCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);

  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  // Preload all project images for instantaneous, flicker-free transitions
  useEffect(() => {
    projects.forEach((proj) => {
      if (proj.image) {
        const img = new window.Image();
        img.src = proj.image;
      }
    });
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  useEffect(() => {
    if (isPaused || !isPageVisible) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const intervalId = window.setInterval(() => {
      setDirection("next");
      setCurrentIndex((prev) => (prev + 1) % projects.length);
      setAnimCount((count) => count + 1);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [currentIndex, isPaused, isPageVisible]);

  const handleNext = useCallback(() => {
    setDirection("next");
    setCurrentIndex((prev) => (prev + 1) % projects.length);
    setAnimCount((c) => c + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection("prev");
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setAnimCount((c) => c + 1);
  }, []);

  const goToSlide = (targetIndex: number) => {
    if (targetIndex === currentIndex) return;
    setDirection(targetIndex > currentIndex ? "next" : "prev");
    setCurrentIndex(targetIndex);
    setAnimCount((c) => c + 1);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      handlePrev();
    } else if (e.key === "ArrowRight") {
      handleNext();
    }
  };

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartXRef.current - touchEndXRef.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const currentProject = projects[currentIndex];

  return (
    <section
      className="section projects-section"
      id="projects"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Featured projects showcase"
    >
      <div className="container">
        {/* Section Header with Left/Right Navigation Controls */}
        <div className="projects-header">
          <h2 className="projects-title">Building Ideas. Delivering Results.</h2>
        </div>

        {/* Flat Showcase Stage (No outer card) */}
        <div
          className="projects-stage"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
          aria-live="polite"
        >
          <div className="projects-scroll-buttons" role="group" aria-label="Project scroll controls">
            <button
              type="button"
              className="projects-scroll-btn projects-scroll-btn--prev"
              onClick={handlePrev}
              aria-label="Previous project"
              title="Previous project (←)"
            >
              &lt;
            </button>
            <button
              type="button"
              className="projects-scroll-btn projects-scroll-btn--next"
              onClick={handleNext}
              aria-label="Next project"
              title="Next project (→)"
            >
              &gt;
            </button>
          </div>

          <div className="projects-stage-grid">
            {/* Left Column: Project Details (Eyebrow, Title, Description, Tags, Action) */}
            <div
              key={`details-${currentProject.id}-${animCount}`}
              className={`projects-details-col animate-${direction}`}
            >
              <p className="projects-showcase-eyebrow">{currentProject.eyebrow}</p>
              <h3 className="projects-showcase-title">{currentProject.title}</h3>
              <p className="projects-showcase-desc">{currentProject.description}</p>

              {/* Tag Pills */}
              <div className="projects-tags-row" role="list">
                {currentProject.tags.map((tag) => (
                  <span className="projects-tag-pill" key={tag} role="listitem">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project detail & all projects links */}
              <div className="projects-action-row">
                <Link href={`/projects/${currentProject.id}`} className="projects-case-study-btn">
                  <span>View project details</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
                <Link href="/projects" className="projects-all-link">
                  <span>All projects</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Browser Window Mockup Frame */}
            <div
              key={`preview-${currentProject.id}-${animCount}`}
              className={`projects-preview-col animate-${direction}`}
            >
              <div className="project-browser-frame">
                {/* Inner Screen Viewport displaying the project screenshot/image */}
                <div className="project-browser-screen">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentProject.image}
                    alt={`${currentProject.name} user interface preview`}
                    className="project-browser-img"
                    draggable={false}
                  />
                </div>

                {/* Bottom Bar: Project Name on Left, External URL on Right */}
                <div className="project-browser-bottom-bar">
                  <span className="project-browser-name">{currentProject.name}</span>
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-browser-url-link"
                  >
                    <span>{currentProject.displayUrl}</span>
                    <span className="url-arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Pagination Dots */}
        <div className="projects-pagination-dots" role="tablist" aria-label="Project slides">
          {projects.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              role="tab"
              aria-selected={idx === currentIndex}
              className={`pagination-dot ${idx === currentIndex ? "is-active" : ""}`}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to project ${idx + 1}: ${proj.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
