import React, { useState } from "react";
import { Icon } from "../ui/Icons";
import { useLanguage } from "../../hooks/useLanguage";

export const ArchitectureSpotlight = () => {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "1. Multi-Calendar Sync & Availability",
      icon: "cloud",
      tagline: "Google, Outlook & Jusbook",
      details:
        "Synchronizes and merges events across Jusbook's custom calendar, Google Calendar, Microsoft Outlook Calendar, and holiday calendars to detect scheduling conflicts and compute open appointment slots in real time.",
      techs: ["Google Calendar API", "Microsoft Outlook API", "REST APIs", "Conflict Detection"]
    },
    {
      title: "2. Multi-Tenant Workflows & RBAC",
      icon: "layers",
      tagline: "Drag-and-Drop Builder",
      details:
        "Powers three role-based dashboards (users, org admins, platform admins) with white-label domains, tenant-level data isolation, and a configurable workflow builder supporting custom steps, event triggers, conditional logic, and approvals.",
      techs: ["React", "TypeScript", "Redux", "TanStack Query", "PostgreSQL", "Redis"]
    },
    {
      title: "3. Auth, Notifications & Payments",
      icon: "shield-check",
      tagline: "OAuth 2.0, SES & Billing",
      details:
        "Secures access with Google and Microsoft OAuth 2.0, JWT sessions, and email OTP verification powered by Amazon SES with custom templates, while handling consultation subscriptions and pricing through Razorpay and Stripe.",
      techs: ["OAuth 2.0", "JWT", "Amazon SES", "Razorpay", "Stripe"]
    },
    {
      title: "4. Tara AI Agentic Assistant",
      icon: "brain",
      tagline: "Multi-Decision Scheduling",
      details:
        "Connects Tara AI directly to consolidated calendar availability and business records for conversational booking actions, daily planning, revenue and business summaries, platform navigation, and feature explanations.",
      techs: ["Tara AI", "Agentic AI", "Node.js", "Express.js", "Redis Cache"]
    }
  ];

  return (
    <section id="architecture" className="section architecture-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t("architecture.eyebrow")}</span>
          <h2 className="section-title">{t("architecture.title")}</h2>
          <p className="section-desc">{t("architecture.desc")}</p>
        </div>

        <div className="arch-stepper-nav" role="tablist" aria-label="Architecture stages">
          {steps.map((step, idx) => (
            <button
              key={idx}
              role="tab"
              aria-selected={activeStep === idx}
              className={`arch-step-btn ${activeStep === idx ? "active" : ""}`}
              onClick={() => setActiveStep(idx)}
            >
              <div className="arch-step-icon">
                <Icon name={step.icon} size={17} />
              </div>
              <div className="arch-step-text">
                <span className="step-num">STAGE 0{idx + 1}</span>
                <span className="step-label">{step.tagline}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="arch-display-card" role="tabpanel">
          <div className="arch-progress-track">
            <div
              className="arch-progress-fill"
              style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
            />
          </div>

          <div className="arch-display-header">
            <div className="arch-badge-row">
              <span className="arch-stage-pill">
                STAGE 0{activeStep + 1} / 0{steps.length}
              </span>
              <h3 className="arch-step-title">{steps[activeStep].title}</h3>
            </div>
            <span className="arch-tagline">{steps[activeStep].tagline}</span>
          </div>

          <p className="arch-details-text">{steps[activeStep].details}</p>

          <div className="arch-tech-stack">
            <span className="arch-tech-title">{t("architecture.techsInvolved")}</span>
            <div className="arch-tech-chips">
              {steps[activeStep].techs.map((tTech, i) => (
                <span key={i} className="arch-chip">
                  {tTech}
                </span>
              ))}
            </div>
          </div>

          <div className="arch-diagram-flow">
            {steps.map((s, idx) => (
              <button
                key={idx}
                className={`flow-node ${activeStep === idx ? "current-node" : ""} ${
                  activeStep > idx ? "completed-node" : ""
                }`}
                onClick={() => setActiveStep(idx)}
                title={`Switch to ${s.title}`}
              >
                <div className="flow-node-circle">
                  <Icon name={s.icon} size={16} />
                </div>
                <span className="flow-node-name">{s.tagline}</span>
              </button>
            ))}
          </div>

          <div className="arch-stepper-controls">
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              disabled={activeStep === 0}
              style={{ opacity: activeStep === 0 ? 0.4 : 1 }}
            >
              <Icon name="arrow-left" size={14} />
              <span>{t("architecture.prevStage")}</span>
            </button>

            <div className="arch-step-dots">
              {steps.map((_, i) => (
                <button
                  key={i}
                  className={`arch-dot ${activeStep === i ? "active" : ""}`}
                  onClick={() => setActiveStep(i)}
                  aria-label={`Go to Stage 0${i + 1}`}
                />
              ))}
            </div>

            <button
              className="btn btn-primary btn-sm"
              onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
              disabled={activeStep === steps.length - 1}
              style={{ opacity: activeStep === steps.length - 1 ? 0.4 : 1 }}
            >
              <span>{t("architecture.nextStage")}</span>
              <Icon name="arrow-right" size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
