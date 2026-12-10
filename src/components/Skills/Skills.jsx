import React from "react";
import { motion } from "framer-motion";
import { skillCategories } from "../../data/portfolioData";
import { Code2 } from "lucide-react";

export const Skills = () => {
  const totalSkills = skillCategories.reduce(
    (acc, cat) => acc + cat.skills.length,
    0,
  );

  return (
    <section
      className="bg-[#13111c] border border-[#272338] rounded-3xl p-6 md:p-8 shadow-xl"
      id="skills"
    >
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4 border-b border-[#272338] pb-4">
        <div className="flex items-center gap-3">
          <Code2 className="text-purple-500" size={24} />
          <h3 className="font-['Press_Start_2P'] text-xs md:text-sm text-[#e8e8c6] uppercase tracking-wider">
            Stack Técnico
          </h3>
        </div>
        <span className="font-['Press_Start_2P'] text-[10px] px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
          {totalSkills} Skills
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[#110f18] p-6 rounded-2xl border border-[#272338] hover:border-purple-500/50 transition-all"
          >
            <h4 className="text-purple-400 font-bold text-lg mb-4">{cat.title}</h4>
            <div className="space-y-3">
              {cat.skills.map((s, sIdx) => (
                <div
                  key={sIdx}
                  className="flex justify-between items-center gap-3 group"
                >
                  <span className="text-[#f1f5f9] text-sm group-hover:text-white transition-colors">
                    {s.name}
                  </span>
                  <span className="text-[10px] font-medium px-2 py-0.5 bg-[#272338] text-[#94a3b8] rounded uppercase flex-shrink-0">
                    {s.level}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
