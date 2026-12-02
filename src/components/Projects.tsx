import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Lock } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { MorphingShape } from './MorphingShape';
import { ProjectIllustration } from './ProjectIllustration';
import { SectionHeader } from './SectionHeader';
import { PROJECTS } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Projects.css';

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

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
                  <ProjectIllustration
                    type={project.illustrationType}
                    hovered={isHovered}
                  />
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
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary projects__btn"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
