export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-message">
          <h1>
            <span>We turn</span>
            <span aria-label="Possibility" className="word-rotator" role="img">
              <span className="word-rotator__word word-rotator__word--possibility">
                Possibility
              </span>
              <span className="word-rotator__word word-rotator__word--solutions">
                Solutions
              </span>
              <span className="word-rotator__word word-rotator__word--innovation">
                Innovation
              </span>
            </span>
            <span>into reality.</span>
          </h1>
          <p className="hero-copy">
            As a trusted software development company, CraftBase Technologies combines engineering expertise,
            scalable software solutions, and AI development to turn complex ideas into reliable digital products.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#projects">
              Explore our work
            </a>
            <a className="secondary-btn" href="mailto:hello@craftbase.tech?subject=Book%20a%20call">
              Book a call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
