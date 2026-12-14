import Image from "next/image";

const teamMembers = [
  {
    name: "Kabir Hussain",
    role: "Software Engineer (Laravel)",
    focus: "Designing scalable backend APIs, data models, and production web systems.",
    imageSrc: "/images/kabir_hossain.png",
  },
  {
    name: "Porosh Hossain",
    role: "Software Engineer",
    focus: "Crafting full-stack web products with thoughtful interfaces and solid code.",
    imageSrc: "/images/porosh_islam.png",
  },
  {
    name: "Nabil Morshed",
    role: "Android Engineer",
    focus: "Building fast, reliable native Android experiences with clean architecture.",
    imageSrc: "/images/nabil_morshed.png",
  },
] as const;

export function AboutTeam() {
  return (
    <section className="section about-team-section" id="team" aria-labelledby="about-team-heading">
      <div className="container">
        <header className="about-team__header">
          <div className="about-team__eyebrow-wrap">
            <span className="about-team__dash" aria-hidden="true" />
            <p className="eyebrow">Our team</p>
          </div>
          <h2 className="section-heading about-team__heading" id="about-team-heading">
            The people behind the craft.
          </h2>
          <p className="about-team__subtitle">
            A focused engineering team committed to clean architecture, thoughtful
            design, and dependable delivery.
          </p>
        </header>

        <div className="about-team-grid" role="list">
          {teamMembers.map((member) => (
            <article className="team-member-card" key={member.name} role="listitem">
              <div className="team-member-card__media">
                <Image
                  alt={`${member.name} — ${member.role}`}
                  className="team-member-card__photo"
                  fill
                  sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  src={member.imageSrc}
                />
              </div>
              <div className="team-member-card__body">
                <h3 className="team-member-card__name">{member.name}</h3>
                <p className="team-member-card__role">{member.role}</p>
                <p className="team-member-card__focus">{member.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
