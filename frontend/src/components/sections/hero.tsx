export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Independent creative studio · Est. 2016</p>
          <h1>
            Good ideas,
            <br />
            <span>made matter.</span>
          </h1>
          <p className="hero-copy">
            We help ambitious teams turn complex challenges into clear,
            memorable digital experiences.
          </p>
          <a className="text-link" href="#work">
            Explore our work <span aria-hidden="true">↘</span>
          </a>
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
