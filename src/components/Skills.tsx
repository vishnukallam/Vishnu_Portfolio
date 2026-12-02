import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Code2, Database, Globe, Wrench } from 'lucide-react';
import { MorphingShape } from './MorphingShape';
import { SectionHeader } from './SectionHeader';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/skills';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Skills.css';

const ICON_MAP: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  barChart: BarChart3,
  database: Database,
  wrench: Wrench,
  globe: Globe,
};

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="skills" className="skills section" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Tools, Languages & Analytical Stack"
          subtitle="Core technologies I work with across data analytics, database querying, and software development."
          shape="cookie9"
          hoverShape="clover8"
          accentRole="primary"
          titleId="skills-heading"
        />

        <div className="skills__grid">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICON_MAP[category.iconName];
            const isHovered = hoveredId === category.id;
            const accentColor =
              category.accentRole === 'primary' ? 'var(--accent)' : 'var(--accent-2)';
            const containerColor =
              category.accentRole === 'primary'
                ? 'var(--accent-container)'
                : 'var(--accent-2-container)';

            return (
              <motion.article
                key={category.id}
                className={`m3-card skills__card ${isHovered ? 'skills__card--active' : ''}`}
                onMouseEnter={() => setHoveredId(category.id)}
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
                <div className="skills__card-top">
                  <div className="skills__shape-badge" aria-hidden="true">
                    <MorphingShape
                      shape={category.shape}
                      activeShape={isHovered ? category.hoverShape : category.shape}
                      size={58}
                      fill={containerColor}
                      stroke={accentColor}
                      strokeWidth={1.1}
                    />
                    <Icon
                      size={22}
                      className="skills__icon"
                      style={{ color: accentColor }}
                    />
                  </div>
                  <span className="skills__count">
                    {category.items.length} {category.items.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <h3 className="skills__title">{category.title}</h3>
                <p className="skills__subtitle">{category.subtitle}</p>

                <ul className="skills__list" aria-label={`${category.title} technologies`}>
                  {category.items.map((item) => (
                    <li key={item} className="skills__chip">
                      <span
                        className="skills__chip-dot"
                        style={{ backgroundColor: accentColor }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
