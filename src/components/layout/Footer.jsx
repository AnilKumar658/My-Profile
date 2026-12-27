import React from "react";
import { personalInfo } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-logo-text">{personalInfo.name}</p>
            <p className="footer-desc">{t("footer.tagline")}</p>
          </div>
          <ul className="footer-links">
            <li><a href="#about">{t("nav.about")}</a></li>
            <li><a href="#services">{t("deliverables.eyebrow").split("/")[1]?.trim() || "Services"}</a></li>
            <li><a href="#skills">{t("nav.skills")}</a></li>
            <li><a href="#projects">{t("nav.projects")}</a></li>
            <li><a href="#experience">{t("nav.experience")}</a></li>
            <li><a href="#education">{t("nav.education")}</a></li>
            <li><a href="#certifications">{t("nav.certifications")}</a></li>
            <li><a href="#contact">{t("nav.contact")}</a></li>
          </ul>
        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} {personalInfo.name}. {t("footer.rights")}</span>
          <div className="footer-social-row">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Icon name="github" size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-btn"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <Icon name="linkedin" size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="footer-icon-btn"
              aria-label="Send email"
              title="Email"
            >
              <Icon name="mail" size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
