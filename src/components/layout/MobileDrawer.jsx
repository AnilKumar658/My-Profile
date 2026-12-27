import React from "react";
import { personalInfo, resumeData } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";
import { ThemeToggle } from "../ui/ThemeToggle";
import { BrandLogo } from "../ui/BrandLogo";

export function MobileDrawer({ isOpen, onClose, onOpenResume }) {
  const { t } = useLanguage();

  return (
    <div
      className={`mobile-drawer-overlay ${isOpen ? "open" : ""}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      inert={!isOpen || undefined}
    >
      <div className="mobile-drawer-content" onClick={(e) => e.stopPropagation()}>
        <div className="mobile-drawer-header">
          <div className="brand-logo">
            <BrandLogo size={34} />
            <div className="brand-text-wrap">
              <span className="brand-name">
                Anil Kumar <span className="brand-accent">Garlapati</span>
              </span>
              <span className="brand-title">Software Engineer</span>
            </div>
          </div>
          <div className="mobile-drawer-controls">
            <ThemeToggle />
            <LanguageSwitcher isMobile={true} />
            <button
              className="mobile-drawer-close"
              onClick={onClose}
              aria-label="Close menu"
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        </div>

        <div className="mobile-drawer-body">
          <nav className="mobile-nav-links" aria-label="Mobile navigation">
            <a href="#about" onClick={onClose}>
              <Icon name="layers" size={16} />
              <span>{t("nav.about")}</span>
            </a>
            <a href="#services" onClick={onClose}>
              <Icon name="check" size={16} />
              <span>{t("deliverables.eyebrow").split("/")[1]?.trim() || "What I Deliver"}</span>
            </a>
            <a href="#skills" onClick={onClose}>
              <Icon name="code" size={16} />
              <span>{t("nav.skills")}</span>
            </a>
            <a href="#projects" onClick={onClose}>
              <Icon name="terminal" size={16} />
              <span>{t("nav.projects")}</span>
            </a>
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                onClose();
                onOpenResume();
              }}
              className="mobile-nav-resume-item"
            >
              <Icon name="file-text" size={16} />
              <span>{t("nav.resume")}</span>
              <span className="mobile-pill-badge">PDF</span>
            </a>
            <a href="#experience" onClick={onClose}>
              <Icon name="database" size={16} />
              <span>{t("nav.experience")}</span>
            </a>
            <a href="#education" onClick={onClose}>
              <Icon name="award" size={16} />
              <span>{t("nav.education")}</span>
            </a>
            <a href="#certifications" onClick={onClose}>
              <Icon name="shield-check" size={16} />
              <span>{t("nav.certifications")}</span>
            </a>
            <a href="#contact" onClick={onClose}>
              <Icon name="mail" size={16} />
              <span>{t("nav.contact")}</span>
            </a>
          </nav>

          <div className="mobile-drawer-cta-wrap">
            <div className="mobile-resume-action-row">
              <button
                className="btn btn-primary"
                style={{ width: "100%" }}
                onClick={() => {
                  onClose();
                  onOpenResume();
                }}
              >
                <Icon name="file-text" size={15} />
                <span>{t("resumeShowcase.previewBtn")}</span>
              </button>
              <a
                href={resumeData.driveDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ width: "100%" }}
                onClick={onClose}
              >
                <Icon name="download" size={15} />
                <span>{t("resumeShowcase.downloadBtn")}</span>
              </a>
            </div>

            <div className="mobile-social-row">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-social-btn"
                title="GitHub Profile"
              >
                <Icon name="github" size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-social-btn"
                title="LinkedIn Profile"
              >
                <Icon name="linkedin" size={16} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="mobile-social-btn"
                title="Send Email"
              >
                <Icon name="mail" size={16} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
