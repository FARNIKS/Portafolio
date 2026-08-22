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
  const whatsappNumber = "573229020818";
  const whatsappMessage = encodeURIComponent(
    "Hola Miguel, vi tu portafolio y me gustaría hablar contigo sobre un proyecto.",
  );

  const emailSubject = encodeURIComponent(
    "Propuesta de Proyecto / Contacto desde Portafolio",
  );
  const emailBody = encodeURIComponent(
    "Hola Miguel,\n\nMe gustaría ponerme en contacto contigo para hablar sobre...\n\nSaludos!",
  );
  const mailtoLink = `mailto:migueljimenez021405@gmail.com?subject=${emailSubject}&body=${emailBody}`;

  return (
    <div className="dashboard-container">
      <Navbar />

      <main className="bento-grid">
        <Hero />

        {/* Sección Sobre Mí */}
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
              {aboutData.subtitle && (
                <p className="about-highlight">{aboutData.subtitle}</p>
              )}

              {aboutData.bio
                .split("\n\n")
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
            </div>

            {/* Tarjetas de Métricas */}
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

        {/* Sección Contacto */}
        <section className="bento-card contact-card col-span-12" id="contact">
          <div className="contact-header">
            <span className="pixel-tag">DISPONIBLE</span>
            <h3 className="contact-heading">¿Hablamos de un proyecto?</h3>
          </div>
          <div className="contact-buttons">
            <a href={mailtoLink} className="contact-btn">
              ✉️ Enviar Correo
            </a>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="contact-btn whatsapp-btn"
            >
              💬 WhatsApp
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
