import React from "react";
import { motion } from "framer-motion";
import { experiencesData } from "../../data/portfolioData";
import { Briefcase, Calendar, Building2, CheckCircle2 } from "lucide-react";

export const Experience = () => {
  return (
    <section className="bg-[#13111c] border border-[#272338] rounded-3xl p-6 md:p-8 shadow-xl" id="experience">
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4 border-b border-[#272338] pb-4">
        <div className="flex items-center gap-3">
          <Briefcase className="text-purple-500" size={24} />
          <h3 className="font-['Press_Start_2P'] text-xs md:text-sm text-[#e8e8c6] uppercase tracking-wider">
            Experiencia Profesional
          </h3>
        </div>
        <span className="font-['Press_Start_2P'] text-[10px] px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
          {experiencesData.length} Seleccionadas
        </span>
      </div>

      <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#272338]">
        {experiencesData.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-8"
          >
            {/* Timeline Dot */}
            <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-[#13111c] border-2 border-purple-500 flex items-center justify-center z-10">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
            </div>

            <div className="bg-[#110f18] p-6 md:p-8 rounded-2xl border border-[#272338] shadow-lg hover:border-purple-500/30 transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h4 className="text-xl md:text-2xl font-bold text-[#f1f5f9] mb-1">{exp.role}</h4>
                  <div className="flex items-center gap-2 text-[#94a3b8]">
                    <Building2 size={16} />
                    <span className="text-sm md:text-base">{exp.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-[#272338]/50 rounded-full text-[#94a3b8] text-xs font-medium">
                  <Calendar size={14} />
                  {exp.period}
                </div>
              </div>

              <div className="space-y-4">
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[#94a3b8] text-sm md:text-base leading-relaxed">
                      <CheckCircle2 className="text-purple-500 mt-1 flex-shrink-0" size={18} />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#272338]">
                  {exp.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold px-3 py-1 bg-[#272338] text-[#94a3b8] rounded-full uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
