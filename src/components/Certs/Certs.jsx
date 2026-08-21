import React, { useState, useEffect, useCallback } from "react";
import { certificatesData } from "../../data/portfolioData";
import "./Certs.css";

export const Certs = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const closeModal = useCallback(() => {
    setSelectedCert(null);
    document.body.style.overflow = "unset";
  }, []);

  const openModal = (cert) => {
    setSelectedCert(cert);
    document.body.style.overflow = "hidden";
  };

  // Manejo de la tecla Escape para cerrar el modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && selectedCert) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCert, closeModal]);

  return (
    <div className="section-card-wrapper certs-card" id="certs">
      {/* Encabezado Dashboard */}
      <div className="section-header">
        <div className="section-title-group">
          <span className="section-icon" role="img" aria-label="Certificados">
            📜
          </span>
          <h3 className="section-title">Formación & Acreditaciones</h3>
        </div>
        <span className="pixel-tag">
          {certificatesData?.length || 0} Certificados
        </span>
      </div>

      {/* Scroll Horizontal de Cards */}
      <div className="certs-horizontal-scroll">
        {certificatesData && certificatesData.length > 0 ? (
          certificatesData.map((cert, index) => {
            const keyId = cert.id || `cert-${index}`;
            return (
              <div key={keyId} className="cert-box">
                {/* Previsualización limpia en Card */}
                <div
                  className="cert-media-preview"
                  onClick={() => openModal(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && openModal(cert)}
                >
                  {cert.pdf ? (
                    <div className="pdf-thumbnail-wrapper">
                      <object
                        data={`${cert.pdf}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                        type="application/pdf"
                        className="cert-pdf-thumbnail"
                        title={`Vista previa de ${cert.title}`}
                      >
                        <div className="cert-img-fallback">
                          <span className="fallback-icon">📄</span>
                        </div>
                      </object>
                    </div>
                  ) : (
                    <div className="cert-img-fallback">
                      <span className="fallback-icon">📄</span>
                      <span className="fallback-text">PDF no disponible</span>
                    </div>
                  )}
                  <div className="cert-overlay">
                    <span className="overlay-btn">
                      <span className="btn-icon">👁️</span> Vista Previa
                    </span>
                  </div>
                </div>

                {/* Detalles de Card */}
                <div className="cert-content">
                  <div className="cert-box-top">
                    <span className="pixel-tag">
                      {cert.badge || "Certificado"}
                    </span>
                    {cert.period && (
                      <span className="cert-period">{cert.period}</span>
                    )}
                  </div>

                  <h4 className="cert-item-title" title={cert.title}>
                    {cert.title}
                  </h4>

                  <p className="cert-issuer">
                    <span className="issuer-icon">🏛️</span> {cert.issuer}
                  </p>
                </div>

                {/* Footer Card */}
                <div className="cert-footer">
                  <div className="cert-meta">
                    {cert.hours && (
                      <span className="cert-hours-badge">⏱️ {cert.hours}</span>
                    )}
                    {cert.issueDate && (
                      <span className="cert-date-badge">
                        📅 {cert.issueDate}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="cert-view-btn"
                    onClick={() => openModal(cert)}
                    aria-label={`Ver detalles de ${cert.title}`}
                  >
                    <span>Detalles</span>
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="no-certs-msg">No hay certificados disponibles.</p>
        )}
      </div>

      {/* Modal Completo */}
      {selectedCert && (
        <div
          className="cert-modal-backdrop"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-cert-title"
        >
          <div
            className="cert-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="cert-modal-header">
              <div className="modal-title-group">
                <span className="pixel-tag">
                  {selectedCert.badge || "Acreditación"}
                </span>
                <h3 className="modal-cert-title" id="modal-cert-title">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={closeModal}
                aria-label="Cerrar modal"
              >
                ✕
              </button>
            </div>

            {/* Cuerpo del Modal */}
            <div className="cert-modal-body">
              <div className="modal-meta-grid">
                <div className="meta-item">
                  <span className="meta-label">Emisor:</span>
                  <span className="meta-value">{selectedCert.issuer}</span>
                </div>

                {selectedCert.issueDate && (
                  <div className="meta-item">
                    <span className="meta-label">Expedido:</span>
                    <span className="meta-value">{selectedCert.issueDate}</span>
                  </div>
                )}

                {selectedCert.credentialId && (
                  <div className="meta-item">
                    <span className="meta-label">ID Credencial:</span>
                    <span className="meta-value code-font">
                      {selectedCert.credentialId}
                    </span>
                  </div>
                )}

                {selectedCert.hours && (
                  <div className="meta-item">
                    <span className="meta-label">Intensidad:</span>
                    <span className="meta-value">{selectedCert.hours}</span>
                  </div>
                )}
              </div>

              {selectedCert.description && (
                <div className="modal-description-box">
                  <h5 className="description-title">
                    Acerca de esta acreditación
                  </h5>
                  <p className="modal-description">
                    {selectedCert.description}
                  </p>
                </div>
              )}

              <div className="modal-preview-frame">
                {selectedCert.pdf ? (
                  <div className="modal-pdf-crop-wrapper">
                    <object
                      data={`${selectedCert.pdf}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                      type="application/pdf"
                      className="modal-pdf-adapted"
                      title={`Documento PDF de ${selectedCert.title}`}
                    >
                      <div className="modal-no-preview">
                        <span>📄</span>
                        <p>Vista previa no disponible</p>
                      </div>
                    </object>
                  </div>
                ) : (
                  <div className="modal-no-preview">
                    <span>📄</span>
                    <p>Documento PDF no disponible</p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Modal */}
            <div className="cert-modal-footer">
              <button
                type="button"
                className="cert-btn secondary-btn"
                onClick={closeModal}
              >
                Cerrar
              </button>

              {selectedCert.pdf && (
                <a
                  href={selectedCert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-btn download-btn"
                >
                  <span className="btn-icon">📥</span>
                  <span>Abrir / Descargar PDF</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
