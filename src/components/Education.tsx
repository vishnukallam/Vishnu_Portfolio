import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { MorphingShape } from './MorphingShape';
import { SectionHeader } from './SectionHeader';
import { EDUCATION } from '../data/education';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Education.css';

export function Education() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="education" className="education section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Education"
          title="Academic Foundation in Computer Science"
          shape="pentagon"
          hoverShape="sunny"
          accentRole="secondary"
          titleId="education-heading"
        />

        <div className="education__list">
          {EDUCATION.map((edu) => {
            const isHovered = hoveredId === edu.id;
            return (
              <motion.article
                key={edu.id}
                className="m3-card education__card"
                onMouseEnter={() => setHoveredId(edu.id)}
                onMouseLeave={() => setHoveredId(null)}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="education__visual" aria-hidden="true">
                  <MorphingShape
                    shape={edu.shape}
                    activeShape={isHovered ? edu.hoverShape : edu.shape}
                    size={96}
                    fill="var(--accent-2-container)"
                    stroke="var(--accent-2)"
                    strokeWidth={1.3}
                  />
                  <GraduationCap
                    size={34}
                    className="education__icon"
                    style={{ color: 'var(--accent-2)' }}
                  />
                </div>

                <div className="education__content">
                  <div className="education__top">
                    <div>
                      <span className="education__degree-pill">{edu.degree}</span>
                      <h3 className="education__field">{edu.field}</h3>
                      <p className="education__institution">{edu.institution}</p>
                    </div>

                    <div className="education__cgpa-box">
                      <span className="education__cgpa-label">
                        <Award size={15} aria-hidden="true" />
                        <span>CGPA</span>
                      </span>
                      <span className="education__cgpa-value">{edu.cgpa}</span>
                    </div>
                  </div>

                  <div className="education__meta">
                    <span className="education__meta-item">
                      <MapPin size={15} aria-hidden="true" />
                      <span>{edu.location}</span>
                    </span>
                    <span className="education__meta-item">
                      <Calendar size={15} aria-hidden="true" />
                      <span>{edu.duration}</span>
                    </span>
                  </div>

                  <div className="education__focus">
                    {edu.courseworkFocus.map((topic) => (
                      <span key={topic} className="education__focus-pill">
                        {topic}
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
