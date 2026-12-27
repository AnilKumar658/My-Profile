import React from "react";
import { personalInfo } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";
import { InteractiveTerminal } from "../ui/InteractiveTerminal";

export function HeroSection({ onOpenResume }) {
  const { t } = useLanguage();

  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-status-pill">
            <span className="status-pulse-dot" />
            <span>{t("hero.status")}</span>
          </div>

          <h1 className="hero-headline">
            {t("hero.headlineStart")}{" "}
            <span className="gradient-text">{t("hero.headlineGradient")}</span>{" "}
            {t("hero.headlineEnd")}
          </h1>

          <p className="hero-tagline">{t("hero.tagline")}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>{t("hero.exploreWork")}</span>
              <Icon name="arrow-right" size={16} />
            </a>
            <button
              onClick={onOpenResume}
              className="btn btn-secondary"
              title="Preview, Download or Share Resume"
              id="hero-resume-btn"
            >
              <Icon name="file-text" size={16} />
              <span>{t("hero.resumeCv")}</span>
            </button>
            <a href="#contact" className="btn btn-ghost">
              <Icon name="mail" size={16} />
              <span>{t("hero.getInTouch")}</span>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon name="github" size={16} />
              <span>{t("hero.githubRepos")}</span>
            </a>
          </div>

          <div className="hero-stats-row">
            {personalInfo.stats.map((s, i) => (
              <div key={i} className="stat-item">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">
                  {i === 0
                    ? t("hero.stats.experience")
                    : i === 1
                    ? t("hero.stats.cgpa")
                    : i === 2
                    ? t("hero.stats.repos")
                    : t("hero.stats.certifications")}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-terminal-wrap">
          <InteractiveTerminal />
        </div>
      </div>
    </section>
  );
}
