import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certificatesData } from "../../data/portfolioData";
import {
  ScrollText,
  Award,
  Calendar,
  Building2,
  Download,
  X,
  Eye,
  EyeOff,
  Search,
  Clock,
  Sparkles,
  ExternalLink,
  BadgeCheck,
} from "lucide-react";

const MONTHS = {
  ene: 0,
  feb: 1,
  mar: 2,
  abr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  ago: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dic: 11,
};

// "10 Dec 2026" | "28 jun 2024" | "2026" -> timestamp
const parseDate = (value) => {
  if (!value) return 0;
  const parts = String(value).trim().toLowerCase().split(/\s+/);
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10);
    const month = MONTHS[parts[1].slice(0, 3)];
    const year = parseInt(parts[2], 10);
    if (month !== undefined && !Number.isNaN(year)) {
      return new Date(year, month, Number.isNaN(day) ? 1 : day).getTime();
    }
  }
  const match = String(value).match(/\d{4}/);
  return match ? new Date(Number(match[0]), 0, 1).getTime() : 0;
};

// "8h 51m" | "313h" | "6h" -> horas decimales
const parseHours = (value) => {
  if (!value) return 0;
  const text = String(value).toLowerCase();
  const h = text.match(/(\d+(?:[.,]\d+)?)\s*h/);
  const m = text.match(/(\d+)\s*m/);
  let total = 0;
  if (h) total += parseFloat(h[1].replace(",", "."));
  if (m) total += parseInt(m[1], 10) / 60;
  return total;
};

// Miniatura generada de la primera página del PDF
const thumbFor = (pdf) =>
  pdf
    ? pdf.replace("/assets/certs/", "/assets/certs/thumbs/").replace(/\.pdf$/i, ".jpg")
    : null;

const CATEGORY_STYLES = {
  IA: {
    label: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    icon: "text-emerald-400",
    glow: "from-emerald-500/25",
  },
  Frontend: {
    label: "bg-sky-500/10 text-sky-400 border-sky-500/30",
    icon: "text-sky-400",
    glow: "from-sky-500/25",
  },
  Backend: {
    label: "bg-indigo-500/10 text-indigo-400 border-indigo-500/30",
    icon: "text-indigo-400",
    glow: "from-indigo-500/25",
  },
  General: {
    label: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    icon: "text-amber-400",
    glow: "from-amber-500/25",
  },
};

const styleFor = (category) => CATEGORY_STYLES[category] || CATEGORY_STYLES.General;

export const Certs = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [showViewer, setShowViewer] = useState(false);
  const [columns, setColumns] = useState(1);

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

  // Newest first
  const sortedCerts = useMemo(
    () =>
      [...certificatesData].sort(
        (a, b) =>
          parseDate(b.issueDate || b.period) - parseDate(a.issueDate || a.period),
      ),
    [],
  );

  // Define categories based on data
  const categories = useMemo(() => {
    const cats = new Set(["Todos"]);
    sortedCerts.forEach((cert) => {
      if (cert.category) cats.add(cert.category);
    });
    return Array.from(cats);
  }, [sortedCerts]);

  const stats = useMemo(() => {
    const hours = sortedCerts.reduce((acc, cert) => acc + parseHours(cert.hours), 0);
    const issuers = new Set(sortedCerts.map((cert) => cert.issuer));
    return {
      total: sortedCerts.length,
      hours: Math.round(hours),
      issuers: issuers.size,
    };
  }, [sortedCerts]);

  // Filtered certificates
  const filteredCerts = useMemo(() => {
    const term = query.trim().toLowerCase();
    return sortedCerts.filter((cert) => {
      const matchesCategory =
        activeCategory === "Todos" || cert.category === activeCategory;
      const matchesQuery =
        !term ||
        [cert.title, cert.issuer, cert.badge, cert.description]
          .filter(Boolean)
          .some((field) => String(field).toLowerCase().includes(term));
      return matchesCategory && matchesQuery;
    });
  }, [sortedCerts, activeCategory, query]);

  const closeModal = useCallback(() => {
    setSelectedCert(null);
    setShowViewer(false);
    document.body.style.overflow = "unset";
  }, []);

  const openModal = (cert) => {
    setSelectedCert(cert);
    setShowViewer(false);
    document.body.style.overflow = "hidden";
  };

  const handleFilterClick = (cat) => {
    setActiveCategory(cat);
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
  const CertCard = ({ cert }) => {
    const accent = styleFor(cert.category);
    const thumb = thumbFor(cert.pdf);

    return (
      <div className="bg-[#110f18] border border-[#272338] rounded-2xl flex flex-col justify-between hover:border-purple-500/50 transition-all group h-full overflow-hidden">
        {/* Preview de la primera página del certificado */}
        <button
          type="button"
          onClick={() => openModal(cert)}
          aria-label={`Ver detalles de ${cert.title}`}
          className="relative block w-full aspect-[1.414/1] overflow-hidden bg-gradient-to-br from-[#1a1726] via-[#13111c] to-[#272338]"
        >
          {thumb ? (
            <>
              <img
                src={thumb}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-30"
              />
              <img
                src={thumb}
                alt={`Vista previa del certificado ${cert.title}`}
                loading="lazy"
                decoding="async"
                className="relative w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                onError={(e) => {
                  e.currentTarget.style.opacity = "0";
                }}
              />
            </>
          ) : (
            <span className="absolute inset-0 flex items-center justify-center">
              <ScrollText size={40} className="text-[#3c3550]" />
            </span>
          )}

          <span
            className={`absolute inset-0 bg-gradient-to-t ${accent.glow} via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}
          />

          <span className="absolute top-3 left-3 max-w-[70%]">
            <span
              className={`inline-block text-[10px] font-bold px-2 py-1 rounded uppercase border ${accent.label} backdrop-blur-sm`}
            >
              {cert.badge || "Certificado"}
            </span>
          </span>

          {cert.isNew && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full uppercase bg-emerald-500 text-[#0b0a10] shadow-lg shadow-emerald-500/30">
              <Sparkles size={11} /> Nuevo
            </span>
          )}

          <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 py-2 text-[11px] font-semibold text-white bg-black/55 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <Eye size={13} /> Vista previa
          </span>
        </button>

        <div className="p-5 flex flex-col flex-1">
          <h4 className="text-base font-bold text-[#f1f5f9] leading-snug mb-2 group-hover:text-purple-400 transition-colors line-clamp-3">
            {cert.title}
          </h4>

          <div className="flex items-center gap-2 text-[#94a3b8] text-sm mb-4">
            <Building2 size={14} className={accent.icon} />
            <span className="truncate">{cert.issuer}</span>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 text-[11px] text-[#94a3b8]">
            {cert.hours && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#171425] border border-[#272338] rounded-md">
                <Clock size={11} /> {cert.hours}
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#171425] border border-[#272338] rounded-md">
              <Calendar size={11} /> {cert.issueDate || cert.period}
            </span>
          </div>

          <button
            onClick={() => openModal(cert)}
            className="mt-5 w-full py-2 bg-[#272338] hover:bg-purple-600 text-[#f1f5f9] rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2"
          >
            <ScrollText size={16} />
            Ver Detalles
          </button>
        </div>
      </div>
    );
  };

  // Determine which certificates to show
  const displayedCerts = isExpanded
    ? filteredCerts
    : filteredCerts.slice(0, columns);

  return (
    <section
      className="bg-[#13111c] border border-[#272338] rounded-3xl p-6 md:p-8 shadow-xl"
      id="certs"
    >
      <div className="flex flex-wrap justify-between items-center mb-6 gap-4 border-b border-[#272338] pb-4">
        <div className="flex items-center gap-3">
          <Award className="text-purple-500" size={24} />
          <h3 className="font-['Press_Start_2P'] text-xs md:text-sm text-[#e8e8c6] uppercase tracking-wider">
            Formación & Acreditaciones
          </h3>
        </div>

        {/* Resumen rápido de la formación */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/30 rounded-full">
            <BadgeCheck size={13} /> {stats.total} certificados
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#110f18] text-[#94a3b8] border border-[#272338] rounded-full">
            <Clock size={13} /> +{stats.hours}h de formación
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#110f18] text-[#94a3b8] border border-[#272338] rounded-full">
            <Building2 size={13} /> {stats.issuers} emisores
          </span>
        </div>
      </div>

      {/* Tabs / Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const count =
              cat === "Todos"
                ? sortedCerts.length
                : sortedCerts.filter((cert) => cert.category === cat).length;
            return (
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
                <span
                  className={`ml-2 text-[10px] ${
                    activeCategory === cat ? "text-white/70" : "text-[#6b7280]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7280]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsExpanded(false);
            }}
            placeholder="Buscar certificado o emisor..."
            className="w-full pl-9 pr-3 py-2 bg-[#110f18] border border-[#272338] rounded-full text-xs text-[#f1f5f9] placeholder:text-[#6b7280] focus:outline-none focus:border-purple-500/60 transition-colors"
          />
        </div>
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
        <div className="text-center py-12 text-[#94a3b8] text-sm">
          No se encontraron certificados con esos filtros.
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
              className="bg-[#13111c] border border-[#272338] w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-[#13111c]/90 backdrop-blur-md p-6 border-b border-[#272338] flex justify-between items-start gap-4 z-10">
                <div className="pr-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-1 rounded uppercase border ${
                        styleFor(selectedCert.category).label
                      }`}
                    >
                      {selectedCert.badge || "Acreditación"}
                    </span>
                    {selectedCert.isNew && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full uppercase bg-emerald-500 text-[#0b0a10]">
                        <Sparkles size={11} /> Nuevo
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg md:text-2xl font-bold text-[#f1f5f9]">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors flex-shrink-0"
                  aria-label="Cerrar"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="bg-[#110f18] border border-[#272338] rounded-xl p-4">
                    <p className="text-[10px] text-[#94a3b8] uppercase tracking-wider mb-1">
                      Emisor
                    </p>
                    <p className="text-[#f1f5f9] text-sm font-medium flex items-center gap-2">
                      <Building2 size={15} className="text-purple-500" />
                      {selectedCert.issuer}
                    </p>
                  </div>
                  <div className="bg-[#110f18] border border-[#272338] rounded-xl p-4">
                    <p className="text-[10px] text-[#94a3b8] uppercase tracking-wider mb-1">
                      Fecha
                    </p>
                    <p className="text-[#f1f5f9] text-sm font-medium flex items-center gap-2">
                      <Calendar size={15} className="text-purple-500" />
                      {selectedCert.issueDate || selectedCert.period}
                    </p>
                  </div>
                  {selectedCert.hours && (
                    <div className="bg-[#110f18] border border-[#272338] rounded-xl p-4">
                      <p className="text-[10px] text-[#94a3b8] uppercase tracking-wider mb-1">
                        Intensidad
                      </p>
                      <p className="text-[#f1f5f9] text-sm font-medium flex items-center gap-2">
                        <Clock size={15} className="text-purple-500" />
                        {selectedCert.hours}
                      </p>
                    </div>
                  )}
                  {selectedCert.credentialId && (
                    <div className="bg-[#110f18] border border-[#272338] rounded-xl p-4">
                      <p className="text-[10px] text-[#94a3b8] uppercase tracking-wider mb-1">
                        ID Credencial
                      </p>
                      <p className="text-[#f1f5f9] text-sm font-mono break-all">
                        {selectedCert.credentialId}
                      </p>
                    </div>
                  )}
                </div>

                {selectedCert.description && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-[#f1f5f9] uppercase tracking-wider">
                      Descripción
                    </h4>
                    <p className="text-[#94a3b8] text-sm leading-relaxed">
                      {selectedCert.description}
                    </p>
                  </div>
                )}

                {selectedCert.pdf && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-sm font-semibold text-[#f1f5f9] uppercase tracking-wider">
                        Vista Previa
                      </h4>
                      <button
                        onClick={() => setShowViewer((v) => !v)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-purple-300 hover:text-purple-200 transition-colors"
                      >
                        <ScrollText size={13} />
                        {showViewer ? "Ocultar visor PDF" : "Cargar visor PDF"}
                      </button>
                    </div>

                    <div className="w-full bg-[#110f18] rounded-xl border border-[#272338] overflow-hidden">
                      {showViewer ? (
                        <iframe
                          src={`${encodeURI(selectedCert.pdf)}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                          className="w-full h-[70vh] max-h-[720px]"
                          title={`Certificado ${selectedCert.title}`}
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setShowViewer(true)}
                          className="relative block w-full"
                          aria-label="Cargar visor PDF"
                        >
                          <img
                            src={thumbFor(selectedCert.pdf)}
                            alt={`Vista previa del certificado ${selectedCert.title}`}
                            className="w-full max-h-[60vh] object-contain bg-[#0d0b13]"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 hover:opacity-100 transition-opacity">
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600 text-white text-xs font-semibold">
                              <ScrollText size={14} /> Abrir visor interactivo
                            </span>
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={closeModal}
                    className="flex-1 py-3 bg-[#272338] hover:bg-[#332e42] text-[#f1f5f9] rounded-xl font-semibold transition-all"
                  >
                    Cerrar
                  </button>
                  {selectedCert.pdf && (
                    <>
                      <a
                        href={encodeURI(selectedCert.pdf)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 bg-[#272338] hover:bg-[#332e42] text-[#f1f5f9] rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        <ExternalLink size={17} />
                        Ver Original
                      </a>
                      <a
                        href={encodeURI(selectedCert.pdf)}
                        download
                        className="flex-1 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
                      >
                        <Download size={17} />
                        Descargar PDF
                      </a>
                    </>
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
