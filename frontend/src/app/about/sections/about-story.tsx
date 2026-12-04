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
            <span className="about-page-story__dash" aria-hidden="true" />
            <p className="eyebrow">Who we are</p>
          </div>

          <div className="about-page-story__copy-col">
            <p className="about-page-story__lead">
              We started CraftBase Technologies with a straightforward goal: make
              high-craft software engineering and practical AI accessible to teams
              that refuse to compromise on quality or speed.
            </p>
            <p className="about-page-story__body">
              Instead of bloated handoffs or rigid templates, we embed alongside
              your team as focused product builders — turning complex requirements
              into clear architecture, polished interfaces, and dependable releases.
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
