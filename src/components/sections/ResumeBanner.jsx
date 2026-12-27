import React, { useState } from "react";
import { resumeData } from "../../data/profile";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";

export function ResumeBanner({ onOpenResume }) {
  const { t } = useLanguage();
  const [resumeCopied, setResumeCopied] = useState(false);

  const handleCopyResumeLink = () => {
    navigator.clipboard.writeText(resumeData.driveViewUrl);
    setResumeCopied(true);
    setTimeout(() => setResumeCopied(false), 2500);
  };

  return (
    <section id="resume" className="section-compact">
      <div className="container">
        <div className="resume-showcase-bar">
          <div className="resume-showcase-left">
            <div className="resume-doc-icon">
              <Icon name="file-text" size={22} />
            </div>
            <div>
              <div className="resume-badge">
                <Icon name="shield-check" size={13} />
                <span>{t("resumeShowcase.cvBadge")} • {resumeData.updatedDate.toUpperCase()}</span>
              </div>
              <h3 className="resume-showcase-title">{t("resumeShowcase.title")}</h3>
              <p className="resume-showcase-subtitle">{t("resumeShowcase.subtitle")}</p>
            </div>
          </div>

          <div className="resume-showcase-buttons">
            <button
              onClick={onOpenResume}
              className="btn btn-primary"
              id="preview-resume-btn"
              title="Open interactive in-browser preview"
            >
              <Icon name="file-text" size={15} />
              <span>{t("resumeShowcase.previewBtn")}</span>
            </button>

            <a
              href={resumeData.localPdf}
              download={resumeData.fileName}
              className="btn btn-secondary"
              id="download-resume-btn"
              title="Download PDF directly to your device"
            >
              <Icon name="download" size={15} />
              <span>{t("resumeShowcase.downloadBtn")}</span>
            </a>

            <button
              onClick={handleCopyResumeLink}
              className="btn btn-ghost"
              id="share-resume-btn"
              title="Copy Google Drive documents link"
            >
              <Icon name={resumeCopied ? "check" : "copy"} size={15} />
              <span>{resumeCopied ? t("resumeShowcase.copiedToast") : t("resumeShowcase.shareBtn")}</span>
            </button>

            <a
              href={resumeData.driveViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              title="Open Anil_Documents folder in Google Drive"
            >
              <Icon name="external-link" size={15} />
              <span>{t("resumeShowcase.driveView")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
