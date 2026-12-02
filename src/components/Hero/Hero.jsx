import React from "react";
import { motion } from "framer-motion";
import { heroData } from "../../data/portfolioData";
import { Zap, Mail } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#13111c] border border-[#272338] rounded-3xl p-8 md:p-16 shadow-xl" id="hero">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex flex-col gap-6 text-center md:text-left"
        >
          <div className="flex justify-center md:justify-start">
            <span className="font-['Press_Start_2P'] text-[10px] px-4 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-full uppercase tracking-wider">
              {heroData.statusTag}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-bold text-[#f1f5f9] leading-tight">
              {heroData.name} <span className="text-purple-500">{heroData.lastName}</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-[#94a3b8]">
              {heroData.roleTitle}
            </h2>
          </div>

          <p className="text-base md:text-lg text-[#94a3b8] max-w-2xl leading-relaxed">
            {heroData.description}
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
            <a
              href="#experience"
              className="flex items-center gap-2 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full transition-all shadow-lg shadow-purple-500/20"
            >
              <Zap size={18} />
              Ver Experiencia
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-8 py-3 bg-[#110f18] hover:bg-[#1a1724] text-[#f1f5f9] border border-[#272338] font-semibold rounded-full transition-all"
            >
              <Mail size={18} />
              Contactar
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex-shrink-0"
        >
          <div className="absolute inset-0 bg-purple-500/20 blur-[60px] rounded-full" />
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full p-1 bg-gradient-to-tr from-purple-500 to-indigo-500">
            <img
              src={heroData.avatarUrl}
              alt={`${heroData.name} ${heroData.lastName}`}
              className="w-full h-full rounded-full object-cover border-4 border-[#13111c]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
