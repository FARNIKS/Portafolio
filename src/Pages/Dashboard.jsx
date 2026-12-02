import React from "react";
import { motion } from "framer-motion";
import { Navbar } from "../components/Navbar/Navbar";
import { Hero } from "../components/Hero/Hero";
import { Skills } from "../components/Skills/Skills";
import { Experience } from "../components/Experience/Experience";
import { Projects } from "../components/Projects/Projects";
import { Certs } from "../components/Certs/Certs";
import { aboutData, contactData } from "../data/portfolioData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export const Dashboard = () => {
  const whatsappMessage = encodeURIComponent(
    contactData.whatsappMessage,
  );

  const emailSubject = encodeURIComponent(
    "Propuesta de Proyecto / Contacto desde Portafolio",
  );
  const emailBody = encodeURIComponent(
    "Hola Miguel,\n\nMe gustaría ponerme en contacto contigo para hablar sobre...\n\nSaludos!",
  );
  const mailtoLink = `mailto:${contactData.email}?subject=${emailSubject}&body=${emailBody}`;

  return (
    <div className="min-h-screen w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
      <Navbar />

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-24 pb-12"
      >
        {/* Hero Section */}
        <div className="md:col-span-12">
          <Hero />
        </div>

        {/* Sección Sobre Mí */}
        <motion.section
          variants={itemVariants}
          className="md:col-span-12 bg-[#13111c] border border-[#272338] rounded-3xl p-6 md:p-8 shadow-xl"
          id="about"
        >
          <div className="flex flex-wrap justify-between items-center mb-8 gap-4 border-b border-[#272338] pb-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              <h3 className="font-['Press_Start_2P'] text-xs md:text-sm text-[#e8e8c6] uppercase tracking-wider">
                Sobre Mí
              </h3>
            </div>
            <span className="font-['Press_Start_2P'] text-[10px] px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded">
              {aboutData.tag}
            </span>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-[#110f18] p-6 md:p-8 rounded-2xl border border-[#272338] text-[#94a3b8] leading-relaxed">
              {aboutData.subtitle && (
                <p className="text-lg md:text-xl font-semibold text-[#f1f5f9] mb-6">
                  {aboutData.subtitle}
                </p>
              )}

              {aboutData.bio
                .split("\n\n")
                .filter(Boolean)
                .map((paragraph, idx) => (
                  <p key={idx} className="mb-4 last:mb-0">
                    {paragraph}
                  </p>
                ))}
            </div>

            {/* Tarjetas de Métricas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {aboutData.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="bg-[#110f18] p-5 rounded-2xl border border-[#272338] flex flex-col justify-center transition-all hover:border-purple-500/50"
                >
                  <h4 className={`font-bold text-sm md:text-base mb-1 ${metric.colorClass}`}>
                    {metric.title}
                  </h4>
                  <p className="text-xs text-[#94a3b8]">{metric.text}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Other Sections */}
        <div className="md:col-span-12"><Skills /></div>
        <div className="md:col-span-12"><Experience /></div>
        <div className="md:col-span-12"><Projects /></div>
        <div className="md:col-span-12"><Certs /></div>

        {/* Sección Contacto */}
        <motion.section
          variants={itemVariants}
          className="md:col-span-12 bg-[#13111c] border border-[#272338] rounded-3xl p-8 md:p-12 shadow-xl text-center"
          id="contact"
        >
          <div className="flex flex-col items-center gap-6">
            <span className="font-['Press_Start_2P'] text-[10px] px-4 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full uppercase">
              Disponible
            </span>
            <h3 className="text-2xl md:text-4xl font-bold text-[#f1f5f9]">
              ¿Hablamos de un proyecto?
            </h3>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <a href={mailtoLink} className="contact-btn">
                ✉️ Enviar Correo
              </a>

              <a
                href={`https://wa.me/${contactData.whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="contact-btn whatsapp-btn"
              >
                💬 WhatsApp
              </a>

              <a
                href={contactData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-btn"
              >
                👾 GitHub Profile
              </a>
            </div>
          </div>
        </motion.section>
      </motion.main>
    </div>
  );
};

export default Dashboard;