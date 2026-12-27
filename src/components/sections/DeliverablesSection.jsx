import React from "react";
import { deliverables } from "../../data/deliverables";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";

export function DeliverablesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="section deliverables-section">
      <div className="container">
        <div className="deliverables-top-row">
          <div className="section-header deliverables-header">
            <span className="section-eyebrow">{t("deliverables.eyebrow")}</span>
            <h2 className="section-title">{t("deliverables.title")}</h2>
            <p className="section-desc">{t("deliverables.desc")}</p>
          </div>
          <a href="#contact" className="btn btn-secondary deliverables-cta">
            <span>{t("deliverables.cta")}</span>
            <Icon name="arrow-right" size={15} />
          </a>
        </div>

        <div className="deliverables-grid">
          {deliverables.map((item) => (
            <article key={item.index} className="deliverable-card">
              <div className="deliverable-card-head">
                <div className="deliverable-icon">
                  <Icon name={item.icon} size={18} />
                </div>
                <span className="deliverable-index">{item.index}</span>
              </div>

              <h3 className="deliverable-title">{item.title}</h3>
              <p className="deliverable-summary">{item.summary}</p>

              <ul className="deliverable-list">
                {item.items.map((point, idx) => (
                  <li key={idx}>
                    <Icon name="check" size={14} className="deliverable-check" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
