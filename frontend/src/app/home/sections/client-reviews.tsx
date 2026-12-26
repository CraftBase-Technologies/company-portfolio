"use client";

import { useEffect, useRef, useState } from "react";

const reviews = [
  {
    quote:
      "CraftBase brought clarity to every step of the process and delivered a website our customers love using.",
    name: "Sarah Chen",
    role: "Founder, Northstar Studio",
    initials: "SC",
  },
  {
    quote:
      "The team understood our vision from day one. The final product feels thoughtful, polished, and distinctly us.",
    name: "James Rivera",
    role: "CEO, Fieldwork",
    initials: "JR",
  },
  {
    quote:
      "Communication was excellent, deadlines were met, and the result has made a real difference to our business.",
    name: "Amina Patel",
    role: "Marketing Director, Goodwell",
    initials: "AP",
  },
  {
    quote:
      "A genuinely collaborative team that turns complex ideas into simple, beautiful digital experiences.",
    name: "Daniel Brooks",
    role: "Co-founder, Common Ground",
    initials: "DB",
  },
];

const TOTAL_REVIEWS = reviews.length;
const AUTO_ADVANCE_MS = 3800;

export function ClientReviews() {
  // Render 3 copies so both left and right sides stay populated while scrolling left seamlessly
  const [activeIndex, setActiveIndex] = useState<number>(TOTAL_REVIEWS);
  const [isJumping, setIsJumping] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  // Re-enable CSS transitions immediately after a silent loop reset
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

  // Automatically scroll the elevated pivot card to the left toward the blurry side
  useEffect(() => {
    if (isJumping) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;

    const scheduleNext = () => {
      window.clearTimeout(timer);
      if (media.matches) return;
      timer = window.setTimeout(() => {
        setActiveIndex((prev) => (prev >= TOTAL_REVIEWS * 2 ? prev : prev + 1));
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
    if (activeIndex >= TOTAL_REVIEWS * 2) {
      setIsJumping(true);
      setActiveIndex((prev) => prev - TOTAL_REVIEWS);
    } else if (activeIndex < TOTAL_REVIEWS) {
      setIsJumping(true);
      setActiveIndex((prev) => prev + TOTAL_REVIEWS);
    }
  };

  const handlePrev = () => {
    if (isJumping) return;
    setActiveIndex((prev) => (prev <= 1 ? prev : prev - 1));
  };

  const handleNext = () => {
    if (isJumping) return;
    setActiveIndex((prev) => (prev >= TOTAL_REVIEWS * 2 ? prev : prev + 1));
  };

  const trackStyle = {
    "--active-index": activeIndex,
  } as React.CSSProperties;

  return (
    <section className="client-reviews-section" aria-labelledby="client-reviews-title">
      <div className="container">
        <p className="eyebrow">Kind words from our clients</p>
        <h2 className="section-heading" id="client-reviews-title">
          Good work. Great relationships.
        </h2>
      </div>

      <div className="client-reviews-viewport">
        <div className="inhouse-scroll-buttons" role="group" aria-label="Client review slide controls">
          <button
            type="button"
            className="projects-scroll-btn client-reviews-scroll-btn"
            onClick={handlePrev}
            aria-label="Previous review"
            title="Previous review"
          >
            &lt;
          </button>
          <button
            type="button"
            className="projects-scroll-btn client-reviews-scroll-btn"
            onClick={handleNext}
            aria-label="Next review"
            title="Next review"
          >
            &gt;
          </button>
        </div>

        <div
          ref={trackRef}
          className={`client-reviews-track${isJumping ? " is-jumping" : ""}`}
          style={trackStyle}
          onTransitionEnd={handleTrackTransitionEnd}
        >
          {[0, 1, 2].map((copyIndex) =>
            reviews.map((review, reviewIdx) => {
              const index = copyIndex * TOTAL_REVIEWS + reviewIdx;
              const isPivot = index === activeIndex;

              return (
                <article
                  key={`${copyIndex}-${review.name}`}
                  aria-hidden={copyIndex !== 1}
                  className={`client-review-card${isPivot ? " is-pivot" : ""}`}
                  onClick={() => {
                    if (!isPivot && !isJumping) {
                      setActiveIndex(index);
                    }
                  }}
                >
                  <div
                    className="client-review-stars"
                    role="img"
                    aria-label="5 out of 5 stars"
                  >
                    ★★★★★
                  </div>
                  <p className="client-review-quote">&ldquo;{review.quote}&rdquo;</p>
                  <div className="client-review-author">
                    <span className="client-review-avatar" aria-hidden="true">
                      {review.initials}
                    </span>
                    <span>
                      <strong className="client-review-name">{review.name}</strong>
                      <span className="client-review-role">{review.role}</span>
                    </span>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
