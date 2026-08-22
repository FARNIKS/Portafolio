import React from "react";
import { heroData } from "../../data/portfolioData";
import "./Hero.css";

export const Hero = () => {
  return (
    <section className="bento-card hero-card col-span-12" id="hero">
      <div className="hero-glow"></div>

      <div className="hero-wrapper">
        <div className="hero-info-container">
          <div className="hero-badge-group">
            <span className="pixel-tag">{heroData.statusTag}</span>
          </div>

          <div className="hero-title-box">
            <h1 className="hero-title">
              {heroData.name} <span>{heroData.lastName}</span>
            </h1>
          </div>

          <div className="hero-subtitle-box">
            <h2 className="hero-role-title">{heroData.roleTitle}</h2>
            <p className="hero-description">{heroData.description}</p>
          </div>

          <div className="hero-actions">
            <a href="#experience" className="btn-hero-primary">
              ⚡ Ver Experiencia
            </a>
            <a href="#contact" className="btn-hero-secondary">
              ✉️ Contactar
            </a>
          </div>
        </div>

        {/* Avatar a la derecha */}
        <div className="hero-avatar-container">
          <div className="hero-avatar-frame">
            <img
              src={heroData.avatarUrl}
              alt={`${heroData.name} ${heroData.lastName}`}
              className="hero-avatar"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
