import Link from "next/link";

export function ServiceContact() {
  return (
    <section className="service-page-contact">
      <div className="container service-page-contact__inner">
        <div>
          <p className="eyebrow">Have a project in mind?</p>
          <h2>Let&apos;s make something meaningful.</h2>
        </div>
        <Link className="service-page-contact__link" href="/contact">
          Talk to our team <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
