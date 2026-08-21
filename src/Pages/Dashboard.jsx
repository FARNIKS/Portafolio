import React from "react";
import "./dashboard.css";
import { Navbar } from "../components/Navbar/Navbar";
import { Hero } from "../components/Hero/Hero";
import { Skills } from "../components/Skills/Skills";
import { Experience } from "../components/Experience/Experience";
import { Projects } from "../components/Projects/Projects";
import { Certs } from "../components/Certs/Certs";
import { aboutData } from "../data/portfolioData";

export const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Navbar />

      <main className="bento-grid">
        <Hero />

        {/* Sección Sobre Mí Dinámica */}
        <section className="bento-card col-span-12" id="about">
          <div className="section-header">
            <div className="section-title-group">
              <span className="section-icon">⚡</span>
              <h3 className="section-title">Sobre Mí</h3>
            </div>
            <span className="pixel-tag">{aboutData.tag}</span>
          </div>

          <div className="about-stack-layout">
            <div className="about-bio-card">
              {/* Subtítulo / Highlight */}
              {aboutData.subtitle && (
                <p className="about-highlight">{aboutData.subtitle}</p>
              )}

              {/* Renderizado de párrafos con soporte para saltos de línea \n\n */}
              {aboutData.bio
                .split("\n\n")
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
            </div>

            {/* Tarjetas de Métricas Creadas Dinámicamente */}
            <div className="about-metrics-grid">
              {aboutData.metrics.map((metric, idx) => (
                <div key={idx} className="about-metric-card">
                  <h4 className={`about-card-title ${metric.colorClass}`}>
                    {metric.title}
                  </h4>
                  <p className="about-card-text">{metric.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Skills />
        <Experience />
        <Projects />
        <Certs />

        <section className="bento-card contact-card col-span-12" id="contact">
          <div className="contact-header">
            <span className="pixel-tag">DISPONIBLE</span>
            <h3 className="contact-heading">¿Hablamos de un proyecto?</h3>
          </div>
          <div className="contact-buttons">
            <a
              href="mailto:migueljimenez021405@gmail.com"
              className="contact-btn"
            >
              ✉️ Enviar Correo
            </a>
            <a
              href="https://github.com/FARNIKS"
              target="_blank"
              rel="noreferrer"
              className="contact-btn"
            >
              👾 GitHub Profile
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
