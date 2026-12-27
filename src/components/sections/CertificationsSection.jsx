import React from "react";
import { certificationsData } from "../../data/credentials";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";

export function CertificationsSection() {
  const { t } = useLanguage();

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t("certifications.eyebrow")}</span>
          <h2 className="section-title">{t("certifications.title")}</h2>
          <p className="section-desc">{t("certifications.desc")}</p>
        </div>

        <div className="cert-featured-list">
          {certificationsData.map((cert, idx) => (
            <article key={idx} className="cert-featured-card">
              <div className="cert-featured-main">
                <div className="cert-featured-top">
                  <div className="cert-icon">
                    <Icon name="shield-check" size={20} />
                  </div>
                  <div className="cert-badges-group">
                    <span className="cert-issuer-pill">{cert.issuer}</span>
                    {cert.code && <span className="cert-code-pill">{cert.code}</span>}
                  </div>
                </div>

                <h3 className="cert-featured-title">{cert.title}</h3>
                <p className="cert-featured-desc">{cert.description}</p>

                <div className="cert-featured-meta">
                  <span>{cert.date}</span>
                  <span className="cert-meta-sep">•</span>
                  <span className="cert-id-text">ID: {cert.credentialId}</span>
                </div>
              </div>

              <div className="cert-featured-action">
                {cert.link && cert.link !== "#" && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>{t("certifications.verifyLink")}</span>
                    <Icon name="external-link" size={15} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
