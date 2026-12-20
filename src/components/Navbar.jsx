import { useState } from 'react';
import { ExternalLink, Menu, Terminal, X } from 'lucide-react';

function Navbar({ hasResults, rateLimit, onBrandClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const rateRemaining = rateLimit?.remaining;
  const rateLimitTotal = rateLimit?.limit;
  const showRateLimit = typeof rateRemaining === 'number' && typeof rateLimitTotal === 'number';
  const dotClass =
    rateRemaining === 0 ? 'empty' : rateRemaining <= 10 ? 'low' : '';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#top"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            onBrandClick();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            <Terminal size={18} strokeWidth={2.2} />
          </span>
          <span>
            GitHub <span className="brand-sub">Profile Explorer</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#top" className="nav-link">
            Explore
          </a>
          {hasResults && (
            <a href="#repositories" className="nav-link">
              Repositories
            </a>
          )}
          <a href="#about" className="nav-link">
            About
          </a>
        </nav>

        <div className="nav-actions">
          {showRateLimit && (
            <div
              className="rate-pill"
              title="Remaining unauthenticated GitHub REST API requests this hour"
            >
              <span className={`rate-pill-dot ${dotClass}`} aria-hidden="true" />
              <span>
                API {rateRemaining}/{rateLimitTotal}
              </span>
            </div>
          )}
          <a
            href="https://docs.github.com/en/rest/users/users"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github-btn"
          >
            API Docs
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav
        className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        <a href="#top" className="nav-link" onClick={handleNavClick}>
          Explore
        </a>
        {hasResults && (
          <a href="#repositories" className="nav-link" onClick={handleNavClick}>
            Repositories
          </a>
        )}
        <a href="#about" className="nav-link" onClick={handleNavClick}>
          About
        </a>
        <a
          href="https://docs.github.com/en/rest/users/users"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link"
          onClick={handleNavClick}
        >
          GitHub REST API Docs
        </a>
        {showRateLimit && (
          <div className="rate-pill" style={{ alignSelf: 'flex-start', marginLeft: '12px' }}>
            <span className={`rate-pill-dot ${dotClass}`} aria-hidden="true" />
            <span>
              API {rateRemaining}/{rateLimitTotal} left
            </span>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;

