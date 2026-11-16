const plans = [
  {
    name: "Starter",
    price: "$1.2k",
    description: "For early-stage companies that need a sharper digital presence.",
    features: ["Landing page", "Brand direction", "1 revision round"],
  },
  {
    name: "Growth",
    price: "$3.5k",
    description: "For teams ready to launch a stronger product story and conversion flow.",
    features: ["Multi-page site", "Messaging design", "Conversion-focused UX", "Launch support"],
    featured: true,
  },
  {
    name: "Scale",
    price: "$7k+",
    description: "For ambitious brands that need strategy, design, and execution together.",
    features: ["Custom roadmap", "Design system", "Priority collaboration", "Ongoing optimization"],
  },
];

export function Pricing() {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="container">
        <div className="projects-header">
          <div>
            <p className="eyebrow">Simple pricing</p>
            <h2 className="section-heading">Flexible support for every stage.</h2>
          </div>
          <a className="text-link" href="#contact">
            Book a call <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className={`pricing-card${plan.featured ? " pricing-card--featured" : ""}`} key={plan.name}>
              <div className="pricing-header">
                <p>{plan.name}</p>
                <strong>{plan.price}</strong>
              </div>
              <p className="pricing-description">{plan.description}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
