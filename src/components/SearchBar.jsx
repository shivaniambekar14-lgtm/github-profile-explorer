import { Loader2, Search, X } from 'lucide-react';

function SearchBar({
  inputRef,
  value,
  onChange,
  onSubmit,
  onClear,
  isLoading,
  validationError,
}) {
  return (
    <form className="search-form" onSubmit={onSubmit} noValidate>
      <div className="search-box">
        <Search className="search-icon" size={19} aria-hidden="true" />
        <label htmlFor="github-username-input" className="sr-only">
          GitHub username
        </label>
        <input
          ref={inputRef}
          id="github-username-input"
          type="text"
          className="search-input"
          placeholder="Enter a GitHub username (e.g. torvalds)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
          disabled={isLoading}
          aria-invalid={Boolean(validationError)}
          aria-describedby={validationError ? 'search-error-msg' : undefined}
        />

        {value && !isLoading && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={onClear}
            aria-label="Clear username"
          >
            <X size={16} />
          </button>
        )}

        <button
          type="submit"
          className="search-submit-btn"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="spinner" aria-hidden="true" />
              Searching…
            </>
          ) : (
            'Search'
          )}
        </button>
      </div>

      {validationError && (
        <p id="search-error-msg" className="search-validation-msg" role="alert">
          {validationError}
        </p>
      )}
    </form>
  );
}

export default SearchBar;

