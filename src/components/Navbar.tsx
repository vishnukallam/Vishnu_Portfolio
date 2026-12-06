import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Eye, Menu, X } from 'lucide-react';
import { MorphingShape } from './MorphingShape';
import { ThemeToggle } from './ThemeToggle';
import type { ThemeMode } from '../hooks/useTheme';
import { PROFILE } from '../data/profile';
import { NAV_ITEMS } from '../data/navigation';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Navbar.css';

interface NavbarProps {
  activeSection: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onResumeClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onResumePreviewClick: () => void;
  resumeButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onResumeClick,
  onResumePreviewClick,
  resumeButtonRef,
}: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          aria-label="Kallam Vishnuvardhan Reddy — Back to Home"
        >
          <span className="navbar__logo" aria-hidden="true">
            <MorphingShape
              shape="cookie4"
              hoverShape="clover4"
              size={34}
              gradient={{
                from: 'var(--accent)',
                to: 'var(--accent-2)',
                angle: 135,
              }}
            />
            <span className="navbar__logo-text">V</span>
          </span>
          <span className="navbar__brand-name">Vishnu</span>
        </a>

        <nav className="navbar__links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="navbar__active-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 360, damping: 30 }
                    }
                  />
                )}
                <span className="navbar__link-label">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <button
            ref={resumeButtonRef}
            type="button"
            onClick={onResumePreviewClick}
            className="btn btn-primary navbar__resume-btn"
            aria-label="Preview Resume"
          >
            <Eye size={16} aria-hidden="true" />
            <span>Resume</span>
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            className="navbar__menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.05 : 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="container navbar__mobile-nav" aria-label="Mobile Navigation">
              <div className="navbar__mobile-grid">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={handleLinkClick}
                      className={`navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                onClick={(e) => {
                  onResumeClick(e);
                  setMobileOpen(false);
                }}
                className="btn btn-primary navbar__mobile-resume"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
