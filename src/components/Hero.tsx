import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, Sparkles } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { MorphingShape } from './MorphingShape';
import { PROFILE } from '../data/profile';
import type { MaterialShapeName } from '../utils/materialShapes';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Hero.css';

interface HeroProps {
  onResumeClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const PORTRAIT_SHAPES: MaterialShapeName[] = ['cookie9', 'square', 'softBurst', 'cookie12'];

export function Hero({ onResumeClick }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [portraitShapeIdx, setPortraitShapeIdx] = useState(0);

  const cyclePortraitShape = () => {
    setPortraitShapeIdx((idx) => (idx + 1) % PORTRAIT_SHAPES.length);
  };

  const activePortraitShape = PORTRAIT_SHAPES[portraitShapeIdx];

  return (
    <section id="home" className="hero section" aria-labelledby="hero-heading">
      {/* Subtle Material 3 background shape compositions */}
      <div className="hero__bg-shapes" aria-hidden="true">
        <motion.div
          className="hero__float hero__float--one"
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -14, 0], rotate: [0, 12, 0] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MorphingShape
            shape="clover8"
            size={210}
            fill="var(--accent-container)"
          />
        </motion.div>

        <motion.div
          className="hero__float hero__float--two"
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 16, 0], rotate: [0, -16, 0] }
          }
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MorphingShape
            shape="slanted"
            size={150}
            fill="var(--accent-2-container)"
          />
        </motion.div>
      </div>

      <div className="container hero__grid">
        {/* Left: Editorial Intro */}
        <motion.div
          className="hero__content"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__badge">
            <MorphingShape
              shape="sunny"
              hoverShape="burst"
              size={18}
              fill="var(--accent)"
            />
            <span>CSE Graduate &bull; Class of {PROFILE.graduationYear}</span>
          </div>

          <h1 id="hero-heading" className="hero__name">
            {PROFILE.fullName}
          </h1>

          <p className="hero__designation">
            <Sparkles size={18} className="hero__designation-icon" aria-hidden="true" />
            <span>{PROFILE.designation}</span>
          </p>

          <p className="hero__intro">{PROFILE.intro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              onClick={onResumeClick}
              className="btn btn-tonal"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__socials" aria-label="Social and Contact Links">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-pill"
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon size={18} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-pill"
              aria-label="GitHub Profile"
            >
              <GitHubIcon size={18} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.emailHref}
              className="hero__social-pill"
              aria-label={`Send Email to ${PROFILE.email}`}
            >
              <Mail size={18} aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Expressive Material Shape Portrait Stage */}
        <motion.div
          className="hero__visual"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__portrait-stage">
            {/* Accent-2 offset shadow silhouette */}
            <motion.div
              className="hero__portrait-backdrop"
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { rotate: [0, 8, -4, 0], scale: [1, 1.03, 0.99, 1] }
              }
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            >
              <MorphingShape
                shape="softBurst"
                activeShape={activePortraitShape === 'softBurst' ? 'flower' : 'softBurst'}
                size="100%"
                fill="var(--accent-2-container)"
                stroke="var(--accent-2)"
                strokeWidth={0.9}
              />
            </motion.div>

            {/* Interactive Portrait Container */}
            <button
              type="button"
              className="hero__portrait-frame"
              onClick={cyclePortraitShape}
              aria-label="Profile portrait frame — click to morph Material shape"
              title="Click to morph frame shape"
            >
              <svg
                viewBox="0 0 100 100"
                className="hero__portrait-svg"
                role="img"
                aria-label={
                  PROFILE.profileImage
                    ? `Portrait of ${PROFILE.fullName}`
                    : `Portrait placeholder for ${PROFILE.fullName}`
                }
              >
                <defs>
                  <linearGradient id="hero-portrait-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent)" />
                    <stop offset="100%" stopColor="var(--accent-2)" />
                  </linearGradient>
                </defs>

                {/* Base expressive shape + synced clipPath */}
                <MorphingShapeAsClip
                  shape={activePortraitShape}
                  profileImage={PROFILE.profileImage}
                  initials={PROFILE.initials}
                />
              </svg>
            </button>

            {/* Satellite expressive shapes */}
            <motion.div
              className="hero__badge-chip hero__badge-chip--top"
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <MorphingShape shape="pixelCircle" hoverShape="circle" size={20} fill="var(--accent)" />
              <span>Python &amp; SQL</span>
            </motion.div>

            <motion.div
              className="hero__badge-chip hero__badge-chip--bottom"
              animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <MorphingShape shape="gem" hoverShape="diamond" size={20} fill="var(--accent-2)" />
              <span>Power BI &amp; AI/ML</span>
            </motion.div>

            <span className="hero__morph-hint" aria-hidden="true">
              Tap shape to morph
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface MorphingShapeAsClipProps {
  shape: MaterialShapeName;
  profileImage?: string;
  initials: string;
}

function MorphingShapeAsClip({
  shape,
  profileImage,
  initials,
}: MorphingShapeAsClipProps) {
  return (
    <g>
      <MorphingShape
        shape={shape}
        activeShape={shape}
        size={100}
        fill="var(--surface-container)"
        clipPathId="hero-portrait-clip"
      />
      {profileImage ? (
        <image
          href={profileImage}
          x="5"
          y="5"
          width="90"
          height="90"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#hero-portrait-clip)"
        />
      ) : (
        <g clipPath="url(#hero-portrait-clip)">
          <rect x="0" y="0" width="100" height="100" fill="var(--surface-container)" />
          <circle cx="24" cy="24" r="22" fill="var(--accent-container)" />
          <circle cx="80" cy="78" r="24" fill="var(--accent-2-container)" />
          {/* Editorial silhouette & monogram placeholder */}
          <circle cx="50" cy="37" r="13" fill="url(#hero-portrait-grad)" opacity="0.92" />
          <path
            d="M27,82 C27,64 37,55 50,55 C63,55 73,64 73,82 Z"
            fill="url(#hero-portrait-grad)"
            opacity="0.78"
          />
          <text
            x="50"
            y="41.5"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="var(--on-accent)"
            fontFamily="var(--font-display)"
            letterSpacing="0.06em"
          >
            {initials}
          </text>
        </g>
      )}
      {/* Crisp Material 3 gradient frame rendered cleanly above the clipped photo */}
      <MorphingShape
        shape={shape}
        activeShape={shape}
        size={100}
        fill="none"
        stroke="url(#hero-portrait-grad)"
        strokeWidth={2.2}
      />
    </g>
  );
}
