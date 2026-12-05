import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Eye, Lock, Monitor, Smartphone, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { MorphingShape } from './MorphingShape';
import { ProjectIllustration } from './ProjectIllustration';
import { SectionHeader } from './SectionHeader';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Projects.css';

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const openPreview = (project: ProjectItem, btn: HTMLButtonElement) => {
    triggerRef.current = btn;
    setPreviewMode('desktop');
    setIframeLoaded(false);
    setPreviewProject(project);
  };

  const closePreview = () => {
    setPreviewProject(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!previewProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePreview();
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
  }, [previewProject]);

  return (
    <section id="projects" className="projects section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Projects Showcase"
          title="Selected Analytical & Engineering Work"
          subtitle="Hands-on systems built across data quality engineering, proximity social discovery, Power BI sales analytics, and multi-language code execution."
          shape="burst"
          hoverShape="sunny"
          accentRole="primary"
          titleId="projects-heading"
        />

        <div className="projects__grid">
          {PROJECTS.map((project, index) => {
            const isHovered = hoveredId === project.id;

            return (
              <motion.article
                key={project.id}
                className="m3-card projects__card"
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="projects__thumb-wrap">
                  {project.liveUrl ? (
                    <button
                      type="button"
                      className="projects__thumb-btn"
                      onClick={(e) => openPreview(project, e.currentTarget)}
                      aria-label={`Open interactive live preview for ${project.title}`}
                    >
                      <ProjectIllustration
                        type={project.illustrationType}
                        hovered={isHovered}
                      />
                      <span className="projects__live-badge">
                        <Eye size={14} aria-hidden="true" />
                        <span>Click for Live Preview</span>
                      </span>
                    </button>
                  ) : (
                    <ProjectIllustration
                      type={project.illustrationType}
                      hovered={isHovered}
                    />
                  )}
                </div>

                <div className="projects__body">
                  <div className="projects__category-pill">
                    <MorphingShape
                      shape={project.accentShape}
                      activeShape={isHovered ? project.hoverShape : project.accentShape}
                      size={16}
                      fill="var(--accent)"
                    />
                    <span>{project.category}</span>
                  </div>
                  <h3 className="projects__title">{project.title}</h3>
                  <p className="projects__desc">{project.description}</p>

                  <ul className="projects__tech-list" aria-label={`Technologies used in ${project.title}`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="projects__tech-chip">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="projects__actions">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-tonal projects__btn"
                      >
                        <GitHubIcon size={16} aria-hidden="true" />
                        <span>GitHub Repo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-tonal projects__btn"
                        disabled
                        aria-disabled="true"
                        title="Verified GitHub repository URL will be added soon"
                      >
                        <Lock size={15} aria-hidden="true" />
                        <span>GitHub (Link Pending)</span>
                      </button>
                    )}

                    {project.liveUrl && (
                      <>
                        <button
                          type="button"
                          className="btn btn-outline projects__btn"
                          onClick={(e) => openPreview(project, e.currentTarget)}
                        >
                          <Eye size={15} aria-hidden="true" />
                          <span>Live Preview</span>
                        </button>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary projects__btn"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={15} aria-hidden="true" />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Live Project Preview Modal */}
      <AnimatePresence>
        {previewProject && previewProject.liveUrl && (
          <motion.div
            className="project-modal__backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) closePreview();
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.2 }}
          >
            <motion.div
              ref={modalRef}
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="project-modal__header">
                <div className="project-modal__title-wrap">
                  <span className="project-modal__eyebrow">{previewProject.category} &bull; Live Preview</span>
                  <h3 id="project-modal-title" className="project-modal__title">
                    {previewProject.title}
                  </h3>
                </div>

                <div className="project-modal__controls">
                  <div className="project-modal__viewport-toggle" role="group" aria-label="Preview viewport size">
                    <button
                      type="button"
                      className={`project-modal__mode-btn ${
                        previewMode === 'desktop' ? 'project-modal__mode-btn--active' : ''
                      }`}
                      onClick={() => setPreviewMode('desktop')}
                      aria-pressed={previewMode === 'desktop'}
                      title="Desktop preview"
                    >
                      <Monitor size={16} aria-hidden="true" />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      className={`project-modal__mode-btn ${
                        previewMode === 'mobile' ? 'project-modal__mode-btn--active' : ''
                      }`}
                      onClick={() => setPreviewMode('mobile')}
                      aria-pressed={previewMode === 'mobile'}
                      title="Mobile preview"
                    >
                      <Smartphone size={16} aria-hidden="true" />
                      <span>Mobile</span>
                    </button>
                  </div>

                  <button
                    ref={closeBtnRef}
                    type="button"
                    className="project-modal__close"
                    onClick={closePreview}
                    aria-label="Close live preview"
                  >
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="project-modal__stage">
                {!iframeLoaded && (
                  <div className="project-modal__loading" role="status">
                    <span>Loading live preview from {previewProject.liveUrl}…</span>
                  </div>
                )}
                <div
                  className={`project-modal__frame-shell ${
                    previewMode === 'mobile' ? 'project-modal__frame-shell--mobile' : ''
                  }`}
                >
                  <iframe
                    src={previewProject.liveUrl}
                    title={`Live preview of ${previewProject.title}`}
                    className="project-modal__iframe"
                    loading="lazy"
                    onLoad={() => setIframeLoaded(true)}
                  />
                </div>
              </div>

              <div className="project-modal__footer">
                {previewProject.githubUrl && (
                  <a
                    href={previewProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-tonal projects__btn"
                  >
                    <GitHubIcon size={16} aria-hidden="true" />
                    <span>GitHub Repo</span>
                  </a>
                )}
                <a
                  href={previewProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary projects__btn"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
