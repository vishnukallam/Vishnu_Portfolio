import { useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';

interface InlineLivePreviewProps {
  url: string;
  title: string;
  onExpand: (triggerEl: HTMLButtonElement) => void;
}

const VIRTUAL_WIDTH = 1200;
const VIRTUAL_HEIGHT = 660;

export function InlineLivePreview({ url, title, onExpand }: InlineLivePreviewProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.42);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / VIRTUAL_WIDTH);
      }
    };

    updateScale();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateScale);
      return () => window.removeEventListener('resize', updateScale);
    }

    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="projects__live-box">
      {!loaded && (
        <div className="projects__live-loading" role="status">
          <span>Loading live preview…</span>
        </div>
      )}

      <iframe
        src={url}
        title={`Live preview of ${title}`}
        className="projects__live-iframe"
        style={{
          width: `${VIRTUAL_WIDTH}px`,
          height: `${VIRTUAL_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
        loading="lazy"
        onLoad={() => setLoaded(true)}
      />

      <button
        type="button"
        className="projects__expand-btn"
        onClick={(e) => onExpand(e.currentTarget)}
        aria-label={`Expand live preview of ${title}`}
        title="Expand live preview"
      >
        <Maximize2 size={14} aria-hidden="true" />
        <span>Expand</span>
      </button>
    </div>
  );
}
