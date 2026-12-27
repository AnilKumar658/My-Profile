import React, { useEffect, useState } from "react";
import { Icon } from "../ui/Icons";
import { resumeData } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";

export const ResumeModal = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [resumeTab, setResumeTab] = useState("summary");

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(resumeData.driveViewUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="resume-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <div className="resume-modal-title-wrap">
            <div className="resume-badge">
              <Icon name="file-text" size={13} />
              <span>{t("modals.resumeModal.badge", "RESUME")}</span>
            </div>
            <h3 id="resume-modal-title" className="resume-modal-title">
              {t("modals.resumeModal.title", "Anil Kumar Garlapati — Resume")}
            </h3>
            <span className="resume-modal-subtitle">
              {t("modals.resumeModal.subtitle", "Full-Stack Software Engineer • AI Agent Developer • SAP C_JSD")}
            </span>
          </div>

          <div className="resume-modal-actions">
            <button
              className="btn btn-secondary btn-sm"
              onClick={handleCopyLink}
              title="Copy resume link"
            >
              <Icon name={copied ? "check" : "copy"} size={14} />
              <span>{copied ? t("resumeShowcase.copiedToast", "Copied") : t("resumeShowcase.shareBtn", "Copy link")}</span>
            </button>

            <a
              href={resumeData.driveDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              title="Download latest resume PDF"
            >
              <Icon name="download" size={14} />
              <span>{t("resumeShowcase.downloadBtn", "Download PDF")}</span>
            </a>

            <button
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        </div>

        <div className="resume-tabs-nav" role="tablist">
          <button
            role="tab"
            aria-selected={resumeTab === "summary"}
            className={`resume-tab-btn ${resumeTab === "summary" ? "active" : ""}`}
            onClick={() => setResumeTab("summary")}
          >
            <Icon name="shield-check" size={14} />
            <span>{t("modals.resumeModal.tabHighlights", "Quick summary")}</span>
          </button>
          <button
            role="tab"
            aria-selected={resumeTab === "preview"}
            className={`resume-tab-btn ${resumeTab === "preview" ? "active" : ""}`}
            onClick={() => setResumeTab("preview")}
          >
            <Icon name="file-text" size={14} />
            <span>{t("modals.resumeModal.tabLivePreview", "PDF viewer")}</span>
          </button>
        </div>

        {resumeTab === "preview" ? (
          <div className="resume-preview-container">
            <iframe
              src={resumeData.drivePreviewUrl}
              title="Anil Kumar Garlapati Resume PDF"
              className="resume-iframe"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="resume-summary-container">
            <div className="resume-summary-grid">
              <div className="resume-summary-card">
                <span className="summary-card-tag">EXPERIENCE</span>
                <h4>Associate Software Engineer @ Instaresz Business Services</h4>
                <p className="summary-card-sub">Sep 2025 – Sep 2026 (Intern Feb – Aug 2025) • Hyderabad</p>
                <p className="summary-card-desc">
                  Built role-based dashboards, drag-and-drop workflow builder, Google & Outlook calendar sync, white-label multi-tenancy, Razorpay/Stripe payments, SES OTP auth, and Tara AI agentic workflows on Jusbook.
                </p>
              </div>

              <div className="resume-summary-card">
                <span className="summary-card-tag">CERTIFICATION</span>
                <h4>SAP Certified – Joule Studio Developer (C_JSD)</h4>
                <p className="summary-card-sub">Issued Dec 26, 2026 • Expires Dec 27, 2027</p>
                <p className="summary-card-desc">
                  Verified credential for designing and configuring AI agents using SAP Joule Studio.
                </p>
                <a
                  href="https://www.credly.com/badges/531b9e1a-393c-41b4-b3cb-d937a76224ad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-verify-link"
                  style={{ marginTop: "12px" }}
                >
                  <span>Verify on Credly</span>
                  <Icon name="external-link" size={13} />
                </a>
              </div>

              <div className="resume-summary-card">
                <span className="summary-card-tag">EDUCATION</span>
                <h4>B.Tech – Computer Science & Engineering</h4>
                <p className="summary-card-sub">Vignana Bharathi Institute of Technology • 2025</p>
                <p className="summary-card-desc">
                  Graduated with <strong>9.09 CGPA</strong>. Higher Secondary (XII): 93.80%. Secondary (X): 9.20 CGPA.
                </p>
              </div>

              <div className="resume-summary-card highlight-card">
                <span className="summary-card-tag">DOWNLOAD</span>
                <h4>Resume PDF</h4>
                <p className="summary-card-sub">anilkumarreddy.garlapati@gmail.com</p>
                <div style={{ display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" }}>
                  <a
                    href={resumeData.driveDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <Icon name="download" size={14} />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={resumeData.driveViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Icon name="external-link" size={14} />
                    <span>Google Drive</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="resume-modal-footer">
          <div className="resume-footer-info">
            <Icon name="shield-check" size={15} style={{ color: "var(--success)" }} />
            <span>{t("modals.resumeModal.footerNote")}</span>
          </div>
          <a
            href={resumeData.driveDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <Icon name="download" size={14} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
};
