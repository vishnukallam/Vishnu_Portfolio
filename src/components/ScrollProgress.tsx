import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion();

  // Subtle desktop-only cursor spotlight (pointer: fine)
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -500,
    y: -500,
    visible: false,
  });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let rafId = 0;
    const onMove = (e: MouseEvent) => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        setCursorPos({ x: e.clientX, y: e.clientY, visible: true });
      });
    };
    const onLeave = () => setCursorPos((prev) => ({ ...prev, visible: false }));

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || !cursorPos.visible) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        width: 340,
        height: 340,
        borderRadius: '9999px',
        pointerEvents: 'none',
        zIndex: 0,
        transform: `translate3d(${cursorPos.x - 170}px, ${cursorPos.y - 170}px, 0)`,
        background:
          'radial-gradient(circle, var(--accent-container) 0%, transparent 68%)',
        opacity: 0.65,
        transition: 'opacity 300ms ease',
      }}
    />
  );
}
