import React from "react";
import { personalInfo } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";

export function AboutSection() {
  const { t } = useLanguage();

  const facts = [
    { label: t("about.facts.focus"), value: t("about.facts.focusVal") },
    { label: t("about.facts.role"), value: t("about.facts.roleVal") },
    { label: t("about.facts.certified"), value: "SAP Joule Studio (C_JSD)" },
    { label: t("about.facts.location"), value: t("about.facts.locationVal") },
    { label: t("about.facts.email"), value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: t("about.facts.availability"), value: t("about.facts.availabilityVal"), isStatus: true }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header about-section-header">
          <span className="section-eyebrow">{t("about.eyebrow")}</span>
          <h2 className="section-title">{t("about.title")}</h2>
        </div>

        <div className="about-editorial-grid">
          <div className="about-editorial-copy">
            <p className="about-lead">{t("about.lead1")}</p>
            <p className="about-lead">{t("about.lead2")}</p>

            <div className="about-principles">
              <div>
                <span className="about-principle-title">{t("about.p1Title")}</span>
                <p className="about-principle-desc">{t("about.p1Desc")}</p>
              </div>
              <div>
                <span className="about-principle-title">{t("about.p2Title")}</span>
                <p className="about-principle-desc">{t("about.p2Desc")}</p>
              </div>
            </div>
          </div>

          <aside className="about-facts-card" aria-label={t("about.facts.heading")}>
            <div className="about-facts-header">{t("about.facts.heading")}</div>
            <dl className="about-facts-list">
              {facts.map((fact) => (
                <div key={fact.label} className="about-fact-row">
                  <dt>{fact.label}</dt>
                  <dd className={fact.isStatus ? "about-status-val" : ""}>
                    {fact.href ? (
                      <a href={fact.href} className="about-fact-link">
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
