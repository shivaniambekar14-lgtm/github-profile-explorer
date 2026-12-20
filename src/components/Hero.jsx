import { Clock, Sparkles, Trash2 } from 'lucide-react';
import SearchBar from './SearchBar.jsx';
import { EXAMPLE_USERNAMES } from '../utils/formatters.js';

function Hero({
  searchInputRef,
  query,
  onQueryChange,
  onSubmit,
  onClearInput,
  onQuickSearch,
  isLoading,
  validationError,
  searchHistory,
  onClearHistory,
}) {
  return (
    <section id="top" className="hero">
      <div className="hero-badge">
        <Sparkles size={13} aria-hidden="true" />
        Live GitHub REST API Dashboard
      </div>

      <h1 className="hero-title">
        Explore Developers.{' '}
        <span className="hero-title-accent">Discover Projects.</span>
      </h1>

      <p className="hero-subtitle">
        Search any public GitHub username to inspect developer profiles, audience metrics,
        and filterable repository catalogs in real time.
      </p>

      <SearchBar
        inputRef={searchInputRef}
        value={query}
        onChange={onQueryChange}
        onSubmit={onSubmit}
        onClear={onClearInput}
        isLoading={isLoading}
        validationError={validationError}
      />

      <div className="hero-meta-rows">
        <div className="chip-row" aria-label="Example GitHub usernames">
          <span className="chip-row-label">Try:</span>
          {EXAMPLE_USERNAMES.map((username) => (
            <button
              key={username}
              type="button"
              className="chip-btn"
              disabled={isLoading}
              onClick={() => onQuickSearch(username)}
            >
              {username}
            </button>
          ))}
        </div>

        {searchHistory.length > 0 && (
          <div className="chip-row" aria-label="Recent searches">
            <span className="chip-row-label">
              <Clock size={12} aria-hidden="true" />
              Recent:
            </span>
            {searchHistory.map((username) => (
              <button
                key={username}
                type="button"
                className="chip-btn chip-btn-history"
                disabled={isLoading}
                onClick={() => onQuickSearch(username)}
              >
                {username}
              </button>
            ))}
            <button
              type="button"
              className="clear-history-btn"
              onClick={onClearHistory}
              aria-label="Clear search history"
            >
              <Trash2 size={12} aria-hidden="true" />
              Clear
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Hero;

