import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MessageSquare } from 'lucide-react';
import { MorphingShape } from './MorphingShape';
import { SectionHeader } from './SectionHeader';
import { WORK_EXPERIENCE } from '../data/experience';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Experience.css';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="experience" className="experience section" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Work Experience"
          title="Professional Communication & Support"
          subtitle="Hands-on industry experience delivering accurate, timely customer resolutions."
          shape="pill"
          hoverShape="oval"
          accentRole="secondary"
          titleId="experience-heading"
        />

        <div className="experience__list">
          {WORK_EXPERIENCE.map((item) => {
            const isHovered = hoveredId === item.id;
            return (
              <motion.article
                key={item.id}
                className="m3-card experience__card"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="experience__aside">
                  <div className="experience__badge" aria-hidden="true">
                    <MorphingShape
                      shape={item.shape}
                      activeShape={isHovered ? item.hoverShape : item.shape}
                      size={74}
                      fill="var(--accent-2-container)"
                      stroke="var(--accent-2)"
                      strokeWidth={1.1}
                    />
                    <MessageSquare
                      size={24}
                      className="experience__badge-icon"
                      style={{ color: 'var(--accent-2)' }}
                    />
                  </div>
                  <span className="experience__duration">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{item.duration}</span>
                  </span>
                </div>

                <div className="experience__content">
                  <div className="experience__header">
                    <div>
                      <h3 className="experience__role">{item.role}</h3>
                      <p className="experience__company">
                        <Briefcase size={16} aria-hidden="true" />
                        <span>{item.company}</span>
                        <span className="experience__sep" aria-hidden="true">&bull;</span>
                        <span className="experience__client">{item.clientContext}</span>
                      </p>
                    </div>
                  </div>

                  <ul className="experience__highlights">
                    {item.highlights.map((point) => (
                      <li key={point} className="experience__highlight-item">
                        <CheckCircle2
                          size={17}
                          className="experience__check"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="experience__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="experience__tag">
                        {tag}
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
