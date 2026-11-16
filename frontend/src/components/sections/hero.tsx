export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Independent creative studio · Est. 2016</p>
          <h1>
            We turn
            <span aria-label="Ideas" className="word-rotator" role="img">
              <span className="word-rotator__word word-rotator__word--ideas">
                Ideas
              </span>
              <span className="word-rotator__word word-rotator__word--solutions">
                Solutions
              </span>
              <span className="word-rotator__word word-rotator__word--innovation">
                Innovation
              </span>
            </span>
            <br />
            into reality.
          </h1>
          <p className="hero-copy">
            We help ambitious teams turn complex challenges into clear,
            memorable digital experiences that grow with your business.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#projects">
              Explore our work
            </a>
            <a className="secondary-btn" href="#contact">
              Book a call
            </a>
          </div>
        </div>
        <div aria-label="Abstract Northstar illustration" className="hero-art" role="img">
          <div className="orbit" />
          <span aria-hidden="true" className="art-star">
            ✳
          </span>
          <span className="art-caption">Find your north</span>
        </div>
      </div>
    </section>
  );
}
