import Image from "next/image";

const teamProfiles = [
  {
    avatarClass: "hero-avatar--one",
    name: "Nabil Morshed",
    role: "Android Engineer",
  },
  {
    avatarClass: "hero-avatar--two",
    name: "Kabir Hussain",
    role: "Software Engineer (Laravel)",
  },
  {
    avatarClass: "hero-avatar--three",
    name: "Rakib Hossain Porosh",
    role: "Software Engineer",
  },
  {
    avatarClass: "hero-avatar--four",
    name: "Rakibul Islam Rakib",
    role: "SQA Engineer",
  },
];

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
        <div aria-label="Our team" className="hero-people" role="list">
          {teamProfiles.map(({ avatarClass, name, role }, index) => (
            <div className={`hero-avatar ${avatarClass}`} key={name} role="listitem">
              <div className="hero-avatar__image">
                {index === 0 ? (
                  <Image
                    src="/images/nabil_morshed.png"
                    alt="Nabil Morshed"
                    fill
                    sizes="142px"
                    className="hero-avatar__photo"
                  />
                ) : (
                  // Fallback SVG for other team members
                  <svg
                    aria-hidden="true"
                    className="hero-avatar__portrait"
                    viewBox="0 0 120 120"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="60" cy="60" r="60" fill="var(--avatar-bg)" />
                    <path
                      d="M17 120c2-24 18-38 43-38s41 14 43 38"
                      fill="var(--avatar-shirt)"
                    />
                    <path d="M51 74h18v20H51z" fill="var(--avatar-skin)" />
                    <path
                      d="M35 46c0-20 11-31 26-31s26 11 26 31v14c0 18-12 30-26 30S35 78 35 60z"
                      fill="var(--avatar-skin)"
                    /> 
                    {index === 1 && (
                      <path
                        d="M33 53c-7-21 4-40 27-40s34 19 27 40l-5-8-5-15c-10 9-24 13-40 14z"
                        fill="var(--avatar-hair)"
                      />
                    )}
                    {index === 2 && (
                      <path
                        d="M34 50c-3-21 8-37 27-37 18 0 29 15 26 37l-7-8-3 36-8 8 1-27c-11 5-23 5-35 0l1 27-8-8-2-36z"
                        fill="var(--avatar-hair)"
                      />
                    )}
                    {index === 3 && (
                      <path
                        d="M35 52c-4-22 7-39 25-39 19 0 30 16 26 39l-7-8-3-15c-9 7-23 10-39 11z"
                        fill="var(--avatar-hair)"
                      />
                    )}
                    <path
                      d="M46 57h3m22 0h3"
                      fill="none"
                      stroke="#34352f"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M54 72c4 3 8 3 12 0"
                      fill="none"
                      stroke="#9e6257"
                      strokeLinecap="round"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </div>
              <div className="hero-avatar__tag">
                <span className="hero-avatar__name">{name}</span>
                <span className="hero-avatar__role">{role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
