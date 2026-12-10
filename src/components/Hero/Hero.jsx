import React, { useState } from "react";
import { motion } from "framer-motion";
import { heroData } from "../../data/portfolioData";
import { Zap, Mail, MapPin } from "lucide-react";

export const Hero = () => {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const initials = `${heroData.name?.[0] ?? ""}${heroData.lastName?.[0] ?? ""}`;

  return (
    <section
      className="relative overflow-hidden bg-[#13111c] border border-[#272338] rounded-3xl p-6 sm:p-8 md:p-16 shadow-xl"
      id="hero"
    >
      {/* Efectos de fondo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 right-0 w-[360px] h-[360px] bg-indigo-600/10 blur-[110px] rounded-full pointer-events-none" />

      <div className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 flex flex-col gap-6 text-center md:text-left"
        >
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-[#f1f5f9] leading-tight">
              {heroData.name}{" "}
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                {heroData.lastName}
              </span>
            </h1>
            <h2 className="text-base sm:text-xl md:text-2xl font-medium text-[#94a3b8]">
              {heroData.roleTitle}
            </h2>
          </div>

          <p className="text-sm sm:text-base md:text-lg text-[#94a3b8] max-w-2xl leading-relaxed mx-auto md:mx-0">
            {heroData.description}
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#94a3b8]">
            {["Laravel 12", "React", "SQL Server 2025", "REST APIs"].map((item) => (
              <span
                key={item}
                className="px-3 py-1 bg-[#110f18] border border-[#272338] rounded-full"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 mt-2">
            <a
              href="#experience"
              className="flex items-center gap-2 px-6 sm:px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-full transition-all shadow-lg shadow-purple-500/20 hover:-translate-y-0.5"
            >
              <Zap size={17} />
              Ver Experiencia
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 sm:px-8 py-3 bg-[#110f18] hover:bg-[#1a1724] text-[#f1f5f9] border border-[#272338] hover:border-purple-500/50 text-sm font-semibold rounded-full transition-all"
            >
              <Mail size={17} />
              Contactar
            </a>
          </div>

          <p className="flex items-center justify-center md:justify-start gap-1.5 text-[11px] text-[#6b7280]">
            <MapPin size={12} /> Bogotá, D.C., Colombia · Disponible para trabajo
            remoto
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative flex-shrink-0"
        >
          <div className="absolute inset-0 bg-purple-500/20 blur-[60px] rounded-full" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-64 md:h-64 rounded-full p-1 bg-gradient-to-tr from-purple-500 to-indigo-500"
          >
            {avatarFailed ? (
              <div className="w-full h-full rounded-full bg-[#110f18] border-4 border-[#13111c] flex items-center justify-center font-['Press_Start_2P'] text-lg md:text-2xl text-purple-400">
                {initials}
              </div>
            ) : (
              <img
                src={heroData.avatarUrl}
                alt={`${heroData.name} ${heroData.lastName}`}
                loading="eager"
                decoding="async"
                onError={() => setAvatarFailed(true)}
                className="w-full h-full rounded-full object-cover border-4 border-[#13111c]"
              />
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
