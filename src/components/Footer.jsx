import { ArrowUp, ExternalLink } from 'lucide-react';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          GitHub Profile Explorer &middot; Powered by the official{' '}
          <a
            href="https://docs.github.com/en/rest"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            style={{ display: 'inline-flex' }}
          >
            GitHub REST API
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </p>

        <div className="footer-links">
          <button
            type="button"
            className="footer-link"
            onClick={scrollToTop}
            style={{ background: 'none', border: 'none', padding: 0 }}
          >
            <ArrowUp size={14} aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

