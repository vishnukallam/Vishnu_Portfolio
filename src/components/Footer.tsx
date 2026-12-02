import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { MorphingShape } from './MorphingShape';
import { NAV_ITEMS } from '../data/navigation';
import { PROFILE } from '../data/profile';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo" aria-hidden="true">
              <MorphingShape
                shape="clover4"
                hoverShape="sunny"
                size={36}
                gradient={{
                  from: 'var(--accent)',
                  to: 'var(--accent-2)',
                  angle: 135,
                }}
              />
              <span className="footer__logo-letter">V</span>
            </div>
            <div>
              <p className="footer__name">{PROFILE.fullName}</p>
              <p className="footer__tagline">
                Aspiring Data Analyst &bull; Python Developer &bull; CSE {PROFILE.graduationYear}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn btn-tonal footer__top-btn"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>

        <nav className="footer__nav" aria-label="Footer Quick Links">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="footer__nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {CURRENT_YEAR} {PROFILE.fullName}. Crafted with Material Design 3 expressive shapes.
          </p>

          <div className="footer__socials" aria-label="Footer Social Links">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={18} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-btn"
              aria-label="GitHub"
            >
              <GitHubIcon size={18} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.emailHref}
              className="footer__social-btn"
              aria-label="Email"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
