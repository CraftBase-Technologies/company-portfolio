"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";

export function Services() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(1);
  const [screenAnimationKey, setScreenAnimationKey] = useState(0);
  const activeService = services[activeServiceIndex];

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <header className="services-heading">
          <span className="services-eyebrow">
            What we do
          </span>
          <h2 className="section-heading">
            Engineering Future-Ready
            <br />
            Digital Products
          </h2>
        </header>

        <div className="services-showcase">
          <ol className="service-list">
            {services.map((service, index) => (
              <li
                className={
                  index === activeServiceIndex
                    ? "service-list__item service-list__item--active"
                    : "service-list__item"
                }
                key={service.name}
              >
                <button
                  aria-pressed={index === activeServiceIndex}
                  className="service-list__button"
                  onClick={() => {
                    setActiveServiceIndex(index);
                    setScreenAnimationKey((key) => key + 1);
                  }}
                  type="button"
                >
                  <span className="service-list__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{service.name}</h3>
                </button>
                {index === activeServiceIndex && (
                  <p className="service-list__description">{service.description}</p>
                )}
              </li>
            ))}
          </ol>

          <aside className="services-card" aria-label={`${activeService.name} services`}>
            <p className="services-card__label">Core Services</p>
            <ul aria-live="polite" className="services-card__list">
              {activeService.coreServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
            <Link className="services-card__link" href="/services">
              Explore all services <span aria-hidden="true">→</span>
            </Link>
            <div
              aria-hidden="true"
              className={
                screenAnimationKey
                  ? "services-card__visual services-card__visual--animate"
                  : "services-card__visual"
              }
              key={screenAnimationKey}
            >
              <div className="services-card__window">
                <span className="services-card__window-dots" />
                <span className="services-card__window-line" />
                <span className="services-card__window-title">Build what&apos;s next.</span>
                <span className="services-card__window-button" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
