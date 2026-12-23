import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/app/home/data/projects";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProjectsCTA } from "../sections/projects-cta";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return { title: "Project Not Found | CraftBase Technologies" };
  }

  return {
    title: `${project.name} | Projects | CraftBase Technologies`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const currentIndex = projects.findIndex((item) => item.id === id);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const otherProjects = projects.filter((item) => item.id !== project.id);

  return (
    <>
      <SiteHeader solid />
      <main>
        {/* Dark Emerald Wave Header */}
        <section className="service-page-intro about-page-intro project-detail-intro">
          <div className="about-page-intro__waves" aria-hidden="true">
            <svg
              className="about-page-intro__wave-svg"
              viewBox="0 0 1440 360"
              preserveAspectRatio="none"
              fill="none"
            >
              <defs>
                <linearGradient id="detailWaveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1ea044" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#a8d7b4" stopOpacity="0.12" />
                </linearGradient>
                <linearGradient id="detailWaveGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#a8d7b4" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#00693f" stopOpacity="0.35" />
                </linearGradient>
              </defs>
              <path
                d="M0,192 C240,118 460,268 740,214 C1020,160 1220,74 1440,128 L1440,360 L0,360 Z"
                fill="url(#detailWaveGrad1)"
              />
              <path
                d="M0,256 C280,310 540,176 840,224 C1120,268 1290,188 1440,204 L1440,360 L0,360 Z"
                fill="url(#detailWaveGrad2)"
              />
              <path
                d="M0,312 C320,258 640,336 980,292 C1190,265 1330,282 1440,298 L1440,360 L0,360 Z"
                fill="rgba(255, 255, 255, 0.08)"
              />
            </svg>
          </div>

          <div className="container">
            <div className="project-detail-breadcrumbs">
              <Link href="/projects" className="project-detail-back">
                ← All projects
              </Link>
              <span aria-hidden="true">/</span>
              <span>{project.name}</span>
            </div>

            <p className="eyebrow">{project.eyebrow}</p>
            <h1>{project.title}</h1>
            <p className="service-page-intro__copy">{project.description}</p>

            <div className="projects-page-intro__links">
              <a
                className="service-page-link"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit {project.displayUrl} <span aria-hidden="true">↗</span>
              </a>
              <a
                className="service-page-link projects-page-intro__home-link"
                href={project.inquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask about this project <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* Project Overview + Browser Preview + Deliverables */}
        <section className="section project-detail-body">
          <div className="container">
            <div className="project-detail-grid">
              <div className="project-detail-info">
                <div className="project-detail-meta-bar">
                  <div>
                    <span className="project-detail-meta-label">Category</span>
                    <strong>{project.category}</strong>
                  </div>
                  <div>
                    <span className="project-detail-meta-label">Year</span>
                    <strong>{project.year}</strong>
                  </div>
                  <div>
                    <span className="project-detail-meta-label">Live Site</span>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.displayUrl} ↗
                    </a>
                  </div>
                </div>

                <h2 className="project-detail-subheading">Overview</h2>
                <p className="project-detail-overview">{project.overview}</p>

                <h3 className="project-detail-subheading">Key Highlights</h3>
                <ul className="project-detail-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <span className="service-showcase-card__dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="projects-tags-row" role="list">
                  {project.tags.map((tag) => (
                    <span className="projects-tag-pill" key={tag} role="listitem">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-detail-preview">
                <div className="project-browser-frame">
                  <div className="project-browser-screen">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.name} interface preview`}
                      className="project-browser-img"
                    />
                  </div>
                  <div className="project-browser-bottom-bar">
                    <span className="project-browser-name">{project.name}</span>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-browser-url-link"
                    >
                      <span>{project.displayUrl}</span>
                      <span className="url-arrow" aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Previous / Next Project Switcher */}
            <nav className="project-detail-pager" aria-label="Navigate between projects">
              <Link href={`/projects/${prevProject.id}`} className="project-detail-pager__link">
                <span className="project-detail-pager__dir">← Previous project</span>
                <strong className="project-detail-pager__name">{prevProject.name}</strong>
              </Link>
              <Link href="/projects" className="project-detail-pager__all">
                View all {projects.length} projects
              </Link>
              <Link
                href={`/projects/${nextProject.id}`}
                className="project-detail-pager__link project-detail-pager__link--next"
              >
                <span className="project-detail-pager__dir">Next project →</span>
                <strong className="project-detail-pager__name">{nextProject.name}</strong>
              </Link>
            </nav>

            {/* Connected Other Projects Strip */}
            <div className="project-detail-more">
              <h2 className="project-detail-subheading">Explore other projects</h2>
              <div className="project-detail-more__grid">
                {otherProjects.map((item) => (
                  <Link
                    key={item.id}
                    href={`/projects/${item.id}`}
                    className="project-detail-more__card"
                  >
                    <span className="project-detail-more__cat">{item.category}</span>
                    <strong>{item.name}</strong>
                    <span className="project-detail-more__arrow">View project →</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ProjectsCTA />
      </main>
      <SiteFooter />
    </>
  );
}
