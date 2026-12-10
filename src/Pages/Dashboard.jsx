import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Navbar } from "../components/Navbar/Navbar";
import { Hero } from "../components/Hero/Hero";
import { Skills } from "../components/Skills/Skills";
import { Experience } from "../components/Experience/Experience";
import { Projects } from "../components/Projects/Projects";
import { Certs } from "../components/Certs/Certs";
import { Footer } from "../components/Footer/Footer";
import { aboutData, contactData } from "../data/portfolioData";
import { Download, Mail, MessageCircle, Timer } from "lucide-react";
import { Github, Linkedin } from "lucide-brands";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-purple-500 via-fuchsia-500 to-indigo-500 z-[150]"
      aria-hidden="true"
    />
  );
};

export const Dashboard = () => {
  const whatsappMessage = encodeURIComponent(contactData.whatsappMessage);

  const emailSubject = encodeURIComponent(
    "Propuesta de Proyecto / Contacto desde Portafolio",
  );
  const emailBody = encodeURIComponent(
    "Hola Miguel,\n\nMe gustaría ponerme en contacto contigo para hablar sobre...\n\nSaludos!",
  );
  const mailtoLink = `mailto:${contactData.email}?subject=${emailSubject}&body=${emailBody}`;

  return (
    <div className="min-h-screen w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
      <ScrollProgress />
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
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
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
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-[#110f18] p-5 rounded-2xl border border-[#272338] flex flex-col justify-center transition-all hover:border-purple-500/50 hover:-translate-y-0.5"
                >
                  <h4
                    className={`font-bold text-sm md:text-base mb-1 ${metric.colorClass}`}
                  >
                    {metric.title}
                  </h4>
                  <p className="text-xs text-[#94a3b8]">{metric.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Other Sections */}
        <div className="md:col-span-12">
          <Skills />
        </div>
        <div className="md:col-span-12">
          <Experience />
        </div>
        <div className="md:col-span-12">
          <Projects />
        </div>
        <div className="md:col-span-12">
          <Certs />
        </div>

        {/* Sección Contacto */}
        <motion.section
          variants={itemVariants}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="md:col-span-12 relative overflow-hidden bg-[#13111c] border border-[#272338] rounded-3xl p-8 md:p-12 shadow-xl text-center"
          id="contact"
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[420px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative flex flex-col items-center gap-6">
            <h3 className="text-2xl md:text-4xl font-bold text-[#f1f5f9]">
              ¿Hablamos de un proyecto?
            </h3>
            <p className="max-w-xl text-sm md:text-base text-[#94a3b8] leading-relaxed">
              Estoy abierto a oportunidades de desarrollo full stack. Escríbeme y
              con gusto conversamos sobre cómo puedo aportar a tu equipo.
            </p>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-2">
              <a
                href={mailtoLink}
                className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-full transition-all shadow-lg shadow-purple-500/25"
              >
                <Mail size={16} />
                Enviar Correo
              </a>

              <a
                href={`https://wa.me/${contactData.whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-emerald-600/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white text-sm font-semibold rounded-full transition-all"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>

              <a
                href={contactData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-[#110f18] text-[#f1f5f9] border border-[#272338] hover:border-purple-500/50 text-sm font-semibold rounded-full transition-all"
              >
                <Github size={16} />
                GitHub
              </a>

              <a
                href={contactData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-[#110f18] text-[#f1f5f9] border border-[#272338] hover:border-purple-500/50 text-sm font-semibold rounded-full transition-all"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>

              <a
                href={contactData.cvUrl}
                download
                className="flex items-center gap-2 px-6 py-3 bg-[#110f18] text-[#f1f5f9] border border-[#272338] hover:border-purple-500/50 text-sm font-semibold rounded-full transition-all"
              >
                <Download size={16} />
                Descargar CV
              </a>
            </div>

            <p className="flex items-center gap-2 text-[11px] text-[#6b7280] mt-2">
              <Timer size={13} className="text-purple-400" />
              Respondo normalmente en menos de 24 horas
            </p>
          </div>
        </motion.section>

        <div className="md:col-span-12">
          <Footer />
        </div>
      </motion.main>
    </div>
  );
};

export default Dashboard;
