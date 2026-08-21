import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 py-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
        {/* Nombre y Cargo */}
        <div>
          <a
            href="#hero"
            className="text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 inline-block mb-2"
          >
            Miguel Ángel Jiménez Fajardo
          </a>
          <p className="text-slate-500 text-xs leading-relaxed">
            Desarrollador de Software Full Stack Junior
          </p>
          <p className="text-slate-500 text-xs mt-1">Bogotá, D.C., Colombia</p>
        </div>

        {/* Enlaces Rápidos de Navegación */}
        <div className="flex justify-center space-x-6 text-xs font-medium text-slate-300">
          <a href="#hero" className="hover:text-blue-400 transition-colors">
            Inicio
          </a>
          <a href="#about" className="hover:text-blue-400 transition-colors">
            Sobre Mí
          </a>
          <a
            href="#experience"
            className="hover:text-blue-400 transition-colors"
          >
            Experiencia
          </a>
          <a href="#skills" className="hover:text-blue-400 transition-colors">
            Habilidades
          </a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">
            Contacto
          </a>
        </div>

        {/* Redes y Contacto */}
        <div className="flex flex-col md:items-end space-y-2">
          <div className="flex justify-center md:justify-end space-x-5 text-slate-300 font-medium">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:migueljimenez021405@gmail.com"
              className="hover:text-blue-400 transition-colors"
            >
              Email
            </a>
          </div>
          <p className="text-slate-500 text-xs">+57 322 902 0818</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-slate-900 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} Miguel Ángel Jiménez Fajardo. Desarrollado
        con React & Tailwind CSS.
      </div>
    </footer>
  );
};
