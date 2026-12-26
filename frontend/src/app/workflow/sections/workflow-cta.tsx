import Link from "next/link";

export function WorkflowCTA() {
  return (
    <section className="about-page-cta">
      <div className="container about-page-cta__inner">
        <div className="about-page-cta__copy">
          <p className="eyebrow">Start step 01</p>
          <h2 className="about-page-cta__heading">Ready to kick off your project?</h2>
        </div>
        <div className="about-page-cta__actions">
          <Link className="primary-btn" href="/contact">
            Start a conversation
          </Link>
          <Link className="secondary-btn" href="/services">
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
