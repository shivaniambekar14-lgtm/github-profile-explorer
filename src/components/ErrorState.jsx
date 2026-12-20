import {
  AlertTriangle,
  Clock,
  RefreshCw,
  Search,
  ServerCrash,
  UserX,
  WifiOff,
} from 'lucide-react';
import { EXAMPLE_USERNAMES } from '../utils/formatters.js';

const ERROR_CONFIG = {
  NOT_FOUND: {
    title: 'Developer Not Found',
    icon: UserX,
    tone: 'error',
    canRetry: false,
  },
  RATE_LIMIT: {
    title: 'API Rate Limit Reached',
    icon: Clock,
    tone: 'warning',
    canRetry: true,
  },
  NETWORK_ERROR: {
    title: 'Connection Error',
    icon: WifiOff,
    tone: 'error',
    canRetry: true,
  },
  SERVER_ERROR: {
    title: 'GitHub Server Issue',
    icon: ServerCrash,
    tone: 'warning',
    canRetry: true,
  },
  BAD_REQUEST: {
    title: 'Invalid Username',
    icon: AlertTriangle,
    tone: 'warning',
    canRetry: false,
  },
  UNKNOWN_ERROR: {
    title: 'Something Went Wrong',
    icon: AlertTriangle,
    tone: 'error',
    canRetry: true,
  },
};

function ErrorState({ error, searchedUsername, onRetry, onSearchAgain, onQuickSearch }) {
  const config = ERROR_CONFIG[error?.code] || ERROR_CONFIG.UNKNOWN_ERROR;
  const Icon = config.icon;

  return (
    <section className="panel state-card" role="alert">
      <div className={`state-icon-box ${config.tone}`} aria-hidden="true">
        <Icon size={26} />
      </div>

      <h2 className="state-title">{config.title}</h2>
      <p className="state-description">
        {error?.message || 'An unexpected error occurred while contacting GitHub.'}
        {error?.code === 'NOT_FOUND' && searchedUsername && (
          <>
            {' '}
            No public profile matched <strong>@{searchedUsername}</strong>.
          </>
        )}
      </p>

      <div className="state-actions">
        {config.canRetry && searchedUsername && (
          <button type="button" className="btn-primary" onClick={onRetry}>
            <RefreshCw size={15} aria-hidden="true" />
            Try Again
          </button>
        )}
        <button type="button" className="btn-secondary" onClick={onSearchAgain}>
          <Search size={15} aria-hidden="true" />
          Search Another Username
        </button>
      </div>

      {error?.code === 'NOT_FOUND' && (
        <div className="chip-row" style={{ marginTop: '12px' }}>
          <span className="chip-row-label">Try an example:</span>
          {EXAMPLE_USERNAMES.slice(0, 3).map((name) => (
            <button
              key={name}
              type="button"
              className="chip-btn"
              onClick={() => onQuickSearch(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default ErrorState;

