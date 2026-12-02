import { MorphingShape } from './MorphingShape';
import type { ProjectItem } from '../data/projects';

interface ProjectIllustrationProps {
  type: ProjectItem['illustrationType'];
  hovered: boolean;
}

export function ProjectIllustration({ type, hovered }: ProjectIllustrationProps) {
  switch (type) {
    case 'data-quality':
      return (
        <svg
          viewBox="0 0 400 220"
          className="project-illus"
          role="img"
          aria-label="Illustration of multilayer data cleaning, validation, and quality scoring pipeline"
        >
          <defs>
            <linearGradient id="dq-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--accent-2)" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" rx="18" fill="var(--surface-container)" />
          {/* Background expressive Material shapes */}
          <g transform="translate(278, 18) scale(1.25)" opacity="0.22">
            <MorphingShape
              shape="cookie9"
              activeShape={hovered ? 'softBurst' : 'cookie9'}
              size={100}
              fill="var(--accent-2)"
            />
          </g>
          <g transform="translate(-14, 118) scale(1.05)" opacity="0.2">
            <MorphingShape
              shape="clover4"
              activeShape={hovered ? 'flower' : 'clover4'}
              size={100}
              fill="var(--accent)"
            />
          </g>

          {/* 3-Layer Validation Stack */}
          <g transform="translate(36, 36)">
            {/* Layer 1: Ingestion & Cleaning */}
            <rect x="0" y="0" width="210" height="38" rx="12" fill="var(--surface)" stroke="var(--outline-strong)" strokeWidth="1.2" />
            <circle cx="22" cy="19" r="7" fill="var(--accent-2)" />
            <rect x="38" y="13" width="84" height="5" rx="2.5" fill="var(--text)" opacity="0.85" />
            <rect x="38" y="22" width="126" height="4" rx="2" fill="var(--text-muted)" opacity="0.55" />

            {/* Connector */}
            <path d="M105,38 L105,54" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 3" />

            {/* Layer 2: Schema & Rule Validation */}
            <rect x="18" y="54" width="210" height="38" rx="12" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.4" />
            <rect x="32" y="66" width="14" height="14" rx="4" fill="var(--accent)" />
            <rect x="54" y="67" width="96" height="5" rx="2.5" fill="var(--text)" opacity="0.9" />
            <rect x="54" y="76" width="136" height="4" rx="2" fill="var(--text-muted)" opacity="0.55" />

            {/* Connector */}
            <path d="M123,92 L123,108" stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="3 3" />

            {/* Layer 3: Quality Score Output */}
            <rect x="36" y="108" width="210" height="38" rx="12" fill="var(--surface)" stroke="var(--outline-strong)" strokeWidth="1.2" />
            <polygon points="55,119 63,127 55,135 47,127" fill="url(#dq-grad)" />
            <rect x="72" y="121" width="110" height="5" rx="2.5" fill="var(--text)" opacity="0.85" />
            <rect x="72" y="130" width="82" height="4" rx="2" fill="var(--text-muted)" opacity="0.55" />
          </g>

          {/* Right Quality Badge Gauge */}
          <g transform="translate(292, 62)">
            <circle cx="42" cy="48" r="38" fill="var(--surface)" stroke="var(--outline)" strokeWidth="1.5" />
            <circle
              cx="42"
              cy="48"
              r="29"
              fill="none"
              stroke="var(--surface-container-high)"
              strokeWidth="6"
            />
            <circle
              cx="42"
              cy="48"
              r="29"
              fill="none"
              stroke="url(#dq-grad)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="150 182"
              transform="rotate(-90 42 48)"
            />
            <path
              d="M33,48 L39,54 L52,41"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'konnect':
      return (
        <svg
          viewBox="0 0 400 220"
          className="project-illus"
          role="img"
          aria-label="Illustration of KONNECT proximity-based social discovery and interest graph"
        >
          <defs>
            <linearGradient id="kon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-2)" />
              <stop offset="100%" stopColor="var(--accent)" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" rx="18" fill="var(--surface-container)" />

          {/* Subtle map grid lines */}
          <g stroke="var(--outline)" strokeWidth="1" opacity="0.55">
            <line x1="0" y1="55" x2="400" y2="55" />
            <line x1="0" y1="110" x2="400" y2="110" />
            <line x1="0" y1="165" x2="400" y2="165" />
            <line x1="100" y1="0" x2="100" y2="220" />
            <line x1="200" y1="0" x2="200" y2="220" />
            <line x1="300" y1="0" x2="300" y2="220" />
          </g>

          {/* Radar discovery rings */}
          <circle cx="200" cy="110" r="88" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.45" />
          <circle cx="200" cy="110" r="56" fill="none" stroke="var(--accent)" strokeWidth="1.2" opacity="0.5" />

          {/* Network connection edges */}
          <g stroke="url(#kon-grad)" strokeWidth="2" opacity="0.72">
            <line x1="200" y1="110" x2="106" y2="62" />
            <line x1="200" y1="110" x2="296" y2="66" />
            <line x1="200" y1="110" x2="118" y2="164" />
            <line x1="200" y1="110" x2="288" y2="158" />
          </g>

          {/* Central User Node (Morphing Clover) */}
          <g transform="translate(166, 76)">
            <MorphingShape
              shape="clover4"
              activeShape={hovered ? 'flower' : 'clover4'}
              size={68}
              gradient={{ from: 'var(--accent)', to: 'var(--accent-2)', angle: 135 }}
            />
            <circle cx="34" cy="30" r="7" fill="var(--on-accent)" />
            <path d="M23,45 C23,39 45,39 45,45" fill="var(--on-accent)" />
          </g>

          {/* Nearby Interest Peer Nodes */}
          <g transform="translate(86, 42)">
            <MorphingShape shape="cookie4" activeShape={hovered ? 'circle' : 'cookie4'} size={40} fill="var(--surface)" stroke="var(--accent-2)" strokeWidth={2} />
            <circle cx="20" cy="20" r="6" fill="var(--accent-2)" />
          </g>

          <g transform="translate(276, 46)">
            <MorphingShape shape="gem" activeShape={hovered ? 'diamond' : 'gem'} size={40} fill="var(--surface)" stroke="var(--accent)" strokeWidth={2} />
            <circle cx="20" cy="20" r="6" fill="var(--accent)" />
          </g>

          <g transform="translate(98, 144)">
            <MorphingShape shape="puffy" activeShape={hovered ? 'cookie7' : 'puffy'} size={40} fill="var(--surface)" stroke="var(--accent)" strokeWidth={2} />
            <circle cx="20" cy="20" r="6" fill="var(--accent)" />
          </g>

          <g transform="translate(268, 138)">
            <MorphingShape shape="arch" activeShape={hovered ? 'pill' : 'arch'} size={40} fill="var(--surface)" stroke="var(--accent-2)" strokeWidth={2} />
            <circle cx="20" cy="20" r="6" fill="var(--accent-2)" />
          </g>
        </svg>
      );

    case 'blinkit-bi':
      return (
        <svg
          viewBox="0 0 400 220"
          className="project-illus"
          role="img"
          aria-label="Illustration of BlinkIT interactive Power BI sales and revenue analytics dashboard"
        >
          <defs>
            <linearGradient id="bi-grad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="var(--accent-2)" />
              <stop offset="100%" stopColor="var(--accent)" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" rx="18" fill="var(--surface-container)" />

          {/* Dashboard Shell */}
          <rect x="24" y="20" width="352" height="180" rx="14" fill="var(--surface)" stroke="var(--outline-strong)" strokeWidth="1.2" />

          {/* Top KPI header strip */}
          <rect x="40" y="34" width="96" height="38" rx="10" fill="var(--surface-container)" stroke="var(--outline)" />
          <rect x="52" y="44" width="44" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.7" />
          <rect x="52" y="54" width="66" height="7" rx="3.5" fill="var(--accent)" />

          <rect x="148" y="34" width="96" height="38" rx="10" fill="var(--surface-container)" stroke="var(--outline)" />
          <rect x="160" y="44" width="50" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.7" />
          <rect x="160" y="54" width="60" height="7" rx="3.5" fill="var(--accent-2)" />

          <rect x="256" y="34" width="104" height="38" rx="10" fill="var(--surface-container)" stroke="var(--outline)" />
          <rect x="268" y="44" width="56" height="5" rx="2.5" fill="var(--text-muted)" opacity="0.7" />
          <rect x="268" y="54" width="74" height="7" rx="3.5" fill="var(--text)" opacity="0.85" />

          {/* Left Bar Chart Panel */}
          <rect x="40" y="84" width="196" height="100" rx="12" fill="var(--surface-container)" />
          <g transform="translate(56, 102)">
            <rect x="0" y="42" width="18" height="28" rx="5" fill="var(--accent-2)" opacity="0.65" />
            <rect x="28" y="26" width="18" height="44" rx="5" fill="var(--accent-2)" />
            <rect x="56" y="34" width="18" height="36" rx="5" fill="var(--accent)" opacity="0.75" />
            <rect x="84" y="10" width="18" height="60" rx="5" fill="url(#bi-grad)" />
            <rect x="112" y="22" width="18" height="48" rx="5" fill="var(--accent)" />
            <rect x="140" y="4" width="18" height="66" rx="5" fill="url(#bi-grad)" />
            {/* Trend line */}
            <path
              d="M9,38 L37,22 L65,30 L93,8 L121,18 L149,2"
              fill="none"
              stroke="var(--text)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Right Category Breakdown Donut + Material Sunny Shape */}
          <rect x="248" y="84" width="112" height="100" rx="12" fill="var(--surface-container)" />
          <g transform="translate(274, 104)">
            <MorphingShape
              shape="sunny"
              activeShape={hovered ? 'cookie12' : 'sunny'}
              size={60}
              fill="var(--accent-container)"
            />
            <circle cx="30" cy="30" r="20" fill="none" stroke="var(--accent)" strokeWidth="6" strokeDasharray="78 126" />
            <circle cx="30" cy="30" r="20" fill="none" stroke="var(--accent-2)" strokeWidth="6" strokeDasharray="42 126" strokeDashoffset="-82" />
            <circle cx="30" cy="30" r="9" fill="var(--surface)" />
          </g>
        </svg>
      );

    case 'online-compiler':
      return (
        <svg
          viewBox="0 0 400 220"
          className="project-illus"
          role="img"
          aria-label="Illustration of Online Compiler Platform with Java and Python code editor and visualization output"
        >
          <rect width="400" height="220" rx="18" fill="var(--surface-container)" />

          {/* Background pixel / gem Material shapes */}
          <g transform="translate(310, 12)" opacity="0.24">
            <MorphingShape
              shape="pixelCircle"
              activeShape={hovered ? 'gem' : 'pixelCircle'}
              size={76}
              fill="var(--accent)"
            />
          </g>

          {/* IDE Window */}
          <rect x="24" y="22" width="352" height="176" rx="14" fill="var(--surface)" stroke="var(--outline-strong)" strokeWidth="1.2" />

          {/* Window Title Bar */}
          <rect x="24" y="22" width="352" height="28" rx="14" fill="var(--surface-container-high)" />
          <circle cx="44" cy="36" r="4.5" fill="var(--accent)" />
          <circle cx="59" cy="36" r="4.5" fill="var(--accent-2)" />
          <circle cx="74" cy="36" r="4.5" fill="var(--text-subtle)" />
          {/* Language Pills */}
          <rect x="220" y="29" width="54" height="14" rx="7" fill="var(--accent)" />
          <rect x="282" y="29" width="54" height="14" rx="7" fill="var(--accent-2-container)" stroke="var(--accent-2)" />

          {/* Left Code Editor Pane */}
          <g transform="translate(40, 66)">
            <rect x="0" y="0" width="76" height="6" rx="3" fill="var(--accent-2)" />
            <rect x="84" y="0" width="44" height="6" rx="3" fill="var(--text-muted)" opacity="0.6" />
            <rect x="14" y="16" width="104" height="6" rx="3" fill="var(--text)" opacity="0.85" />
            <rect x="14" y="32" width="64" height="6" rx="3" fill="var(--accent)" />
            <rect x="84" y="32" width="52" height="6" rx="3" fill="var(--text-muted)" opacity="0.6" />
            <rect x="28" y="48" width="96" height="6" rx="3" fill="var(--text)" opacity="0.7" />
            <rect x="0" y="64" width="88" height="6" rx="3" fill="var(--accent-2)" opacity="0.8" />
            <rect x="14" y="80" width="112" height="6" rx="3" fill="var(--text-muted)" opacity="0.6" />
            <rect x="0" y="96" width="60" height="6" rx="3" fill="var(--accent)" />
          </g>

          {/* Divider */}
          <line x1="204" y1="58" x2="204" y2="184" stroke="var(--outline)" strokeWidth="1.2" />

          {/* Right Terminal + Python Plot Output */}
          <g transform="translate(220, 64)">
            {/* Mini Terminal Box */}
            <rect x="0" y="0" width="140" height="44" rx="8" fill="var(--surface-container)" stroke="var(--outline)" />
            <path d="M12,15 L18,20 L12,25" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="26" y="17" width="86" height="5" rx="2.5" fill="var(--text)" opacity="0.85" />
            <rect x="12" y="30" width="68" height="4" rx="2" fill="var(--accent-2)" />

            {/* Python Plot Visualization Box */}
            <rect x="0" y="54" width="140" height="64" rx="8" fill="var(--surface-container)" stroke="var(--outline)" />
            <path
              d="M14,104 C36,98 44,72 68,82 C92,92 104,64 126,68"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="68" cy="82" r="4" fill="var(--accent-2)" />
            <circle cx="126" cy="68" r="4" fill="var(--accent)" />
          </g>
        </svg>
      );
  }
}
