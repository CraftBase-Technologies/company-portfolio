export function ServiceIntro() {
  return (
    <section className="service-page-intro about-page-intro">
      <div className="about-page-intro__waves" aria-hidden="true">
        <svg
          className="about-page-intro__wave-svg"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="serviceWaveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1ea044" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#a8d7b4" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="serviceWaveGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a8d7b4" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00693f" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <path
            d="M0,192 C240,118 460,268 740,214 C1020,160 1220,74 1440,128 L1440,360 L0,360 Z"
            fill="url(#serviceWaveGrad1)"
          />
          <path
            d="M0,256 C280,310 540,176 840,224 C1120,268 1290,188 1440,204 L1440,360 L0,360 Z"
            fill="url(#serviceWaveGrad2)"
          />
        </svg>
      </div>

      <div className="container">
        <p className="eyebrow">CraftBase services</p>
        <h1>
          Digital products,
          <br />
          built for what&apos;s next.
        </h1>
        <p className="service-page-intro__copy">
          From the first product idea to launch and beyond, we bring strategy,
          design, and engineering together to help your business move forward.
        </p>
      </div>
    </section>
  );
}
