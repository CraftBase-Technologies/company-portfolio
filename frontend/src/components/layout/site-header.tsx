import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a aria-label="Northstar Studio home" className="brand" href="#">
          <Image
            alt="Northstar Studio logo"
            className="brand-logo"
            height={44}
            src="/images/company_logo.png"
            width={200}
          />
        </a>
        <nav aria-label="Main navigation" className="site-nav">
          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
          <a className="nav-cta" href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
