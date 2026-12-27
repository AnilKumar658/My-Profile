import React, { useState } from "react";
import { projects } from "../../data/projects";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";

export function ProjectsSection({ onSelectProject }) {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("All");

  const projectCategories = [
    { id: "All", label: t("projects.allProjects"), icon: "terminal", count: projects.length },
    {
      id: "Full-Stack & AI",
      label: t("projects.fullstack"),
      icon: "code",
      count: projects.filter((p) => p.category === "Full-Stack & AI").length
    },
    {
      id: "AI & Machine Learning",
      label: t("projects.aiMl"),
      icon: "brain",
      count: projects.filter((p) => p.category === "AI & Machine Learning").length
    }
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t("projects.eyebrow")}</span>
          <h2 className="section-title">{t("projects.title")}</h2>
          <p className="section-desc">{t("projects.desc")}</p>
        </div>

        <div className="projects-filter-bar">
          {projectCategories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${activeFilter === cat.id ? "active" : ""}`}
              onClick={() => setActiveFilter(cat.id)}
              aria-pressed={activeFilter === cat.id}
            >
              <Icon name={cat.icon} size={14} />
              <span>{cat.label}</span>
              <span className="filter-count-badge">{cat.count}</span>
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.featured ? "featured-card" : ""}`}
            >
              {project.image && (
                <button
                  type="button"
                  className={`project-media-btn ${project.imageFit === "contain" ? "is-contain" : ""}`}
                  style={project.imageBg ? { background: project.imageBg } : undefined}
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    className={`project-media-img ${project.imageFit === "contain" ? "is-contain" : ""}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="project-media-caption">
                    <span>{t("projects.deepDiveBtn")}</span>
                    <Icon name="arrow-right" size={13} />
                  </span>
                </button>
              )}

              <div className="project-card-body">
                <div className="project-card-top">
                  <div className="project-index-row">
                    <span className="project-index">{project.index}</span>
                    <span className="project-badge">{project.badge}</span>
                    <span className="project-period">{project.period}</span>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-icon-link"
                    aria-label={`View ${project.title} on GitHub`}
                    title="View GitHub"
                  >
                    <Icon name="github" size={16} />
                  </a>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>

                  {project.stats && (
                    <div className="project-stats-pill-row">
                      {Object.entries(project.stats).slice(0, 3).map(([k, v], i) => (
                        <div key={i}>
                          <span className="stat-pill-label">{k.toUpperCase()}</span>
                          <span className="stat-pill-val">{v}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="project-tags">
                    {project.tags.slice(0, 8).map((tag, i) => (
                      <span key={i} className="tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-card-footer">
                  <button
                    className="deep-dive-btn"
                    onClick={() => onSelectProject(project)}
                  >
                    <span>{t("projects.deepDiveBtn")}</span>
                    <Icon name="arrow-right" size={14} />
                  </button>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    {t("projects.githubBtn")}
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
