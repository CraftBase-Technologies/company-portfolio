const services = [
  { name: "Brand strategy", detail: "Positioning · Naming · Identity" },
  { name: "Digital experiences", detail: "Websites · Product design · UX" },
  { name: "Creative direction", detail: "Campaigns · Art direction · Content" },
  { name: "Development", detail: "Frontend · Creative technology · Support" },
];

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container services-grid">
        <div>
          <p className="eyebrow">What we do</p>
          <h2 className="section-heading">From first thought to final detail.</h2>
        </div>
        <ul className="service-list">
          {services.map((service) => (
            <li key={service.name}>
              {service.name}
              <span>{service.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
