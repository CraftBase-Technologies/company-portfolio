import Link from "next/link";

export function AboutCTA() {
  return (
    <section className="section about-page-cta">
      <div className="container about-page-cta__inner">
        <div>
          <p className="eyebrow">Work with us</p>
          <h2 className="section-heading">Have a product in mind?</h2>
        </div>
        <div className="about-page-cta__actions">
          <a
            className="primary-btn"
            href="mailto:hello@craftbase.tech?subject=Book%20a%20call"
          >
            Book a call
          </a>
          <Link className="secondary-btn" href="/services">
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
