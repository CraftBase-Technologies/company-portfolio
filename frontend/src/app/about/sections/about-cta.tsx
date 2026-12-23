import Link from "next/link";

export function AboutCTA() {
  return (
    <section className="about-page-cta">
      <div className="container about-page-cta__inner">
        <div className="about-page-cta__copy">
          <p className="eyebrow">Work with us</p>
          <h2 className="about-page-cta__heading">Have a product in mind?</h2>
        </div>
        <div className="about-page-cta__actions">
          <a
            className="primary-btn"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com&su=Book%20a%20call"
            target="_blank"
            rel="noopener noreferrer"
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
