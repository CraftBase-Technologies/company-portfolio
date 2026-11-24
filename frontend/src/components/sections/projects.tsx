"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { projects } from "@/data/projects";

export function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [animCount, setAnimCount] = useState(0);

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
          <div className="projects-header-text">
            <p className="eyebrow">Selected works</p>
            <h2 className="section-heading">Solutions We've Brought to Life</h2>
          </div>

          <div className="projects-header-actions">
            {/* Slide Counter */}
            <div className="projects-counter" aria-live="polite">
              <span className="projects-counter-current">
                {String(currentIndex + 1).padStart(2, "0")}
              </span>
              <span className="projects-counter-divider">/</span>
              <span className="projects-counter-total">
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            {/* Left and Right Buttons to swipe projects */}
            <div className="projects-nav-buttons" role="group" aria-label="Project slide controls">
              <button
                type="button"
                className="projects-nav-btn projects-nav-btn--prev"
                onClick={handlePrev}
                aria-label="Previous project"
                title="Previous project (←)"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                className="projects-nav-btn projects-nav-btn--next"
                onClick={handleNext}
                aria-label="Next project"
                title="Next project (→)"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Flat Showcase Stage (No outer card) */}
        <div
          className="projects-stage"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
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

              {/* Read Case Study Button */}
              <div className="projects-action-row">
                <a href={currentProject.caseStudyUrl} className="projects-case-study-btn">
                  <span>Read the case study</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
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
