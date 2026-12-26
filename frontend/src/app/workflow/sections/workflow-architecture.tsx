"use client";

import { useEffect, useRef, useState } from "react";

const workflowSteps = [
  {
    id: "requirement-analysis",
    number: "01",
    label: "Requirement Analysis",
    timeline: "Week 1",
    summary:
      "We align closely with your business goals, user needs, and technical constraints before writing a single line of code. Every assumption is clarified early so the build stays focused.",
    deliverables: [
      "Discovery workshops",
      "Technical feasibility",
      "Scope & milestones",
      "Architecture blueprint",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    id: "design",
    number: "02",
    label: "Design",
    timeline: "Weeks 1 – 2",
    summary:
      "We translate requirements into intuitive user flows, interactive prototypes, and a cohesive UI system. You validate the experience visually before engineering investment begins.",
    deliverables: [
      "User flows & wireframes",
      "Interactive Figma prototype",
      "Design system & tokens",
      "Responsive screen specs",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    id: "build",
    number: "03",
    label: "Build",
    timeline: "Weeks 2 – 6",
    summary:
      "Our engineers build in focused sprints with clean architecture, peer code reviews, and automated checks. You get working previews continuously rather than waiting for a final reveal.",
    deliverables: [
      "Frontend & API engineering",
      "Database & integrations",
      "Weekly staging builds",
      "QA & automated testing",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "ship",
    number: "04",
    label: "Ship",
    timeline: "Launch Week",
    summary:
      "We prepare production infrastructure, run final performance and security audits, and deploy smoothly with zero guesswork. Full documentation and repo ownership are handed over cleanly.",
    deliverables: [
      "CI/CD & cloud deployment",
      "Performance optimization",
      "Security & smoke checks",
      "Handover docs & runbook",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
  {
    id: "maintenance",
    number: "05",
    label: "Maintenance",
    timeline: "Ongoing",
    summary:
      "After launch, we stay alongside your team to monitor health, squash issues quickly, ship iterative improvements, and keep dependencies, security, and scalability ahead of growth.",
    deliverables: [
      "Uptime & error monitoring",
      "Security & version updates",
      "Feature iterations",
      "Dedicated SLA support",
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
] as const;

export function WorkflowArchitecture() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState<number[]>([0]);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const indexAttr = entry.target.getAttribute("data-step-index");
          if (indexAttr === null) return;
          const idx = Number(indexAttr);

          if (entry.isIntersecting) {
            setVisibleSteps((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
            setActiveIndex(idx);
          }
        });
      },
      {
        threshold: 0.35,
        rootMargin: "-10% 0px -25% 0px",
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) revealObserver.observe(el);
    });

    return () => revealObserver.disconnect();
  }, []);

  const handleJump = (index: number) => {
    setActiveIndex(index);
    setVisibleSteps((prev) => (prev.includes(index) ? prev : [...prev, index]));
    const target = stepRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const progressPercent = (activeIndex / (workflowSteps.length - 1)) * 100;

  return (
    <section
      className="section workflow-section"
      id="workflow-steps"
      aria-labelledby="workflow-architecture-heading"
    >
      <div className="container">
        <header className="workflow-header">
          <div>
            <p className="eyebrow">Delivery Architecture</p>
            <h2 className="section-heading workflow-heading" id="workflow-architecture-heading">
              Five structured steps. Zero guesswork.
            </h2>
          </div>
        </header>

        {/* Interactive Horizontal 5-Step Architecture Rail */}
        <div className="workflow-rail" role="tablist" aria-label="Workflow phases">
          <div className="workflow-rail__track" aria-hidden="true">
            <div
              className="workflow-rail__fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {workflowSteps.map((step, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;

            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`workflow-rail__node${isActive ? " is-active" : ""}${
                  isCompleted ? " is-completed" : ""
                }`}
                onClick={() => handleJump(index)}
              >
                <span className="workflow-rail__circle">{step.number}</span>
                <span className="workflow-rail__label">{step.label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Vertical 5-Step Architecture Timeline */}
        <div className="workflow-timeline">
          <div className="workflow-timeline__spine" aria-hidden="true">
            <div
              className="workflow-timeline__spine-fill"
              style={{ height: `${progressPercent}%` }}
            />
          </div>

          {workflowSteps.map((step, index) => {
            const isVisible = visibleSteps.includes(index);
            const isActive = index === activeIndex;

            return (
              <article
                key={step.id}
                id={step.id}
                data-step-index={index}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                className={`workflow-step${isVisible ? " is-visible" : ""}${
                  isActive ? " is-active" : ""
                }`}
              >
                <div className="workflow-step__marker" aria-hidden="true">
                  <span className="workflow-step__num">{step.number}</span>
                </div>

                <div className="workflow-step__card">
                  <div className="workflow-step__card-top">
                    <div className="workflow-step__meta">
                      <span className="workflow-step__icon" aria-hidden="true">
                        {step.icon}
                      </span>
                      <div>
                        <span className="workflow-step__phase">Phase {step.number}</span>
                        <h3 className="workflow-step__title">{step.label}</h3>
                      </div>
                    </div>
                    <span className="workflow-step__timeline">{step.timeline}</span>
                  </div>

                  <p className="workflow-step__summary">{step.summary}</p>

                  <div className="workflow-step__deliverables" role="list">
                    {step.deliverables.map((item) => (
                      <span className="workflow-step__pill" key={item} role="listitem">
                        <span className="workflow-step__pill-dot" aria-hidden="true" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
