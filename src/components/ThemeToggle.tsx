import { motion } from 'framer-motion';
import { MorphingShape } from './MorphingShape';
import type { ThemeMode } from '../hooks/useTheme';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to Light Theme (Sage Green & Terracotta)' : 'Switch to Dark Theme (Midnight Indigo & Coral)'}
      title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 44,
        height: 44,
        borderRadius: '9999px',
        border: '1px solid var(--outline)',
        background: 'var(--surface-container)',
        color: 'var(--text)',
        cursor: 'pointer',
        flexShrink: 0,
        transition: 'background-color 220ms ease, border-color 220ms ease, transform 220ms ease',
      }}
    >
      {/* Morphing M3 shape backdrop: sunny in light mode, crescent-like arch/cookie4 in dark */}
      <motion.span
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { rotate: isDark ? -20 : 45 }
        }
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        style={{
          position: 'relative',
          display: 'grid',
          placeItems: 'center',
          width: 26,
          height: 26,
        }}
      >
        <MorphingShape
          shape={isDark ? 'cookie4' : 'sunny'}
          activeShape={isDark ? 'cookie4' : 'sunny'}
          size={26}
          fill={isDark ? 'var(--accent-2)' : 'var(--accent-2)'}
          stiffness={240}
          damping={18}
        />
        {/* Inner cutout / core transforms between moon crescent & sun disc */}
        <motion.span
          animate={{
            scale: isDark ? 1 : 0.45,
            x: isDark ? 3.5 : 0,
            y: isDark ? -3.5 : 0,
            opacity: isDark ? 1 : 0.9,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0.05 }
              : { type: 'spring', stiffness: 280, damping: 20 }
          }
          style={{
            position: 'absolute',
            width: 11,
            height: 11,
            borderRadius: '9999px',
            background: isDark ? 'var(--surface-container)' : 'var(--bg)',
          }}
        />
      </motion.span>
    </button>
  );
}
