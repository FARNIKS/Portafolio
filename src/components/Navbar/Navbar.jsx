import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { Github, Linkedin } from "lucide-brands";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { name: "Sobre Mí", href: "#about" },
    { name: "Experiencia", href: "#experience" },
    { name: "Proyectos", href: "#projects" },
    { name: "Certificados", href: "#certs" },
  ];

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[min(100%-2rem,950px)] transition-all duration-300 ${
        scrolled ? "top-2" : "top-4"
      }`}
    >
      <nav
        className={`flex items-center justify-between px-6 py-3 rounded-full border transition-all duration-300 ${
          scrolled
            ? "bg-[#13111c]/85 backdrop-blur-md border-purple-500/30 shadow-lg"
            : "bg-[#13111c]/60 backdrop-blur-sm border-white/10"
        }`}
      >
        <a
          href="#hero"
          className="font-['Press_Start_2P'] text-[10px] md:text-xs text-white no-underline"
          onClick={closeMenu}
        >
          FARNIKS<span className="text-purple-500">.dev</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-medium text-[#94a3b8] hover:text-purple-400 transition-colors no-underline"
                onClick={closeMenu}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <a
              href="https://github.com/FARNIKS"
              target="_blank"
              rel="noreferrer"
              className="text-[#94a3b8] hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/miguel-angel-jimenez-fajardo"
              target="_blank"
              rel="noreferrer"
              className="text-[#94a3b8] hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="/assets/Hoja de vida Miguel Jimenez.pdf"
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
          className="md:hidden text-[#f1f5f9]"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-4 bg-[#13111c] border border-[#272338] rounded-3xl p-6 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-[#94a3b8] hover:text-purple-400 transition-colors no-underline"
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              ))}
              <div className="h-[1px] bg-white/10 my-2" />
              <div className="flex justify-around items-center">
                <a
                  href="https://github.com/FARNIKS"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#94a3b8]"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/miguel-angel-jimenez-fajardo"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#94a3b8]"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="/assets/Hoja de vida Miguel Jimenez.pdf"
                  download
                  className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-full font-semibold"
                  onClick={closeMenu}
                >
                  <Download size={18} />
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
