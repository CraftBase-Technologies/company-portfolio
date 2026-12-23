"use client";

import { useState, type FormEvent } from "react";

const projectTypes = [
  "Web App",
  "Mobile App",
  "UI/UX Design",
  "AI Solution",
  "Team Extension",
  "Other",
] as const;

const nextSteps = [
  {
    step: "01",
    title: "Discovery conversation",
    desc: "We review your goals and jump on a focused 20-minute call.",
  },
  {
    step: "02",
    title: "Clear scope & plan",
    desc: "You get practical recommendations, milestones, and an honest estimate.",
  },
  {
    step: "03",
    title: "Direct kickoff",
    desc: "Work directly with the engineers and designers building your product.",
  },
] as const;

export function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedType, setSelectedType] = useState<string>("Web App");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and project details.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setCompany("");
    setSelectedType("Web App");
    setMessage("");
    setError(null);
    setIsSubmitted(false);
  };

  return (
    <section className="section contact-page-section" id="contact-form" aria-labelledby="contact-form-heading">
      <div className="container">
        <div className="contact-page-grid">
          {/* Left Column: Direct Details & Next Steps */}
          <div className="contact-info-col">
            <div className="contact-info-cards">
              <a
                className="contact-info-card"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com&su=Project%20inquiry"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-info-card__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div>
                  <span className="contact-info-card__label">Email us directly</span>
                  <strong className="contact-info-card__value">craftbasetechnologies@gmail.com</strong>
                </div>
              </a>

              <div className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <span className="contact-info-card__label">Location</span>
                  <strong className="contact-info-card__value">Bangladesh · Working globally</strong>
                </div>
              </div>
            </div>

            <div className="contact-steps-card">
              <p className="eyebrow">What happens next</p>
              <ol className="contact-steps-list">
                {nextSteps.map((item) => (
                  <li className="contact-steps-item" key={item.step}>
                    <span className="contact-steps-item__num">{item.step}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Interactive Form Card */}
          <div className="contact-form-card">
            {isSubmitted ? (
              <div className="contact-form-success" role="status" aria-live="polite">
                <span className="contact-form-success__icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <h2>Thanks, {name.trim()}!</h2>
                <p>
                  We&apos;ve received your inquiry about <strong>{selectedType}</strong>. Our
                  team will follow up at <strong>{email.trim()}</strong> within one business day.
                </p>
                <div className="contact-form-success__actions">
                  <button type="button" className="primary-btn" onClick={handleReset}>
                    Send another message
                  </button>
                  <a
                    className="secondary-btn"
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com&su=${encodeURIComponent(
                      `${selectedType} inquiry from ${name.trim()}`
                    )}&body=${encodeURIComponent(
                      `${message.trim()}\n\nName: ${name.trim()}\nEmail: ${email.trim()}${
                        company.trim() ? `\nCompany: ${company.trim()}` : ""
                      }`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Gmail
                  </a>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__header">
                  <div>
                    <h2 id="contact-form-heading">Start a conversation</h2>
                    <p>Share a few details and we&apos;ll get back to you quickly.</p>
                  </div>
                  <div className="contact-status-pill" aria-label="Active response time">
                    <span className="contact-status-dot" aria-hidden="true" />
                    <span className="contact-status-text">
                      <strong>Active</strong> · Replies within 24h (Mon – Fri)
                    </span>
                  </div>
                </div>

                {error ? (
                  <p className="contact-form__error" role="alert">
                    {error}
                  </p>
                ) : null}

                <div className="contact-form__row">
                  <label className="contact-field">
                    <span>Full name *</span>
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </label>

                  <label className="contact-field">
                    <span>Work email *</span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </label>
                </div>

                <label className="contact-field">
                  <span>Company or organization</span>
                  <input
                    type="text"
                    name="company"
                    autoComplete="organization"
                    placeholder="Optional"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </label>

                <fieldset className="contact-type-group">
                  <legend>What are you looking to build?</legend>
                  <div className="contact-type-pills">
                    {projectTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        className={`contact-type-pill${selectedType === type ? " is-active" : ""}`}
                        onClick={() => setSelectedType(type)}
                        aria-pressed={selectedType === type}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label className="contact-field">
                  <span>Project details *</span>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell us about your goals, timeline, and what success looks like..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </label>

                <button type="submit" className="primary-btn contact-form__submit">
                  <span>Send message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
