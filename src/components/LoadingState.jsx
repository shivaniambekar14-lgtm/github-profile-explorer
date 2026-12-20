import { Loader2 } from 'lucide-react';

function LoadingState({ username }) {
  return (
    <div
      className="results-section"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="loading-banner">
        <Loader2 size={16} className="spinner" aria-hidden="true" />
        <span>
          Fetching live GitHub data{username ? ` for @${username}` : ''}…
        </span>
      </div>

      {/* Profile card skeleton */}
      <div className="panel profile-card" aria-hidden="true">
        <div className="skeleton skeleton-avatar" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="skeleton skeleton-line lg" />
          <div className="skeleton skeleton-line md" />
          <div className="skeleton skeleton-line sm" />
        </div>
        <div className="profile-actions">
          <div className="skeleton skeleton-btn" />
          <div className="skeleton skeleton-btn" />
        </div>
      </div>

      {/* Stats skeleton */}
      <div className="stats-grid" aria-hidden="true">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="stat-card">
            <div className="skeleton skeleton-line sm" />
            <div className="skeleton skeleton-line lg" style={{ width: '90px' }} />
            <div className="skeleton skeleton-line md" />
          </div>
        ))}
      </div>

      {/* Repository cards skeleton */}
      <div className="repo-grid" aria-hidden="true">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="repo-card">
            <div className="skeleton skeleton-line" style={{ width: '48%', height: '18px' }} />
            <div className="skeleton skeleton-line" style={{ width: '90%' }} />
            <div className="skeleton skeleton-line" style={{ width: '70%' }} />
            <div
              style={{
                display: 'flex',
                gap: '14px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(148, 163, 184, 0.09)',
              }}
            >
              <div className="skeleton skeleton-line" style={{ width: '70px' }} />
              <div className="skeleton skeleton-line" style={{ width: '48px' }} />
              <div className="skeleton skeleton-line" style={{ width: '48px' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoadingState;

