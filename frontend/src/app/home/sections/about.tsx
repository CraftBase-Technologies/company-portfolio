import Image from "next/image";
import { AboutStats } from "./about-stats";

export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div>
          <div className="about-image-frame">
            <Image
              alt="CraftBase Technologies office"
              className="about-image"
              fill
              sizes="(max-width: 760px) 320px, 40vw"
              src="/images/office_image.jpeg"
            />
          </div>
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
