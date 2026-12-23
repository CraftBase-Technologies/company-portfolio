export function ContactIntro() {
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
            <linearGradient id="contactWaveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1ea044" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#a8d7b4" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="contactWaveGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a8d7b4" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#00693f" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <path
            d="M0,192 C240,118 460,268 740,214 C1020,160 1220,74 1440,128 L1440,360 L0,360 Z"
            fill="url(#contactWaveGrad1)"
          />
          <path
            d="M0,256 C280,310 540,176 840,224 C1120,268 1290,188 1440,204 L1440,360 L0,360 Z"
            fill="url(#contactWaveGrad2)"
          />
          <path
            d="M0,312 C320,258 640,336 980,292 C1190,265 1330,282 1440,298 L1440,360 L0,360 Z"
            fill="rgba(255, 255, 255, 0.08)"
          />
        </svg>
      </div>

      <div className="container">
        <p className="eyebrow">Contact CraftBase</p>
        <h1>
          Let&apos;s build something
          <br />
          great together.
        </h1>
        <p className="service-page-intro__copy">
          Tell us about your product idea, timeline, or engineering needs.
          You&apos;ll hear back directly from our core team within one business day.
        </p>
      </div>
    </section>
  );
}
