import { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Calendar, CheckCircle2, Cpu } from 'lucide-react';
import { MorphingShape } from './MorphingShape';
import { SectionHeader } from './SectionHeader';
import { INTERNSHIPS } from '../data/internships';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Internships.css';

export function Internships() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="internships" className="internships section" aria-labelledby="internships-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Internship Experience"
          title="Applied IoT, AI & Machine Learning"
          subtitle="Building hardware-aware prototypes and analytical Python pipelines with leading technical organizations."
          shape="diamond"
          hoverShape="gem"
          accentRole="primary"
          titleId="internships-heading"
        />

        <div className="internships__timeline">
          <div className="internships__rail" aria-hidden="true" />

          {INTERNSHIPS.map((item, index) => {
            const isHovered = hoveredId === item.id;
            const Icon = item.iconType === 'iot' ? Cpu : BrainCircuit;
            const isPrimary = index % 2 === 0;
            const accent = isPrimary ? 'var(--accent)' : 'var(--accent-2)';
            const container = isPrimary
              ? 'var(--accent-container)'
              : 'var(--accent-2-container)';

            return (
              <motion.article
                key={item.id}
                className="internships__row"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Timeline Expressive Node */}
                <div className="internships__node" aria-hidden="true">
                  <MorphingShape
                    shape={item.shape}
                    activeShape={isHovered ? item.hoverShape : item.shape}
                    size={54}
                    fill="var(--surface)"
                    stroke={accent}
                    strokeWidth={1.6}
                  />
                  <Icon
                    size={20}
                    className="internships__node-icon"
                    style={{ color: accent }}
                  />
                </div>

                {/* Card Content */}
                <div className="m3-card internships__card">
                  <div className="internships__card-top">
                    <div className="internships__org-wrap">
                      <h3 className="internships__org">{item.organization}</h3>
                      {item.partner && (
                        <span className="internships__partner">{item.partner}</span>
                      )}
                      <p className="internships__role">{item.role}</p>
                    </div>

                    <span
                      className="internships__duration"
                      style={{ background: container }}
                    >
                      <Calendar size={14} aria-hidden="true" />
                      <span>{item.duration}</span>
                    </span>
                  </div>

                  <ul className="internships__highlights">
                    {item.highlights.map((point) => (
                      <li key={point} className="internships__highlight-item">
                        <CheckCircle2
                          size={17}
                          style={{ color: accent }}
                          className="internships__check"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="internships__techs">
                    {item.technologies.map((tech) => (
                      <span key={tech} className="internships__tech-pill">
                        {tech}
                      </span>
                    ))}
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
