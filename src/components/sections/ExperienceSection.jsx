import React from "react";
import { experienceData } from "../../data/career";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t("experience.eyebrow")}</span>
          <h2 className="section-title">{t("experience.title")}</h2>
          <p className="section-desc">{t("experience.desc")}</p>
        </div>

        <div className="timeline-container">
          {experienceData.map((item, idx) => (
            <div key={idx} className="timeline-card">
              <span className="timeline-dot" />
              <div className="timeline-header">
                <div className="timeline-heading-group">
                  <h3 className="timeline-role">{item.role}</h3>
                  <div className="timeline-org-row">
                    <span className="timeline-org">{item.organization}</span>
                    <span className="timeline-location">• {item.location}</span>
                  </div>
                </div>
                <div className="timeline-period-group">
                  <span className="timeline-period">{item.period}</span>
                  {item.type && <span className="timeline-type">{item.type}</span>}
                </div>
              </div>
              <p className="timeline-desc">{item.description}</p>
              <ul className="timeline-highlights">
                {item.highlights.map((h, hIdx) => (
                  <li key={hIdx}>
                    <Icon name="check" size={14} className="bullet-icon" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
