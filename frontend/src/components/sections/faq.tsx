"use client";

import { useState } from "react";

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

const faqItems: FAQItem[] = [
  {
    id: "offshore-gamble",
    question: "Isn't offshore development a quality gamble?",
    answer:
      "It is, if you buy on rate alone. We hire senior engineers with production experience, you interview every one before they join your project, and you can end the engagement with 30 days' notice if the work is not what we promised. Judge us on the first sprint, not on the pitch.",
  },
  {
    id: "timezone-gap",
    question: "How do you handle the timezone gap?",
    answer:
      "We provide guaranteed 4-5 hours of daily overlap with your local business hours (across US, UK, Europe, or APAC). Daily asynchronous standups, dedicated Slack/Teams channels, and structured sprint reviews ensure you never wait overnight for critical answers.",
  },
  {
    id: "direct-engineers",
    question: "Will I actually talk to the engineers building my product?",
    answer:
      "Yes, directly and daily. There are no middle account managers or layers of translation in between. You have direct access to your dedicated developers and tech leads over Slack, Zoom, and GitHub, participating in your team ceremonies like internal hires.",
  },
  {
    id: "scale-team",
    question: "Can I scale the team up or down?",
    answer:
      "Absolutely. Whether you need an extra senior engineer for an upcoming product launch or want to scale back after completing a milestone, you can adjust your team size with a simple 30 days' notice and zero penalties.",
  },
  {
    id: "ip-ownership",
    question: "Who owns the code and the IP?",
    answer:
      "You own 100% of the code, intellectual property, architecture designs, and infrastructure configurations from day one. Everything is committed directly into your private repositories under your organizational ownership.",
  },
];

export function FAQ() {
  // First item open by default matching the screenshot design
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container">
        <div className="faq-layout">
          {/* Left Column: Eyebrow with dash, Heading, and Direct Contact prompt */}
          <div className="faq-callout">
            <div className="faq-eyebrow-wrap">
              <span className="faq-eyebrow">Frequently Asked Questions</span>
            </div>

            <h2 className="faq-heading" id="faq-title">
              The questions
              <br />
              you are already
              <br />
              thinking.
            </h2>

            <p className="faq-subtext">
              Not covered here?{" "}
              <a href="#contact" className="faq-link">
                Ask us directly
              </a>{" "}
              and you will get a real answer, not a brochure.
            </p>
          </div>

          {/* Right Column: Accordion of Frequently Asked Questions */}
          <div className="faq-accordion" role="region" aria-label="Questions list">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.id}
                  className={`faq-item ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => toggleItem(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    id={`faq-btn-${item.id}`}
                  >
                    <span className="faq-question-text">{item.question}</span>
                    <span className="faq-toggle-icon" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className="faq-answer-collapse"
                  >
                    <div className="faq-answer-content">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
