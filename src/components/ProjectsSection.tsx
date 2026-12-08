'use client';

import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';

function ProjectActionLinks({ project }: { project: ProjectItem }) {
  if (!project.githubUrl && !project.liveUrl) {
    return null;
  }

  return (
    <div className="project-links">
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-outline"
        >
          <span>GitHub</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </a>
      ) : null}

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm btn-primary"
        >
          <span>Live Demo</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </a>
      ) : null}
    </div>
  );
}

function ProjectDetailsDrawer({
  project,
  isOpen,
  onToggle,
}: {
  project: ProjectItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `project-details-${project.id}`;

  return (
    <div className="project-expandable">
      <div className="project-controls-row">
        <button
          type="button"
          className="project-details-toggle"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span>{isOpen ? 'Hide Project Details' : 'Project Details'}</span>
          <svg
            className={`chevron-icon${isOpen ? ' is-open' : ''}`}
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        <ProjectActionLinks project={project} />
      </div>

      <div id={panelId} className="project-details-panel" hidden={!isOpen}>
        <dl className="project-spec-list">
          {project.details.map((row) => (
            <div className="project-spec-row" key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    omnistock: true,
  });

  const featuredProject = PROJECTS.find((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  function toggleProject(id: string) {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <section className="section-block" id="projects" aria-labelledby="projects-heading">
      <div className="container editorial-grid">
        <div className="editorial-aside">
          <span className="section-index">04 / PROJECTS</span>
          <h2 className="section-title" id="projects-heading">
            Selected Work
          </h2>
          <p className="aside-note">
            Systems, web platforms, and embedded prototypes built across coursework, hackathons, and
            independent engineering.
          </p>
        </div>

        <div className="editorial-content">
          {featuredProject ? (
            <article className="project-featured-case" aria-labelledby="featured-project-title">
              <header className="featured-case-header">
                <div className="featured-case-meta">
                  <span className="case-kicker">{featuredProject.code}</span>
                  <span className="case-badge">Featured Case Study</span>
                </div>
                <span className="project-year">{featuredProject.year}</span>
              </header>

              <h3 className="featured-case-title" id="featured-project-title">
                {featuredProject.title}
              </h3>

              <p className="featured-case-summary">{featuredProject.summary}</p>

              {/* Minimal Architectural Topology Strip */}
              <div className="architecture-strip" aria-label="OmniStock service architecture">
                <div className="arch-node">
                  <span className="arch-label">Microservices</span>
                  <span className="arch-value">Inventory &middot; Product &middot; Order &middot; Auth</span>
                </div>
                <span className="arch-arrow" aria-hidden="true">
                  &rarr;
                </span>
                <div className="arch-node">
                  <span className="arch-label">Discovery &amp; API</span>
                  <span className="arch-value">Eureka &middot; REST APIs</span>
                </div>
                <span className="arch-arrow" aria-hidden="true">
                  &rarr;
                </span>
                <div className="arch-node">
                  <span className="arch-label">Data &amp; Cloud</span>
                  <span className="arch-value">PostgreSQL &middot; AWS</span>
                </div>
              </div>

              <ul className="project-highlights">
                {featuredProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <ul className="tech-tag-list" aria-label="Technologies used">
                {featuredProject.technologies.map((tech) => (
                  <li className="tech-tag" key={tech}>
                    {tech}
                  </li>
                ))}
              </ul>

              <ProjectDetailsDrawer
                project={featuredProject}
                isOpen={Boolean(expandedIds[featuredProject.id])}
                onToggle={() => toggleProject(featuredProject.id)}
              />
            </article>
          ) : null}

          <div className="projects-grid">
            {secondaryProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <header className="project-card-header">
                  <span className="case-kicker">{project.code}</span>
                  <span className="project-year">{project.year}</span>
                </header>

                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-summary">{project.summary}</p>

                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <ul className="tech-tag-list" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <li className="tech-tag" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <ProjectDetailsDrawer
                  project={project}
                  isOpen={Boolean(expandedIds[project.id])}
                  onToggle={() => toggleProject(project.id)}
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
