import React from "react";
import { educationData } from "../../data/career";
import { useLanguage } from "../../hooks/useLanguage";

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t("education.eyebrow")}</span>
          <h2 className="section-title">{t("education.title")}</h2>
          <p className="section-desc">{t("education.desc")}</p>
        </div>

        <div className="edu-grid">
          {educationData.map((edu, idx) => (
            <div key={idx} className="edu-card">
              <div className="edu-card-top">
                <span className="edu-score-badge">{edu.score}</span>
                <span className="edu-tier-badge">{edu.badge}</span>
              </div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <h4 className="edu-institution">{edu.institution}</h4>
              <div className="edu-meta-row">
                <span>{edu.year}</span>
                <span>•</span>
                <span>{edu.location}</span>
              </div>
              <p className="edu-details">{edu.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
