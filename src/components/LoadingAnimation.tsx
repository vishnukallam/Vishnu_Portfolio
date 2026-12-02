import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MorphingShape } from './MorphingShape';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { MaterialShapeName } from '../utils/materialShapes';
import './LoadingAnimation.css';

interface LoadingAnimationProps {
  onComplete: () => void;
}

const CENTER_SEQUENCE: MaterialShapeName[] = [
  'circle',
  'square',
  'slanted',
  'diamond',
  'softBurst',
  'cookie9',
  'flower',
  'clover4',
];

const ORBIT_SAT_1: MaterialShapeName[] = ['pill', 'oval', 'arch', 'semicircle'];
const ORBIT_SAT_2: MaterialShapeName[] = ['sunny', 'burst', 'cookie12', 'boom'];
const ORBIT_SAT_3: MaterialShapeName[] = ['triangle', 'gem', 'pentagon', 'pixelTriangle'];
const ORBIT_SAT_4: MaterialShapeName[] = ['puffy', 'clover8', 'pixelCircle', 'heart'];

const TOTAL_DURATION_MS = 2350;
const REDUCED_DURATION_MS = 750;

export function LoadingAnimation({ onComplete }: LoadingAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progressPct, setProgressPct] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);

  const duration = prefersReducedMotion ? REDUCED_DURATION_MS : TOTAL_DURATION_MS;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth ease-out cubic progress feel
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgressPct(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setVisible(false);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const phaseTimer = prefersReducedMotion
      ? undefined
      : window.setInterval(() => {
          setPhaseIdx((p) => (p + 1) % CENTER_SEQUENCE.length);
        }, 310);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (phaseTimer !== undefined) window.clearInterval(phaseTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [duration, prefersReducedMotion]);

  const handleDismiss = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="m3-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading Vishnu's portfolio"
          initial={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.3 } }
              : {
                  opacity: 0,
                  scale: 1.06,
                  filter: 'blur(6px)',
                  transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
                }
          }
        >
          {/* Ambient radial glow using active theme accents */}
          <div className="m3-loader__aura m3-loader__aura--one" aria-hidden="true" />
          <div className="m3-loader__aura m3-loader__aura--two" aria-hidden="true" />

          <div className="m3-loader__stage">
            {/* Subtle outer orbital ring */}
            <motion.div
              className="m3-loader__ring"
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: 360 }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 14, repeat: Infinity, ease: 'linear' }
              }
            />

            {/* Orbiting Expressive Material Shapes */}
            <motion.div
              className="m3-loader__orbit"
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [0, 180, 360] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <motion.div
                className="m3-loader__sat m3-loader__sat--top"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [0.85, 1.15, 0.92, 1.05], rotate: [0, -90, -180] }
                }
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MorphingShape
                  shape="pill"
                  activeShape={ORBIT_SAT_1[phaseIdx % ORBIT_SAT_1.length]}
                  size={34}
                  fill="var(--accent-2)"
                  stiffness={200}
                  damping={18}
                />
              </motion.div>

              <motion.div
                className="m3-loader__sat m3-loader__sat--right"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1, 1.22, 0.88, 1], rotate: [0, 60, 120] }
                }
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MorphingShape
                  shape="sunny"
                  activeShape={ORBIT_SAT_2[phaseIdx % ORBIT_SAT_2.length]}
                  size={38}
                  fill="var(--accent)"
                  stiffness={220}
                  damping={17}
                />
              </motion.div>

              <motion.div
                className="m3-loader__sat m3-loader__sat--bottom"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [0.9, 1.12, 0.82, 1.08], rotate: [0, -120, -240] }
                }
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MorphingShape
                  shape="triangle"
                  activeShape={ORBIT_SAT_3[phaseIdx % ORBIT_SAT_3.length]}
                  size={32}
                  fill="var(--accent-2)"
                  stiffness={210}
                  damping={18}
                />
              </motion.div>

              <motion.div
                className="m3-loader__sat m3-loader__sat--left"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: [1.05, 0.85, 1.18, 0.95], rotate: [0, 90, 180] }
                }
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MorphingShape
                  shape="puffy"
                  activeShape={ORBIT_SAT_4[phaseIdx % ORBIT_SAT_4.length]}
                  size={34}
                  fill="var(--accent)"
                  stiffness={190}
                  damping={16}
                />
              </motion.div>
            </motion.div>

            {/* Outer Expressive Container Halo (Material 3 LoadingIndicator Contained Style) */}
            <motion.div
              className="m3-loader__halo"
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: [0.96, 1.06, 0.98, 1.04],
                      rotate: [0, -25, -55, -90],
                    }
              }
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <MorphingShape
                shape="cookie12"
                activeShape={
                  prefersReducedMotion
                    ? 'cookie12'
                    : CENTER_SEQUENCE[(phaseIdx + 3) % CENTER_SEQUENCE.length]
                }
                size={162}
                fill="var(--accent-container)"
                stroke="var(--outline-strong)"
                strokeWidth={0.9}
                stiffness={175}
                damping={19}
              />
            </motion.div>

            {/* Primary Central Morphing M3 Shape */}
            <motion.div
              className="m3-loader__core"
              initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.92, opacity: 1 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { scale: [0.95, 1.05, 0.98, 1.03], opacity: 1 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0.25 }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <MorphingShape
                shape="circle"
                activeShape={prefersReducedMotion ? 'clover4' : CENTER_SEQUENCE[phaseIdx]}
                rotateStepDeg={prefersReducedMotion ? 0 : 32}
                size={116}
                gradient={{
                  from: 'var(--accent)',
                  to: 'var(--accent-2)',
                  angle: 135,
                }}
                stiffness={240}
                damping={17}
              />
              <span className="m3-loader__monogram" aria-hidden="true">
                V
              </span>
            </motion.div>
          </div>

          {/* Subtle Branding & Progress Bar */}
          <motion.div
            className="m3-loader__footer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <div className="m3-loader__brand">
              <span className="m3-loader__name">Vishnu</span>
              <span className="m3-loader__role">Data Analytics &bull; Python &bull; AI/ML</span>
            </div>

            <div className="m3-loader__track" aria-hidden="true">
              <div
                className="m3-loader__bar"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="m3-loader__meta">
              <span className="m3-loader__pct">{progressPct}%</span>
              <button
                type="button"
                className="m3-loader__skip"
                onClick={handleDismiss}
              >
                Enter portfolio
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
