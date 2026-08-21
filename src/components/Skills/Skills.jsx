import React from "react";
import { skillCategories } from "../../data/portfolioData";
import "./Skills.css";

export const Skills = () => {
  return (
    <section className="bento-card col-span-12" id="skills">
      <div className="section-header">
        <h3 className="pixel-font text-xs tracking-wider text-[#e8e8c6] uppercase flex items-center gap-2">
          <span>⚡</span> Stack Técnico
        </h3>
      </div>

      <div className="skills-grid">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="skill-card">
            <h4 className="skill-card-title">{cat.title}</h4>
            <div className="skill-list">
              {cat.skills.map((s, sIdx) => (
                <div key={sIdx} className="skill-item">
                  <span className="skill-name">{s.name}</span>
                  <span className="pixel-tag">{s.level}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
