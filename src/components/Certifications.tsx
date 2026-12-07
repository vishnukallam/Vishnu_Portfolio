import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, Eye, FileImage, X } from 'lucide-react';
import { MorphingShape } from './MorphingShape';
import { SectionHeader } from './SectionHeader';
import { CERTIFICATIONS, type CertificationItem } from '../data/certifications';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Certifications.css';

export function Certifications() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const openModal = (cert: CertificationItem, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setSelectedCert(cert);
  };

  const closeModal = () => {
    setSelectedCert(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  // Focus trap & Escape key handling for accessibility
  useEffect(() => {
    if (!selectedCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the close button on open
    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certifications" className="certs section" aria-labelledby="certs-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified Learning & Credentials"
          subtitle="Structured courses and specializations completed across Power BI, Python, Git/GitHub, Data Analysis, and Generative AI."
          shape="flower"
          hoverShape="cookie12"
          accentRole="primary"
          titleId="certs-heading"
        />

        <div className="certs__grid">
          {CERTIFICATIONS.map((cert, index) => {
            const isHovered = hoveredId === cert.id;
            const isPrimary = index % 2 === 0;
            const accent = isPrimary ? 'var(--accent)' : 'var(--accent-2)';
            const container = isPrimary
              ? 'var(--accent-container)'
              : 'var(--accent-2-container)';

            return (
              <motion.article
                key={cert.id}
                className="m3-card certs__card"
                onMouseEnter={() => setHoveredId(cert.id)}
                onMouseLeave={() => setHoveredId(null)}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Certificate Preview Thumbnail / Placeholder */}
                <div className="certs__preview">
                  {cert.imagePath ? (
                    <img
                      src={cert.imagePath}
                      alt={`${cert.title} certificate from ${cert.issuer}`}
                      loading="lazy"
                      className={`certs__preview-img ${
                        cert.imageFit === 'contain' ? 'certs__preview-img--contain' : ''
                      }`}
                    />
                  ) : (
                    <div className="certs__placeholder" aria-hidden="true">
                      <MorphingShape
                        shape={cert.shape}
                        activeShape={isHovered ? cert.hoverShape : cert.shape}
                        size={68}
                        fill={container}
                        stroke={accent}
                        strokeWidth={1.1}
                      />
                      <Award size={22} className="certs__placeholder-icon" style={{ color: accent }} />
                      <span className="certs__placeholder-label">Certificate Image Slot</span>
                    </div>
                  )}
                </div>

                <div className="certs__body">
                  <span className="certs__issuer">{cert.issuer}</span>
                  <h3 className="certs__title">{cert.title}</h3>
                  {cert.description && (
                    <p className="certs__desc">{cert.description}</p>
                  )}

                  <button
                    type="button"
                    className="btn btn-tonal certs__view-btn"
                    onClick={(e) => openModal(cert, e.currentTarget)}
                  >
                    <Eye size={16} aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Accessible Modal Preview */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="certs-modal__backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
          >
            <motion.div
              ref={modalRef}
              className="certs-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              aria-describedby="cert-modal-desc"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="certs-modal__header">
                <div>
                  <span className="certs-modal__issuer">{selectedCert.issuer}</span>
                  <h3 id="cert-modal-title" className="certs-modal__title">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="certs-modal__close"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div id="cert-modal-desc" className="certs-modal__stage">
                {selectedCert.description && (
                  <p className="certs-modal__desc">
                    {selectedCert.description}
                    {selectedCert.issuedDate ? ` Issued: ${selectedCert.issuedDate}.` : ''}
                  </p>
                )}
                {selectedCert.imagePath ? (
                  <img
                    src={selectedCert.imagePath}
                    alt={`${selectedCert.title} issued by ${selectedCert.issuer}`}
                    className="certs-modal__image"
                  />
                ) : (
                  <div className="certs-modal__empty">
                    <MorphingShape
                      shape={selectedCert.shape}
                      hoverShape={selectedCert.hoverShape}
                      size={96}
                      fill="var(--accent-container)"
                      stroke="var(--accent)"
                      strokeWidth={1.2}
                    />
                    <FileImage size={28} className="certs-modal__empty-icon" aria-hidden="true" />
                    <p className="certs-modal__empty-title">Certificate Image Not Uploaded Yet</p>
                    <p className="certs-modal__empty-note">
                      To display this certificate here, add the image file inside{' '}
                      <code>public/certificates/</code> and set <code>imagePath</code> in{' '}
                      <code>src/data/certifications.ts</code>.
                    </p>
                  </div>
                )}
              </div>

              <div className="certs-modal__footer">
                {selectedCert.sourceUrl && (
                  <a
                    href={selectedCert.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-tonal"
                  >
                    <span>View on GitHub</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
                <button type="button" className="btn btn-primary" onClick={closeModal}>
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
