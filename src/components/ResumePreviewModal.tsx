import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './ResumePreviewModal.css';

interface ResumePreviewModalProps {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function ResumePreviewModal({
  open,
  onClose,
  triggerRef,
}: ResumePreviewModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <ResumePreviewDialog onClose={onClose} triggerRef={triggerRef} />
      )}
    </AnimatePresence>
  );
}

interface ResumePreviewDialogProps {
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

function ResumePreviewDialog({
  onClose,
  triggerRef,
}: ResumePreviewDialogProps) {
  const prefersReducedMotion = useReducedMotion();
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let createdUrl: string | null = null;

    (async () => {
      try {
        const res = await fetch(PROFILE.resumePath);
        const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
        const isPdfOrBinary =
          contentType.includes('pdf') || contentType.includes('octet-stream');
        if (!res.ok || !isPdfOrBinary) {
          throw new Error('Resume PDF unavailable');
        }
        const buffer = await res.arrayBuffer();
        if (cancelled) return;
        const blob = new Blob([buffer], { type: 'application/pdf' });
        createdUrl = URL.createObjectURL(blob);
        setPdfBlobUrl(createdUrl);
        setStatus('ready');
      } catch {
        if (!cancelled) setStatus('error');
      }
    })();

    return () => {
      cancelled = true;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleClose = () => {
      onClose();
      window.requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], iframe, [tabindex]:not([tabindex="-1"])',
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
  }, [onClose, triggerRef]);

  const handleCloseClick = () => {
    onClose();
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  return (
    <motion.div
      className="resume-modal__backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleCloseClick();
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
    >
      <motion.div
        ref={modalRef}
        className="resume-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="resume-modal__header">
          <div className="resume-modal__title-wrap">
            <span className="resume-modal__eyebrow">Curriculum Vitae</span>
            <h2 id="resume-modal-title" className="resume-modal__title">
              {PROFILE.fullName} — Resume
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="resume-modal__close"
            onClick={handleCloseClick}
            aria-label="Close resume preview"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="resume-modal__stage">
          {status === 'loading' && (
            <div className="resume-modal__state" role="status">
              <FileText size={26} aria-hidden="true" />
              <span>Loading resume preview…</span>
            </div>
          )}

          {status === 'error' && (
            <div className="resume-modal__state" role="alert">
              <FileText size={26} aria-hidden="true" />
              <span>Unable to load inline PDF preview right now.</span>
              {PROFILE.resumeSourceUrl && (
                <a
                  href={PROFILE.resumeSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Open Resume on GitHub</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {status === 'ready' && pdfBlobUrl && (
            <iframe
              src={pdfBlobUrl}
              title={`Resume preview of ${PROFILE.fullName}`}
              className="resume-modal__iframe"
            />
          )}
        </div>

        <div className="resume-modal__footer">
          {PROFILE.resumeSourceUrl && (
            <a
              href={PROFILE.resumeSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-tonal"
            >
              <span>Open on GitHub</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleCloseClick}
          >
            Close Preview
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
