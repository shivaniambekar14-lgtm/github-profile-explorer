import { Code2, FilterX, FolderGit2, RotateCcw, Search, UserCheck } from 'lucide-react';

function EmptyState({ variant = 'initial', username, onResetFilters }) {
  if (variant === 'no-repos') {
    return (
      <div className="panel state-card">
        <div className="state-icon-box" aria-hidden="true">
          <FolderGit2 size={26} />
        </div>
        <h3 className="state-title">No Public Repositories</h3>
        <p className="state-description">
          {username ? (
            <>
              <strong>@{username}</strong> does not have any public repositories yet.
            </>
          ) : (
            'This developer does not have any public repositories yet.'
          )}
        </p>
      </div>
    );
  }

  if (variant === 'no-matches') {
    return (
      <div className="panel state-card">
        <div className="state-icon-box" aria-hidden="true">
          <FilterX size={26} />
        </div>
        <h3 className="state-title">No Matching Repositories</h3>
        <p className="state-description">
          None of the repositories matched your current search or language filter.
          Try broadening your query or resetting filters.
        </p>
        {onResetFilters && (
          <div className="state-actions">
            <button type="button" className="btn-primary" onClick={onResetFilters}>
              <RotateCcw size={15} aria-hidden="true" />
              Clear Filters
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <section className="panel state-card" aria-label="Getting started">
      <div className="state-icon-box" aria-hidden="true">
        <Search size={24} />
      </div>
      <h2 className="state-title">Ready to explore GitHub profiles</h2>
      <p className="state-description">
        Type any developer&apos;s username above or pick one of the example shortcuts
        to load live profile information and public repositories.
      </p>

      <div className="welcome-grid">
        <div className="welcome-feature">
          <div className="welcome-feature-icon" aria-hidden="true">
            <UserCheck size={18} />
          </div>
          <h3>Developer Snapshots</h3>
          <p>
            Inspect bios, locations, organizations, account history, and follower metrics
            in a single structured card.
          </p>
        </div>

        <div className="welcome-feature">
          <div className="welcome-feature-icon violet" aria-hidden="true">
            <FolderGit2 size={18} />
          </div>
          <h3>Repository Explorer</h3>
          <p>
            Filter repositories by keyword or primary language and sort instantly by
            most stars or recent updates.
          </p>
        </div>

        <div className="welcome-feature">
          <div className="welcome-feature-icon green" aria-hidden="true">
            <Code2 size={18} />
          </div>
          <h3>Resilient API Handling</h3>
          <p>
            Built with skeleton loading states, request cancellation, and clear recovery
            flows for rate limits or missing users.
          </p>
        </div>
      </div>
    </section>
  );
}

export default EmptyState;

