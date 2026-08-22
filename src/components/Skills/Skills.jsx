import React from "react";
import { skillCategories } from "../../data/portfolioData";
import "./Skills.css";

export const Skills = () => {
  return (
    <section className="skills-wrapper-card col-span-12" id="skills">
      <div className="skills-section-header">
        <div className="skills-title-group">
          <span className="skills-icon">⚡</span>
          <h3 className="skills-main-title">Stack Técnico</h3>
        </div>
        <span className="pixel-tag">
          {skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0)}{" "}
          Skills
        </span>
      </div>

      <div className="skills-grid">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="skill-inner-card">
            <h4 className="skill-card-title">{cat.title}</h4>
            <div className="skill-list">
              {cat.skills.map((s, sIdx) => (
                <div key={sIdx} className="skill-item">
                  <span className="skill-name" title={s.name}>
                    {s.name}
                  </span>
                  <span className="pixel-tag skill-level">{s.level}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
