"use client";

import Link from "next/link";
import { useState } from "react";
import { projects } from "@/app/home/data/projects";

const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];

export function ProjectsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section
      className="section projects-catalog-section"
      id="projects-catalog"
      aria-labelledby="projects-catalog-heading"
    >
      <div className="container">
        <div className="projects-catalog__header">
          <div>
            <p className="eyebrow">All projects</p>
            <h2 className="section-heading projects-catalog__heading" id="projects-catalog-heading">
              Products we&apos;ve built together.
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="projects-filter-tabs" role="tablist" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`projects-filter-tab${selectedCategory === category ? " is-active" : ""}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Project Jump Strip connecting all projects directly */}
        <nav className="projects-quick-nav" aria-label="Direct project links">
          <span className="projects-quick-nav__label">Jump to project:</span>
          <div className="projects-quick-nav__links">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="projects-quick-nav__pill"
              >
                <span>{project.name}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </nav>

        {/* Connected Project Cards Grid */}
        <div className="projects-catalog-grid">
          {filteredProjects.map((project) => (
            <article className="projects-catalog-card" key={project.id}>
              <Link href={`/projects/${project.id}`} className="projects-catalog-card__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${project.name} interface preview`}
                  className="projects-catalog-card__img"
                />
                <span className="projects-catalog-card__category">{project.category}</span>
              </Link>

              <div className="projects-catalog-card__body">
                <div className="projects-catalog-card__meta">
                  <span className="projects-catalog-card__name">{project.name}</span>
                  <span className="projects-catalog-card__year">{project.year}</span>
                </div>

                <h3 className="projects-catalog-card__title">
                  <Link href={`/projects/${project.id}`}>{project.title}</Link>
                </h3>

                <p className="projects-catalog-card__desc">{project.description}</p>

                <div className="projects-tags-row" role="list">
                  {project.tags.map((tag) => (
                    <span className="projects-tag-pill" key={tag} role="listitem">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="projects-catalog-card__actions">
                  <Link href={`/projects/${project.id}`} className="projects-case-study-btn">
                    <span>View project</span>
                    <span className="btn-arrow" aria-hidden="true">→</span>
                  </Link>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
