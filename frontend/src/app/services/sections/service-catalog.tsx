import { services } from "@/data/services";

export function ServiceCatalog() {
  return (
    <section aria-labelledby="service-catalog-heading" className="service-catalog">
      <div className="container">
        <header className="service-catalog__heading">
          <p className="eyebrow">What we do</p>
          <h2 className="section-heading" id="service-catalog-heading">
            The right expertise for every step.
          </h2>
        </header>
        <div className="service-catalog__grid">
          {services.map((service, index) => (
            <article className="service-detail-card" key={service.name}>
              <p className="service-detail-card__number">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3>{service.name}</h3>
              <p className="service-detail-card__description">
                {service.description}
              </p>
              <ul>
                {service.coreServices.map((offering) => (
                  <li key={offering}>{offering}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
