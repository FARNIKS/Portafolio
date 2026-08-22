import React, { useState } from "react";
import { experiencesData } from "../../data/portfolioData";
import "./Experience.css";

export const Experience = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const toggleExperience = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="experience-wrapper-card col-span-12" id="experience">
      <div className="experience-section-header">
        <div className="experience-title-group">
          <span className="experience-icon">💼</span>
          <h3 className="experience-main-title">Experiencia Profesional</h3>
        </div>
        <span className="pixel-tag">
          {experiencesData.length} Seleccionadas
        </span>
      </div>

      <div className="experience-grid">
        {experiencesData.map((exp, index) => {
          const isExpanded = expandedIndex === index;

          return (
            <article
              key={index}
              className={`experience-inner-card ${
                isExpanded ? "is-expanded" : "is-collapsed"
              }`}
            >
              <div
                className="experience-title-header"
                onClick={() => toggleExperience(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleExperience(index);
                  }
                }}
                aria-expanded={isExpanded}
              >
                <div className="experience-header-main">
                  <h3 className="experience-role">{exp.role}</h3>

                  <div className="experience-meta-group">
                    <span className="experience-company">{exp.company}</span>
                    <span className="experience-period">{exp.period}</span>
                  </div>
                </div>

                <span
                  className={`toggle-expand-icon ${isExpanded ? "is-active" : ""}`}
                >
                  ▼
                </span>
              </div>

              {isExpanded && (
                <div className="experience-content-body">
                  <div className="experience-info">
                    <ul className="experience-achievements">
                      {exp.achievements.map((item, idx) => (
                        <li key={idx} className="experience-achievement-item">
                          <span className="experience-bullet">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="experience-tags-flex">
                      {exp.tags.map((tag, idx) => (
                        <span key={idx} className="experience-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
