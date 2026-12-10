import React from "react";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "lucide-brands";
import { contactData, heroData } from "../../data/portfolioData";

const quickLinks = [
  { name: "Inicio", href: "#hero" },
  { name: "Sobre Mí", href: "#about" },
  { name: "Habilidades", href: "#skills" },
  { name: "Experiencia", href: "#experience" },
  { name: "Proyectos", href: "#projects" },
  { name: "Certificados", href: "#certs" },
  { name: "Contacto", href: "#contact" },
];

export const Footer = () => {
  return (
    <footer className="mb-8 bg-[#13111c] border border-[#272338] rounded-3xl px-6 py-8 md:px-8 text-[#94a3b8] text-sm shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-center md:text-left">
        {/* Identidad */}
        <div>
          <a
            href="#hero"
            className="font-['Press_Start_2P'] text-[11px] text-white no-underline inline-block mb-3"
          >
            FARNIKS<span className="text-purple-500">.dev</span>
          </a>
          <p className="text-[#f1f5f9] text-sm font-semibold">
            {heroData.name} {heroData.lastName}
          </p>
          <p className="text-xs text-[#94a3b8] mt-1">{heroData.roleTitle}</p>
          <p className="text-xs text-[#6b7280] mt-1 flex items-center justify-center md:justify-start gap-1.5">
            <MapPin size={12} /> Bogotá, D.C., Colombia
          </p>
        </div>

        {/* Navegación */}
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-medium">
          {quickLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[#94a3b8] hover:text-purple-400 transition-colors no-underline"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Contacto y redes */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex items-center gap-3">
            <a
              href={contactData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#110f18] border border-[#272338] text-[#94a3b8] hover:text-white hover:border-purple-500/50 transition-all"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={contactData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-[#110f18] border border-[#272338] text-[#94a3b8] hover:text-white hover:border-purple-500/50 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${contactData.email}`}
              className="p-2 rounded-full bg-[#110f18] border border-[#272338] text-[#94a3b8] hover:text-white hover:border-purple-500/50 transition-all"
              aria-label="Correo electrónico"
            >
              <Mail size={16} />
            </a>
          </div>
          <a
            href="#hero"
            className="inline-flex items-center gap-2 text-[11px] font-semibold text-purple-400 hover:text-purple-300 transition-colors no-underline"
          >
            <ArrowUp size={13} /> Volver al inicio
          </a>
        </div>
      </div>

      <div className="mt-8 pt-5 border-t border-[#272338] text-center text-[11px] text-[#6b7280]">
        © {new Date().getFullYear()} {heroData.name} {heroData.lastName}.
        Desarrollado con React & Tailwind CSS.
      </div>
    </footer>
  );
};
