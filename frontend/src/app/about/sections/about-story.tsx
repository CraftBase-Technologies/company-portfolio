const principles = [
  {
    number: "01",
    tag: "Craft & Quality",
    title: "Senior-first engineering",
    description:
      "Every project is led by experienced engineers who care about clean architecture, maintainable code, and long-term performance.",
  },
  {
    number: "02",
    tag: "Transparency",
    title: "Direct collaboration",
    description:
      "No layers of account managers. You work directly with the engineers and designers building your product, every single week.",
  },
  {
    number: "03",
    tag: "Longevity",
    title: "Built for real-world scale",
    description:
      "From bilingual consumer marketplaces to enterprise AI workflows, we ship software designed to handle real users from day one.",
  },
];

export function AboutStory() {
  return (
    <section className="section about-page-story" id="about-story">
      <div className="container">
        <div className="about-page-story__top">
          <div className="about-page-story__eyebrow-wrap">
            <p className="eyebrow">Who we are</p>
          </div>

          <div className="about-page-story__copy-col">
            <p className="about-page-story__body">
              At CraftBase Technologies, we believe great software should be built on engineering excellence, not compromises. We work with businesses and ambitious founders to turn ideas into reliable, scalable digital products without the unnecessary complexity and overhead of traditional software development. Based in Bangladesh, we leverage a talented engineering team and a global mindset to deliver solutions that balance quality, efficiency, and cost-effectiveness. <br/> <br/>
              We choose an engineering-first approach over a volume-driven model. By keeping our teams lean, collaborative, and technically focused, we ensure that every project receives the attention it deserves. From initial planning to final deployment, our engineers stay closely involved throughout the process, prioritizing clean architecture, thoughtful problem-solving, and long-term maintainability. We don&apos;t just build software to meet today&apos;s requirements; we build technology that grows with your business.
            </p>
          </div>
        </div>

        <div className="about-values-grid">
          {principles.map((item) => (
            <article className="about-value-card" key={item.number}>
              <div className="about-value-card__meta">
                <span className="about-value-card__num">{item.number}</span>
                <span className="about-value-card__tag">{item.tag}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
