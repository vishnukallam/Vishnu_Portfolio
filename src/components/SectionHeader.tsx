import { motion } from 'framer-motion';
import { MorphingShape } from './MorphingShape';
import type { MaterialShapeName } from '../utils/materialShapes';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  shape: MaterialShapeName;
  hoverShape?: MaterialShapeName;
  accentRole?: 'primary' | 'secondary';
  titleId: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  shape,
  hoverShape = 'sunny',
  accentRole = 'primary',
  titleId,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="section-header"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="section-eyebrow">
        <MorphingShape
          shape={shape}
          hoverShape={hoverShape}
          size={18}
          fill={accentRole === 'primary' ? 'var(--accent)' : 'var(--accent-2)'}
        />
        <span>{eyebrow}</span>
      </span>
      <h2 id={titleId} className="section-title">
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.div>
  );
}
