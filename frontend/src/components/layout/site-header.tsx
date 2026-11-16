export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a aria-label="Northstar Studio home" className="wordmark" href="#">
          northstar<span>.</span>
        </a>
        <nav aria-label="Main navigation" className="site-nav">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a className="nav-cta" href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
