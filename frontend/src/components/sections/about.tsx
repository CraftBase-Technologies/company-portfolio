import { AboutStats } from "@/components/sections/about-stats";

export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div>
          <div aria-hidden="true" className="about-image-frame" />
        </div>
        <div>
          <h3 className="section-heading about-heading">
            <span>Where Innovation Meets</span>
            <span>Engineering Excellence</span>
            <span>and Business Success.</span>
          </h3>
          <AboutStats />
        </div>
      </div>
    </section>
  );
}
