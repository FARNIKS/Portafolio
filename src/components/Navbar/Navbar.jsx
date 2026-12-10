import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { Github, Linkedin } from "lucide-brands";
import { contactData } from "../../data/portfolioData";

const navLinks = [
  { name: "Sobre Mí", href: "#about", id: "about" },
  { name: "Habilidades", href: "#skills", id: "skills" },
  { name: "Experiencia", href: "#experience", id: "experience" },
  { name: "Proyectos", href: "#projects", id: "projects" },
  { name: "Certificados", href: "#certs", id: "certs" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Resalta la sección visible en la navegación
  useEffect(() => {
    const sections = ["hero", ...navLinks.map((link) => link.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Cierra el menú móvil con Escape y bloquea el scroll de fondo
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const linkClass = (link) =>
    `text-xs font-medium transition-colors no-underline ${
      activeSection === link.id
        ? "text-purple-400"
        : "text-[#94a3b8] hover:text-purple-400"
    }`;

  return (
    <header
      className={`fixed left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-2rem)] max-w-[950px] transition-all duration-300 ${
        scrolled ? "top-2" : "top-4"
      }`}
    >
      <nav
        className={`flex items-center justify-between px-5 sm:px-6 py-3 rounded-full border transition-all duration-300 ${
          scrolled
            ? "bg-[#13111c]/85 backdrop-blur-md border-purple-500/30 shadow-lg shadow-black/30"
            : "bg-[#13111c]/60 backdrop-blur-sm border-white/10"
        }`}
      >
        <a
          href="#hero"
          className="font-['Press_Start_2P'] text-[10px] sm:text-[11px] text-white no-underline"
          onClick={closeMenu}
        >
          FARNIKS<span className="text-purple-500">.dev</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={linkClass(link)}
                onClick={closeMenu}
                aria-current={activeSection === link.id ? "page" : undefined}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 border-l border-white/10 pl-5">
            <a
              href={contactData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden lg:block text-[#94a3b8] hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={contactData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden lg:block text-[#94a3b8] hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={contactData.cvUrl}
              download
              className="flex items-center gap-2 px-4 py-2 bg-purple-600/10 text-purple-400 border border-purple-500/30 rounded-full text-xs font-semibold hover:bg-purple-600 hover:text-white transition-all no-underline"
              onClick={closeMenu}
            >
              <Download size={14} />
              CV
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#f1f5f9] p-1 -mr-1"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="absolute top-full left-0 right-0 mt-3 bg-[#13111c] border border-[#272338] rounded-3xl p-6 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-base font-medium transition-colors no-underline rounded-xl px-3 py-3 ${
                    activeSection === link.id
                      ? "text-purple-400 bg-purple-500/10"
                      : "text-[#94a3b8] hover:text-purple-400"
                  }`}
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              ))}
              <div className="h-[1px] bg-white/10 my-3" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-5">
                  <a
                    href={contactData.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#94a3b8] hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={22} />
                  </a>
                  <a
                    href={contactData.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#94a3b8] hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={22} />
                  </a>
                </div>
                <a
                  href={contactData.cvUrl}
                  download
                  className="flex items-center gap-2 px-5 py-3 bg-purple-600 text-white rounded-full font-semibold text-sm"
                  onClick={closeMenu}
                >
                  <Download size={16} />
                  Descargar CV
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
