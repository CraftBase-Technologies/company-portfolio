"use client";

import { useState } from "react";

const services = [
  {
    name: "Product Design & Development",
    description:
      "Turn a promising idea into a useful digital product. We bring product strategy, thoughtful design, and dependable engineering together from first concept through launch.",
    coreServices: [
      "Product Strategy",
      "UX/UI Design",
      "Prototyping",
      "Web Applications",
      "Mobile Products",
      "API Development",
      "Quality Assurance",
      "Product Launch",
    ],
  },
  {
    name: "UI/UX Design",
    description:
      "We create clear, intuitive product experiences that help people get things done. From early research and wireframes to polished interfaces, every decision is made with your users and business goals in mind.",
    coreServices: [
      "UX Design",
      "UI Design",
      "UX/UI Consulting",
      "UX Audit",
      "Wireframe & Prototype",
      "SaaS Design",
      "App Design",
      "Dashboard Design",
    ],
  },
  {
    name: "Web Design & Development",
    description:
      "Build a strong digital presence with a fast, accessible website designed around your brand and your customers. We take projects from page structure and visual design through development and launch.",
    coreServices: [
      "Website Design",
      "Frontend Development",
      "CMS Integration",
      "E-commerce",
      "Responsive Design",
      "Performance Optimization",
      "Accessibility",
      "Website Support",
    ],
  },
  {
    name: "Mobile App Development",
    description:
      "Bring your app idea to life with reliable mobile experiences for iOS and Android. We focus on intuitive interfaces, smooth performance, and the integrations your product needs.",
    coreServices: [
      "iOS Development",
      "Android Development",
      "Cross-platform Apps",
      "App UI/UX",
      "API Integration",
      "App Testing",
      "Store Deployment",
      "Ongoing Support",
    ],
  },
  {
    name: "Outsourcing Software Development",
    description:
      "Extend your team with experienced software professionals who integrate into your workflow. Get flexible support across engineering, design, and quality assurance to keep delivery moving.",
    coreServices: [
      "Dedicated Developers",
      "Team Augmentation",
      "Full-cycle Development",
      "QA Engineering",
      "UI/UX Designers",
      "Code Review",
      "Flexible Engagement",
      "Long-term Support",
    ],
  },
];

export function Services() {
  const [activeServiceIndex, setActiveServiceIndex] = useState(1);
  const [screenAnimationKey, setScreenAnimationKey] = useState(0);
  const activeService = services[activeServiceIndex];

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <header className="services-heading">
          <span className="services-eyebrow">
            <span aria-hidden="true">✳</span> What we do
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
            <a className="services-card__link" href="#contact">
              See more <span aria-hidden="true">→</span>
            </a>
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
