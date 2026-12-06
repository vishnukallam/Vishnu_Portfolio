import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { LoadingAnimation } from './components/LoadingAnimation';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { ResumePreviewModal } from './components/ResumePreviewModal';
import { NAV_ITEMS } from './data/navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Internships } from './components/Internships';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PROFILE } from './data/profile';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [loadingDone, setLoadingDone] = useState(false);
  const [resumeToast, setResumeToast] = useState<string | null>(null);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const navResumeBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setLoadingDone(true);
  }, []);

  const handleResumeClick = useCallback(
    async (e: React.MouseEvent<HTMLAnchorElement>) => {
      // Fetch as a PDF Blob so cross-origin URLs (e.g. raw.githubusercontent.com)
      // still download cleanly with the desired filename.
      e.preventDefault();
      try {
        const res = await fetch(PROFILE.resumePath);
        const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
        const isPdfOrBinary =
          contentType.includes('pdf') || contentType.includes('octet-stream');
        if (res.ok && isPdfOrBinary) {
          const buffer = await res.arrayBuffer();
          const blob = new Blob([buffer], { type: 'application/pdf' });
          const blobUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = PROFILE.resumeFileName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
          return;
        }
      } catch {
        // Fall through to opening the GitHub resume URL or showing notice
      }

      if (PROFILE.resumeSourceUrl) {
        window.open(PROFILE.resumeSourceUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      setResumeToast(
        `Resume PDF placeholder: place your file at public${PROFILE.resumePath} to enable direct download.`,
      );
    },
    [],
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {!loadingDone && <LoadingAnimation onComplete={handleLoaderComplete} />}

      <div className="ambient-grid" aria-hidden="true" />
      <ScrollProgress />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onResumeClick={handleResumeClick}
        onResumePreviewClick={() => setResumePreviewOpen(true)}
        resumeButtonRef={navResumeBtnRef}
      />

      <ResumePreviewModal
        open={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
        triggerRef={navResumeBtnRef}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero onResumeClick={handleResumeClick} />
        <About />
        <Skills />
        <Experience />
        <Internships />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      {/* Accessible Toast for Resume Placeholder */}
      <AnimatePresence>
        {resumeToast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            style={{
              position: 'fixed',
              bottom: '1rem',
              right: '1rem',
              width: 'min(420px, calc(100vw - 2rem))',
              zIndex: 90,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem',
              padding: '0.95rem 1.05rem',
              borderRadius: '16px',
              background: 'var(--surface)',
              border: '1px solid var(--accent)',
              boxShadow: 'var(--shadow-lg)',
              color: 'var(--text)',
              fontSize: '0.875rem',
              lineHeight: 1.5,
              boxSizing: 'border-box',
            }}
          >
            <Info size={18} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere', wordBreak: 'break-word' }}>
              {resumeToast}
            </span>
            <button
              type="button"
              onClick={() => setResumeToast(null)}
              aria-label="Dismiss notification"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: 4,
                display: 'inline-flex',
                flexShrink: 0,
                minWidth: 32,
                minHeight: 32,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
