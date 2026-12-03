import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certificatesData } from "../../data/portfolioData";
import { ScrollText, Award, Calendar, Building2, Download, X, Filter, ChevronDown, ChevronUp, Minimize2, Eye, EyeOff } from "lucide-react";

export const Certs = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [isExpanded, setIsExpanded] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [columns, setColumns] = useState(1);
  const dropdownRef = useRef(null);

  // Handle responsive columns for "See more" logic
  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 1024) {
        setColumns(3);
      } else if (window.innerWidth >= 640) {
        setColumns(2);
      } else {
        setColumns(1);
      }
    };

    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Define categories based on data
  const categories = useMemo(() => {
    const cats = new Set(["Todos"]);
    certificatesData.forEach(cert => {
      if (cert.category) cats.add(cert.category);
    });
    return Array.from(cats);
  }, []);

  // Filtered certificates
  const filteredCerts = useMemo(() => {
    if (activeCategory === "Todos") return certificatesData;
    return certificatesData.filter(cert => cert.category === activeCategory);
  }, [activeCategory]);

  const closeModal = useCallback(() => {
    setSelectedCert(null);
    document.body.style.overflow = "unset";
  }, []);

  const openModal = (cert) => {
    setSelectedCert(cert);
    setDropdownOpen(false);
    document.body.style.overflow = "hidden";
  };

  const handleFilterClick = (cat) => {
    setActiveCategory(cat);
    setDropdownOpen(false);
    setIsExpanded(false); // Reset expansion when changing category
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && selectedCert) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert, closeModal]);

  // Reusable certificate card
  const CertCard = ({ cert }) => (
    <div className="bg-[#110f18] border border-[#272338] rounded-2xl p-6 flex flex-col justify-between hover:border-purple-500/50 transition-all group h-full">
      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-bold px-2 py-1 bg-purple-500/10 text-purple-400 rounded uppercase">
            {cert.badge || "Certificado"}
          </span>
          <span className="text-[10px] text-[#94a3b8] flex items-center gap-1">
            <Calendar size={12} /> {cert.period}
          </span>
        </div>

        <div>
          <h4 className="text-lg font-bold text-[#f1f5f9] leading-tight mb-2 group-hover:text-purple-400 transition-colors">
            {cert.title}
          </h4>
          <div className="flex items-center gap-2 text-[#94a3b8] text-sm">
            <Building2 size={14} className="text-purple-500/70" />
            <span className="truncate">{cert.issuer}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => openModal(cert)}
        className="mt-6 w-full py-2 bg-[#272338] hover:bg-purple-600 text-[#f1f5f9] rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
      >
        <ScrollText size={16} />
        Ver Detalles
      </button>
    </div>
  );

  // Determine which certificates to show
  const displayedCerts = isExpanded 
    ? filteredCerts 
    : filteredCerts.slice(0, columns);

  return (
    <section className="bg-[#13111c] border border-[#272338] rounded-3xl p-6 md:p-8 shadow-xl" id="certs">
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4 border-b border-[#272338] pb-4">
        <div className="flex items-center gap-3">
          <Award className="text-purple-500" size={24} />
          <h3 className="font-['Press_Start_2P'] text-xs md:text-sm text-[#e8e8c6] uppercase tracking-wider">
            Formación & Acreditaciones
          </h3>
        </div>
        <div className="flex items-center gap-2 text-[#94a3b8] text-xs font-medium">
          <Filter size={14} />
          <span>{filteredCerts.length} {filteredCerts.length === 1 ? "Certificado" : "Certificados"}</span>
        </div>
      </div>

      {/* Tabs / Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilterClick(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
              activeCategory === cat
                ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                : "bg-[#110f18] text-[#94a3b8] border border-[#272338] hover:border-purple-500/50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Certificates */}
      <div className="relative">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {displayedCerts.map((cert) => (
              <motion.div
                key={cert.id || cert.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <CertCard cert={cert} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* See More / See Less Button */}
        {filteredCerts.length > columns && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`flex items-center gap-2 px-8 py-3 rounded-2xl font-bold text-sm transition-all duration-300 ${
                isExpanded 
                  ? "bg-[#272338] text-[#94a3b8] hover:text-white hover:bg-[#332e42]" 
                  : "bg-purple-600 text-white shadow-lg shadow-purple-500/30 hover:bg-purple-700"
              }`}
            >
              {isExpanded ? (
                <>
                  <EyeOff size={18} />
                  Ver menos
                </>
              ) : (
                <>
                  <Eye size={18} />
                  Ver más ({filteredCerts.length - columns})
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredCerts.length === 0 && (
        <div className="text-center py-12 text-[#94a3b8]">
          No se encontraron certificados en esta categoría.
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#13111c] border border-[#272338] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[#13111c]/90 backdrop-blur-md p-6 border-b border-[#272338] flex justify-between items-center z-10">
                <div className="pr-4">
                  <span className="text-[10px] font-bold px-2 py-1 bg-purple-500/10 text-purple-400 rounded uppercase mb-2 inline-block">
                    {selectedCert.badge || "Acreditación"}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-[#f1f5f9]">{selectedCert.title}</h3>
                </div>
                <button onClick={closeModal} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="p-6 md:p-8 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-xs text-[#94a3b8] uppercase tracking-wider">Emisor</p>
                    <p className="text-[#f1f5f9] font-medium flex items-center gap-2"><Building2 size={16} className="text-purple-500"/> {selectedCert.issuer}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-[#94a3b8] uppercase tracking-wider">Fecha</p>
                    <p className="text-[#f1f5f9] font-medium flex items-center gap-2"><Calendar size={16} className="text-purple-500"/> {selectedCert.issueDate || selectedCert.period}</p>
                  </div>
                  {selectedCert.hours && (
                    <div className="space-y-1">
                      <p className="text-xs text-[#94a3b8] uppercase tracking-wider">Intensidad</p>
                      <p className="text-[#f1f5f9] font-medium">{selectedCert.hours}</p>
                    </div>
                  )}
                  {selectedCert.credentialId && (
                    <div className="space-y-1">
                      <p className="text-xs text-[#94a3b8] uppercase tracking-wider">ID Credencial</p>
                      <p className="text-[#f1f5f9] font-mono text-sm">{selectedCert.credentialId}</p>
                    </div>
                  )}
                </div>

                {selectedCert.description && (
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-[#f1f5f9]">Descripción</h4>
                    <p className="text-[#94a3b8] leading-relaxed">{selectedCert.description}</p>
                  </div>
                )}

                {selectedCert.pdf && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-[#f1f5f9]">Vista Previa</h4>
                    <div className="aspect-video w-full bg-[#110f18] rounded-xl border border-[#272338] overflow-hidden">
                      <iframe
                        src={`${encodeURI(selectedCert.pdf)}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                        className="w-full h-full"
                        title="PDF Preview"
                      />
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    onClick={closeModal}
                    className="flex-1 py-3 bg-[#272338] hover:bg-[#332e42] text-[#f1f5f9] rounded-xl font-semibold transition-all"
                  >
                    Cerrar
                  </button>
                  {selectedCert.pdf && (
                    <a
                      href={encodeURI(selectedCert.pdf)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                    >
                      <Download size={18} />
                      Descargar PDF
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
