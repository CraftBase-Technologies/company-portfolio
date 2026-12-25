import Link from "next/link";

export function ServiceContact() {
  return (
    <section className="service-page-contact">
      <div className="container service-page-contact__inner">
        <div>
          <p className="eyebrow">Have a project in mind?</p>
          <h2>Let&apos;s make something meaningful.</h2>
        </div>
        <Link className="primary-btn service-page-contact__btn" href="/contact">
          Talk to our team
        </Link>
      </div>
    </section>
  );
}
