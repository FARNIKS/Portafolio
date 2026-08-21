import React from "react";
import { experiencesData } from "../../data/portfolioData";
import "./Experience.css";

export const Experience = () => {
  return (
    <section className="experience-wrapper-card col-span-12" id="experience">
      <div className="experience-section-header">
        <div className="experience-title-group">
          <span className="experience-icon">💼</span>
          <h2 className="experience-main-title">Experiencia Profesional</h2>
        </div>
        <span className="pixel-tag">TRAYECTORIA</span>
      </div>

      <div className="experience-timeline">
        {experiencesData.map((exp, index) => (
          <article key={index} className="experience-item">
            {/* Punto indicador sobre la línea vertical */}
            <div className="experience-dot"></div>

            {/* Tarjeta contenedora de la experiencia */}
            <div className="experience-inner-card">
              <div className="experience-card-header">
                <div className="experience-role-group">
                  <h3 className="experience-role">{exp.role}</h3>
                  <span className="experience-company">{exp.company}</span>
                </div>
                <span className="experience-period">{exp.period}</span>
              </div>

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
          </article>
        ))}
      </div>
    </section>
  );
};
