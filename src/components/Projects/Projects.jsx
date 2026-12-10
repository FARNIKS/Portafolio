import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "../../data/portfolioData";
import {
  ExternalLink,
  Layers,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Github } from "lucide-brands";

const ImageCarousel = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const goTo = (index) => {
    if (!images?.length) return;
    setCurrentIndex((index + images.length) % images.length);
  };

  useEffect(() => {
    if (!images || images.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images, isPaused]);

  if (!images || images.length === 0) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      goTo(delta > 0 ? currentIndex - 1 : currentIndex + 1);
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="relative w-full aspect-video overflow-hidden rounded-xl bg-[#110f18] border border-[#272338] group/carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${title} preview ${currentIndex + 1}`}
          loading="lazy"
          decoding="async"
          draggable={false}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full h-full object-cover"
        />
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(currentIndex - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity"
            aria-label="Imagen anterior"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => goTo(currentIndex + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white opacity-0 group-hover/carousel:opacity-100 focus-visible:opacity-100 transition-opacity"
            aria-label="Imagen siguiente"
          >
            <ChevronRight size={16} />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 px-2 py-1 rounded-full bg-black/30 backdrop-blur-sm">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                aria-label={`Ver imagen ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentIndex
                    ? "bg-purple-500 w-5"
                    : "bg-white/40 w-1.5 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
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
    <section
      className="bg-[#13111c] border border-[#272338] rounded-3xl p-6 md:p-8 shadow-xl"
      id="projects"
    >
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4 border-b border-[#272338] pb-4">
        <div className="flex items-center gap-3">
          <Layers className="text-purple-500" size={24} />
          <h3 className="font-['Press_Start_2P'] text-xs md:text-sm text-[#e8e8c6] uppercase tracking-wider">
            Proyectos Destacados
          </h3>
        </div>
        <span className="font-['Press_Start_2P'] text-[10px] px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
          {projectsData.length} Seleccionados
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {projectsData.map((proj, index) => {
          const isExpanded = expandedIndex === index;
          const hasLinks = Boolean(proj.githubUrl || proj.demoUrl);

          return (
            <motion.article
              key={index}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              className={`bg-[#110f18] border rounded-2xl overflow-hidden transition-all duration-300 ${
                isExpanded
                  ? "border-purple-500/50 shadow-2xl shadow-purple-500/10"
                  : "border-[#272338] hover:border-purple-500/30"
              }`}
            >
              <button
                type="button"
                className="w-full text-left p-5 sm:p-6 flex items-start sm:items-center justify-between gap-4 group"
                onClick={() => toggleProject(index)}
                aria-expanded={isExpanded}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
                  <div>
                    <h3 className="text-base sm:text-xl font-bold text-[#f1f5f9] group-hover:text-purple-400 transition-colors leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-[#94a3b8]">{proj.period}</p>
                  </div>
                  <span className="hidden md:inline-block px-3 py-1 bg-[#272338] text-[#94a3b8] rounded-full text-xs">
                    {proj.role}
                  </span>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  {hasLinks && (
                    <div className="hidden sm:flex gap-2">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 bg-[#272338] hover:bg-purple-500/20 text-[#94a3b8] hover:text-purple-400 rounded-full transition-all"
                          aria-label={`Repositorio de ${proj.title}`}
                        >
                          <Github size={18} />
                        </a>
                      )}
                      {proj.demoUrl && (
                        <a
                          href={proj.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 bg-[#272338] hover:bg-purple-500/20 text-[#94a3b8] hover:text-purple-400 rounded-full transition-all"
                          aria-label={`Demo de ${proj.title}`}
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  )}
                  <span className="p-1.5 rounded-full bg-[#272338] text-[#94a3b8] group-hover:text-purple-400 transition-colors">
                    {isExpanded ? (
                      <ChevronUp size={18} />
                    ) : (
                      <ChevronDown size={18} />
                    )}
                  </span>
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 sm:px-6 pb-6 space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                        <div className="space-y-4">
                          <ul className="space-y-3">
                            {proj.points.map((item, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-[#94a3b8] text-sm leading-relaxed"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-2 pt-2">
                            {proj.tech.map((t, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] font-semibold px-3 py-1 bg-[#272338] text-[#94a3b8] rounded-full uppercase tracking-wider"
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          {/* Mobile Links */}
                          <div className="flex sm:hidden gap-3 pt-2">
                            {proj.githubUrl && (
                              <a
                                href={proj.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#272338] text-white rounded-lg text-sm"
                              >
                                <Github size={16} /> Repo
                              </a>
                            )}
                            {proj.demoUrl && (
                              <a
                                href={proj.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm"
                              >
                                <ExternalLink size={16} /> Demo
                              </a>
                            )}
                          </div>
                        </div>

                        <div className="w-full">
                          <ImageCarousel images={proj.images} title={proj.title} />
                          <p className="mt-2 text-center text-[10px] text-[#6b7280] md:hidden">
                            Desliza sobre la imagen para ver más capturas
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
