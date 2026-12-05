import { useEffect, useId, useRef, useState } from 'react';
import { animate, useMotionValue } from 'framer-motion';
import {
  getNormalizedShape,
  getShapePath,
  interpolateNormalizedPaths,
  type MaterialShapeName,
} from '../utils/materialShapes';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MorphingShapeProps {
  /** Primary shape when idle */
  shape: MaterialShapeName;
  /** Optional target shape on hover/active */
  hoverShape?: MaterialShapeName;
  /** Optional sequence of shapes to continuously morph through */
  sequence?: MaterialShapeName[];
  /** Interval between shape steps in sequence mode (ms) */
  intervalMs?: number;
  /** Degrees to rotate per morph step in sequence mode */
  rotateStepDeg?: number;
  /** Fill color (defaults to currentColor) */
  fill?: string;
  /** Optional stroke color */
  stroke?: string;
  strokeWidth?: number;
  /** Optional gradient definition inside SVG */
  gradient?: {
    from: string;
    to: string;
    angle?: number;
  };
  className?: string;
  style?: React.CSSProperties;
  size?: number | string;
  /** Accessible label; omit or leave decorative if aria-hidden */
  ariaLabel?: string;
  decorative?: boolean;
  /** External controlled shape override */
  activeShape?: MaterialShapeName;
  /** Spring stiffness for morphing */
  stiffness?: number;
  damping?: number;
  /** Optional clipPath id to keep an SVG <clipPath> synced with morphing */
  clipPathId?: string;
}

export function MorphingShape({
  shape,
  hoverShape,
  sequence,
  intervalMs = 900,
  rotateStepDeg = 0,
  fill = 'currentColor',
  stroke,
  strokeWidth = 0,
  gradient,
  className,
  style,
  size = 100,
  ariaLabel,
  decorative = true,
  activeShape,
  stiffness = 220,
  damping = 20,
  clipPathId,
}: MorphingShapeProps) {
  const prefersReducedMotion = useReducedMotion();
  const gradId = useId();
  const pathRef = useRef<SVGPathElement | null>(null);
  const clipPathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [seqIndex, setSeqIndex] = useState(0);

  const currentTarget: MaterialShapeName =
    activeShape ??
    (sequence && sequence.length > 0
      ? sequence[seqIndex % sequence.length]
      : hovered && hoverShape
        ? hoverShape
        : shape);

  const prevShapeRef = useRef<MaterialShapeName>(currentTarget);
  const progress = useMotionValue(1);
  const rotationRef = useRef(0);

  // Advance sequence timer
  useEffect(() => {
    if (!sequence || sequence.length <= 1 || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSeqIndex((prev) => (prev + 1) % sequence.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [sequence, intervalMs, prefersReducedMotion]);

  // Perform real Bezier path interpolation whenever target shape changes
  useEffect(() => {
    const fromName = prevShapeRef.current;
    const toName = currentTarget;

    if (fromName === toName) {
      const staticD = getShapePath(toName);
      if (pathRef.current) pathRef.current.setAttribute('d', staticD);
      if (clipPathRef.current) clipPathRef.current.setAttribute('d', staticD);
      return;
    }

    if (prefersReducedMotion) {
      prevShapeRef.current = toName;
      const staticD = getShapePath(toName);
      if (pathRef.current) pathRef.current.setAttribute('d', staticD);
      if (clipPathRef.current) clipPathRef.current.setAttribute('d', staticD);
      return;
    }

    const fromPath = getNormalizedShape(fromName);
    const toPath = getNormalizedShape(toName);

    progress.set(0);

    const targetRotation = rotationRef.current + rotateStepDeg;
    const startRotation = rotationRef.current;

    const controls = animate(progress, 1, {
      type: 'spring',
      stiffness,
      damping,
      mass: 0.9,
      onUpdate: (latest) => {
        const nextD = interpolateNormalizedPaths(fromPath, toPath, latest);
        if (pathRef.current) {
          pathRef.current.setAttribute('d', nextD);
        }
        if (clipPathRef.current) {
          clipPathRef.current.setAttribute('d', nextD);
        }
        if (rotateStepDeg !== 0 && svgRef.current) {
          const deg = startRotation + (targetRotation - startRotation) * latest;
          svgRef.current.style.transform = `rotate(${deg.toFixed(2)}deg)`;
        }
      },
      onComplete: () => {
        prevShapeRef.current = toName;
        rotationRef.current = targetRotation;
      },
    });

    return () => {
      controls.stop();
      prevShapeRef.current = toName;
      rotationRef.current = targetRotation;
    };
  }, [currentTarget, prefersReducedMotion, progress, rotateStepDeg, stiffness, damping]);

  const resolvedFill = gradient ? `url(#${gradId})` : fill;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={style}
      aria-hidden={decorative ? true : undefined}
      aria-label={!decorative ? ariaLabel : undefined}
      role={!decorative ? 'img' : undefined}
      onMouseEnter={hoverShape ? () => setHovered(true) : undefined}
      onMouseLeave={hoverShape ? () => setHovered(false) : undefined}
    >
      {(gradient || clipPathId) && (
        <defs>
          {gradient && (
            <linearGradient
              id={gradId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
              gradientTransform={
                gradient.angle !== undefined ? `rotate(${gradient.angle} 0.5 0.5)` : undefined
              }
            >
              <stop offset="0%" stopColor={gradient.from} />
              <stop offset="100%" stopColor={gradient.to} />
            </linearGradient>
          )}
          {clipPathId && (
            <clipPath id={clipPathId}>
              <path ref={clipPathRef} d={getShapePath(currentTarget)} />
            </clipPath>
          )}
        </defs>
      )}
      <path
        ref={pathRef}
        d={getShapePath(currentTarget)}
        fill={resolvedFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}
