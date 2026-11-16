import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="projects-header">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-heading">A few things we&apos;ve made.</h2>
          </div>
          <a className="text-link" href="#contact">
            Have a project? <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div
                aria-label={`${project.name} project artwork`}
                className={`project-art project-art--${project.color}`}
                role="img"
              >
                <span aria-hidden="true">{project.monogram}</span>
              </div>
              <div className="project-meta">
                <h3>{project.name}</h3>
                <p>{project.category}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
