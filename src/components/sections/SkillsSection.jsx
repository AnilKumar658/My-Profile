import React, { useState } from "react";
import { skillsCategories } from "../../data/skills";
import { useLanguage } from "../../hooks/useLanguage";
import { Icon } from "../ui/Icons";

const getSkillIcon = (category) => {
  if (category.includes("AI")) return "brain";
  if (category.includes("Backend")) return "shield-check";
  if (category.includes("Data")) return "database";
  return "code";
};

export function SkillsSection() {
  const { t } = useLanguage();
  const [activeSkillFilter, setActiveSkillFilter] = useState("All");

  const filteredSkills =
    activeSkillFilter === "All"
      ? skillsCategories
      : skillsCategories.filter((c) => c.category === activeSkillFilter);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t("skills.eyebrow")}</span>
          <h2 className="section-title">{t("skills.title")}</h2>
          <p className="section-desc">{t("skills.desc")}</p>
        </div>

        <div className="skills-filter-bar">
          <button
            className={`filter-btn ${activeSkillFilter === "All" ? "active" : ""}`}
            onClick={() => setActiveSkillFilter("All")}
          >
            <Icon name="terminal" size={14} />
            <span>{t("skills.allDisciplines")}</span>
          </button>
          {skillsCategories.map((cat, idx) => (
            <button
              key={idx}
              className={`filter-btn ${activeSkillFilter === cat.category ? "active" : ""}`}
              onClick={() => setActiveSkillFilter(cat.category)}
            >
              <Icon name={getSkillIcon(cat.category)} size={14} />
              <span>{cat.category.split("&")[0].trim()}</span>
            </button>
          ))}
        </div>

        <div className="skills-wrapper">
          {filteredSkills.map((cat, idx) => (
            <div key={idx} className="skill-category-block animate-fade-in">
              <h3 className="skill-cat-title">
                <Icon name={getSkillIcon(cat.category)} size={18} />
                <span>{cat.category}</span>
              </h3>
              <div className="skills-grid-row">
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="skill-matrix-item">
                    <span className="skill-item-name">{skill.name}</span>
                    <span className="skill-item-badge">{skill.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
