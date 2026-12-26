import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link aria-label="CraftBase Technologies home" className="footer-brand__logo" href="/">
              <Image
                alt="CraftBase Technologies"
                height={72}
                src="/images/company_logo.png"
                width={220}
              />
            </Link>
            <p className="footer-brand__description">
              Thoughtful digital products, designed and engineered to move
              businesses forward.
            </p>
            <div className="footer-social">
              <h2>Follow us</h2>
              <div className="footer-social__links">
                <a
                  aria-label="CraftBase Technologies on LinkedIn"
                  href="https://www.linkedin.com/"
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.4 9.5H7v11H3.4v-11Zm5.8 0h3.4V11h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.5v5.9H17v-5.2c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.7v5.3H9.2v-11Z" />
                  </svg>
                </a>
                <a
                  aria-label="CraftBase Technologies on Instagram"
                  href="https://www.instagram.com/"
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    viewBox="0 0 24 24"
                  >
                    <rect height="16" rx="4.5" width="16" x="4" y="4" />
                    <circle cx="12" cy="12" r="3.5" />
                    <circle cx="17.5" cy="6.8" fill="currentColor" r="1" stroke="none" />
                  </svg>
                </a>
                <a
                  aria-label="CraftBase Technologies on Facebook"
                  href="https://www.facebook.com/"
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14A22.7 22.7 0 0 0 14.3 3c-2.46 0-4.15 1.5-4.15 4.26v2.34H7.37v3.2h2.78V21h3.35Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <nav aria-label="Company" className="footer-column">
            <h2>Company</h2>
            <Link href="/about">About us</Link>
            <Link href="/services">Services</Link>
            <Link href="/workflow">Workflow</Link>
            <Link href="/projects">Our work</Link>
          </nav>

          <nav aria-label="Support" className="footer-column">
            <h2>Support</h2>
            <Link href="/#faq">FAQs</Link>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact us
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Email support
            </a>
          </nav>

          <nav aria-label="Legal and Policies" className="footer-column">
            <h2>Legal &amp; Policies</h2>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </nav>

          <div className="footer-column footer-contact">
            <h2>Contact</h2>
            <a
              className="footer-contact__item"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span aria-hidden="true" className="footer-contact__icon">
                <svg fill="none" viewBox="0 0 24 24">
                  <rect height="14" rx="2" width="18" x="3" y="5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </span>
              <span>craftbasetechnologies@gmail.com</span>
            </a>
            <a
              className="footer-contact__item"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=craftbasetechnologies%40gmail.com&su=Project%20inquiry"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span aria-hidden="true" className="footer-contact__icon">
                <svg fill="none" viewBox="0 0 24 24">
                  <path d="M7 17 4 20v-4.5A8 8 0 1 1 7 17Z" />
                  <path d="M8 12h8" />
                </svg>
              </span>
              <span>Tell us about your project</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CraftBase Technologies. All rights reserved.</p>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
