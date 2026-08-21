import React, { useState, useEffect } from "react";
import { projectsData } from "../../data/portfolioData";
import "./Projects.css";

const ImageCarousel = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (!images || images.length <= 1) return;

    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        setIsFading(false);
      }, 400);
    }, 6500);

    return () => clearInterval(interval);
  }, [images]);

  if (!images || images.length === 0) return null;

  return (
    <div className="project-carousel-container">
      <img
        src={images[currentIndex]}
        alt={`${title} preview ${currentIndex + 1}`}
        className={`project-carousel-image ${isFading ? "fade-out" : "fade-in"}`}
      />
      {images.length > 1 && (
        <div className="project-carousel-dots">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`carousel-dot ${idx === currentIndex ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setIsFading(true);
                setTimeout(() => {
                  setCurrentIndex(idx);
                  setIsFading(false);
                }, 300);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const Projects = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const toggleProject = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="projects-wrapper-card col-span-12" id="projects">
      <div className="projects-section-header">
        <div className="projects-title-group">
          <span className="projects-icon">👾</span>
          <h3 className="projects-main-title">Proyectos Destacados</h3>
        </div>
        <span className="pixel-tag">{projectsData.length} Seleccionados</span>
      </div>

      <div className="projects-grid">
        {projectsData.map((proj, index) => {
          const isExpanded = expandedIndex === index;
          const hasLinks = Boolean(proj.githubUrl || proj.demoUrl);

          return (
            <article
              key={index}
              className={`project-inner-card ${isExpanded ? "is-expanded" : "is-collapsed"}`}
            >
              <div
                className="project-title-header"
                onClick={() => toggleProject(index)}
              >
                <div className="title-with-period">
                  <h3 className="project-title">{proj.title}</h3>
                  <span className="projects-period">{proj.period}</span>
                </div>

                <div className="project-header-right">
                  <span className="project-role-badge">{proj.role}</span>
                  <button
                    className="toggle-expand-btn"
                    aria-label={isExpanded ? "Contraer" : "Expandir"}
                  >
                    {isExpanded ? "▲" : "▼"}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="project-content-body">
                  <div className="project-info">
                    <ul className="projects-achievements">
                      {proj.points.map((item, idx) => (
                        <li key={idx} className="projects-achievement-item">
                          <span className="projects-bullet">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="projects-tags-flex">
                      {proj.tech.map((t, idx) => (
                        <span key={idx} className="projects-tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Contenedor de Links Opcionales */}
                    {hasLinks && (
                      <div className="project-links">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn repo-btn"
                          >
                            <svg
                              className="repo-icon"
                              viewBox="0 0 24 24"
                              width="15"
                              height="15"
                              fill="currentColor"
                            >
                              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                            </svg>
                            <span className="repo-text">Repo</span>
                          </a>
                        )}

                        {proj.demoUrl && (
                          <a
                            href={proj.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn demo-btn"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              width="15"
                              height="15"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                            <span>Sitio Web</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="projects-media">
                    <ImageCarousel images={proj.images} title={proj.title} />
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
