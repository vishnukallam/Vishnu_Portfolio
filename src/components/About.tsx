import { motion } from 'framer-motion';
import { BarChart3, Code2, Sparkles } from 'lucide-react';
import { MorphingShape } from './MorphingShape';
import { SectionHeader } from './SectionHeader';
import { PROFILE } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { MaterialShapeName } from '../utils/materialShapes';
import './About.css';

interface Pillar {
  title: string;
  description: string;
  shape: MaterialShapeName;
  hoverShape: MaterialShapeName;
  icon: typeof BarChart3;
  accent: 'primary' | 'secondary';
}

const FOCUS_PILLARS: Pillar[] = [
  {
    title: 'Data Cleaning & Preparation',
    description: 'Structuring, validating, and refining datasets so downstream analysis stays dependable.',
    shape: 'cookie7',
    hoverShape: 'cookie12',
    icon: Sparkles,
    accent: 'primary',
  },
  {
    title: 'Dashboards & Insights',
    description: 'Turning numbers into clear visual narratives with Power BI, Excel, and Python.',
    shape: 'softBurst',
    hoverShape: 'sunny',
    icon: BarChart3,
    accent: 'secondary',
  },
  {
    title: 'Practical Software Solutions',
    description: 'Combining Python, SQL, and analytical thinking to solve real-world problems.',
    shape: 'gem',
    hoverShape: 'pentagon',
    icon: Code2,
    accent: 'primary',
  },
];

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="about section" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Turning Raw Data Into Clear Decisions"
          shape="clover4"
          hoverShape="flower"
          accentRole="secondary"
          titleId="about-heading"
        />

        <div className="about__layout">
          <motion.article
            className="m3-card about__editorial"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about__decor" aria-hidden="true">
              <MorphingShape
                shape="arch"
                hoverShape="pill"
                size={68}
                fill="var(--accent-container)"
                stroke="var(--accent)"
                strokeWidth={1.2}
              />
            </div>

            <p className="about__lead">{PROFILE.about}</p>

            <div className="about__tags" aria-label="Core Areas of Focus">
              <span className="about__tag">Python</span>
              <span className="about__tag">SQL</span>
              <span className="about__tag">Excel</span>
              <span className="about__tag">Power BI</span>
              <span className="about__tag">Data Visualization</span>
              <span className="about__tag">Analytical Problem-Solving</span>
            </div>
          </motion.article>

          <div className="about__pillars">
            {FOCUS_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  className="m3-card about__pillar-card"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="about__pillar-shape" aria-hidden="true">
                    <MorphingShape
                      shape={pillar.shape}
                      hoverShape={pillar.hoverShape}
                      size={52}
                      fill={
                        pillar.accent === 'primary'
                          ? 'var(--accent-container)'
                          : 'var(--accent-2-container)'
                      }
                    />
                    <Icon
                      size={20}
                      className="about__pillar-icon"
                      style={{
                        color:
                          pillar.accent === 'primary' ? 'var(--accent)' : 'var(--accent-2)',
                      }}
                    />
                  </div>
                  <div className="about__pillar-body">
                    <h3 className="about__pillar-title">{pillar.title}</h3>
                    <p className="about__pillar-desc">{pillar.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
