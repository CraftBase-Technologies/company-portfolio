import Image from "next/image";

const companies = [
  { name: "CraftBase", type: "craftbase" },
  { name: "Northstar", type: "northstar" },
  { name: "Form & Field", type: "form-field" },
  { name: "Common Ground", type: "common-ground" },
  { name: "Sunday Supply", type: "sunday-supply" },
  { name: "Openhouse", type: "openhouse" },
] as const;

export function TrustedCompanies() {
  return (
    <section className="trusted-companies" aria-label="Trusted companies">
      <div className="trusted-companies__inner">
        <p className="trusted-companies__label">Trusted by</p>
        <div className="trusted-companies__viewport">
          <div className="trusted-companies__track">
            {[0, 1].map((copyIndex) => (
              <div
                aria-hidden={copyIndex === 1}
                className="trusted-companies__copy"
                key={copyIndex}
              >
                {companies.map((company) => (
                  <div className="trusted-company" key={`${copyIndex}-${company.name}`}>
                    {company.type === "craftbase" ? (
                      <>
                        <span className="trusted-company__craftbase-mark" aria-hidden="true">
                          <Image
                            src="/images/company_logo.png"
                            alt=""
                            className="trusted-company__craftbase-logo"
                            width={32}
                            height={11}
                          />
                        </span>
                        <span>CraftBase</span>
                      </>
                    ) : (
                      <>
                        <span className={`trusted-company__monogram trusted-company__monogram--${company.type}`} aria-hidden="true">
                          {company.type === "northstar"
                            ? "N"
                            : company.type === "form-field"
                              ? "F"
                              : company.type === "common-ground"
                                ? "CG"
                                : company.type === "sunday-supply"
                                  ? "SS"
                                  : "O"}
                        </span>
                        <span>{company.name}</span>
                      </>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
