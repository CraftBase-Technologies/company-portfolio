"use client";

import { useEffect, useRef } from "react";
import { services } from "@/data/services";

export function ServiceCatalog() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const targets = container.querySelectorAll<HTMLElement>(
      ".service-catalog__heading, .service-showcase-row"
    );

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="service-catalog-heading"
      className="service-catalog"
    >
      <div className="container">
        <header className="service-catalog__heading">
          <p className="eyebrow">What we do</p>
          <h2 className="section-heading" id="service-catalog-heading">
            The right expertise for every step.
          </h2>
        </header>

        <div className="service-showcase-list">
          {services.map((service) => (
            <article className="service-showcase-row" key={service.name}>
              <div className="service-showcase-left">
                <div className="service-showcase-eyebrow-wrap">
                  <span className="service-showcase-eyebrow">{service.eyebrow}</span>
                </div>

                <h3 className="service-showcase-title">{service.name}</h3>

                <p className="service-showcase-desc">{service.description}</p>

                <div className="service-showcase-tags" role="list">
                  {service.tags.map((tag) => (
                    <span className="service-showcase-tag" key={tag} role="listitem">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  className="service-showcase-btn"
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com&su=${encodeURIComponent(service.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{service.ctaLabel}</span>
                </a>
              </div>

              <div className="service-showcase-card">
                <p className="service-showcase-card__label">WHAT YOU GET</p>
                <ul className="service-showcase-card__list">
                  {service.deliverables.map((item) => (
                    <li className="service-showcase-card__item" key={item}>
                      <span className="service-showcase-card__dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
