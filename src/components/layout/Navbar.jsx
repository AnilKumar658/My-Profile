import React from "react";
import { personalInfo } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";
import { ThemeToggle } from "../ui/ThemeToggle";
import { BrandLogo } from "../ui/BrandLogo";

export function Navbar({ scrolled, mobileMenuOpen, onToggleMobileMenu, onOpenResume }) {
  const { t } = useLanguage();

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        <a href="#" className="brand-logo" title={`${personalInfo.name} — Home`}>
          <BrandLogo size={34} />
          <div className="brand-text-wrap">
            <span className="brand-name">
              Anil Kumar <span className="brand-accent">Garlapati</span>
            </span>
            <span className="brand-title">Software Engineer</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#about">{t("nav.about")}</a>
          <a href="#skills">{t("nav.skills")}</a>
          <a href="#projects">{t("nav.projects")}</a>
          <a href="#experience">{t("nav.experience")}</a>
          <a href="#education">{t("nav.education")}</a>
          <a href="#certifications">{t("nav.certifications")}</a>
          <a href="#contact">{t("nav.contact")}</a>
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <LanguageSwitcher />

          <button
            onClick={onOpenResume}
            className="btn-nav-resume"
            title="Preview, Download or Share Resume"
            id="nav-resume-btn"
          >
            <Icon name="file-text" size={14} />
            <span>{t("nav.resume")}</span>
          </button>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-icon-btn nav-social-btn"
            aria-label="GitHub profile"
            title="GitHub Profile"
          >
            <Icon name="github" size={16} />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-icon-btn nav-social-btn"
            aria-label="LinkedIn profile"
            title="LinkedIn Profile"
          >
            <Icon name="linkedin" size={16} />
          </a>

          <a href="#contact" className="btn btn-primary btn-hire-me">
            <span>{t("nav.hireMe")}</span>
          </a>

          <button
            className="mobile-menu-toggle"
            onClick={onToggleMobileMenu}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
