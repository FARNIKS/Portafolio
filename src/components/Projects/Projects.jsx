import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "../../data/portfolioData";
import { ExternalLink, Layers, ChevronDown, ChevronUp } from "lucide-react";
import { Github } from "lucide-brands";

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
    }, 5000);

    return () => clearInterval(interval);
  }, [images]);

  if (!images || images.length === 0) return null;

  return (
    <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-[#110f18] border border-[#272338]">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${title} preview ${currentIndex + 1}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full object-cover"
        />
      </AnimatePresence>

      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex ? "bg-purple-500 w-6" : "bg-white/30"
              }`}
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
              viewport={{ once: true }}
              className={`bg-[#110f18] border rounded-2xl overflow-hidden transition-all duration-500 ${
                isExpanded
                  ? "border-purple-500/50 shadow-2xl shadow-purple-500/10"
                  : "border-[#272338]"
              }`}
            >
              <div
                className="p-6 cursor-pointer flex items-center justify-between group"
                onClick={() => toggleProject(index)}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-[#f1f5f9] group-hover:text-purple-400 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-[#94a3b8]">{proj.period}</p>
                  </div>
                  <span className="hidden md:inline-block px-3 py-1 bg-[#272338] text-[#94a3b8] rounded-full text-xs">
                    {proj.role}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  {hasLinks && (
                    <div className="hidden sm:flex gap-2">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 bg-[#272338] hover:bg-purple-500/20 text-[#94a3b8] hover:text-purple-400 rounded-full transition-all"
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
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  )}
                  {isExpanded ? (
                    <ChevronUp className="text-purple-500" />
                  ) : (
                    <ChevronDown className="text-[#94a3b8]" />
                  )}
                </div>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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

                          <div className="flex flex-wrap gap-2 pt-4">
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
                          <div className="flex sm:hidden gap-3 pt-4">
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
                          <ImageCarousel
                            images={proj.images}
                            title={proj.title}
                          />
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
