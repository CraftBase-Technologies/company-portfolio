import Image from "next/image";

const teamProfiles = [
  {
    avatarClass: "hero-avatar--one",
    name: "Nabil Morshed",
    role: "Android Engineer",
    imageSrc: "/images/nabil_morshed.png",
  },
  {
    avatarClass: "hero-avatar--two",
    name: "Kabir Hossain",
    role: "Software Engineer (Laravel)",
    imageSrc: "/images/kabir_hossain.png",
  },
  {
    avatarClass: "hero-avatar--three",
    name: "Rakib Hossain Porosh",
    role: "Software Engineer",
    imageSrc: "/images/porosh_islam.png",
  },
  {
    avatarClass: "hero-avatar--four",
    name: "Rakib Hossain",
    role: "SQA Engineer",
    imageSrc: "/images/rakib.png",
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
          {teamProfiles.map(({ avatarClass, name, role, imageSrc }) => (
            <div className={`hero-avatar ${avatarClass}`} key={name} role="listitem">
              <div className="hero-avatar__image">
                <Image
                  src={imageSrc}
                  alt={name}
                  fill
                  sizes="194px"
                  className="hero-avatar__photo"
                />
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
