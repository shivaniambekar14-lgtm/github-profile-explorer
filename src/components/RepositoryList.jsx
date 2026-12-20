import { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import RepositoryCard from './RepositoryCard.jsx';
import EmptyState from './EmptyState.jsx';

function RepositoryList({ repos, totalPublicRepos, username }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('ALL');
  const [sortBy, setSortBy] = useState('updated');

  const languages = useMemo(() => {
    const counts = new Map();
    repos.forEach((repo) => {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
      }
    });

    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name]) => name);
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filtered = repos.filter((repo) => {
      const matchesLanguage =
        selectedLanguage === 'ALL' || repo.language === selectedLanguage;

      if (!matchesLanguage) return false;

      if (!normalizedSearch) return true;

      const nameMatch = repo.name?.toLowerCase().includes(normalizedSearch);
      const descriptionMatch = repo.description?.toLowerCase().includes(normalizedSearch);
      return Boolean(nameMatch || descriptionMatch);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'stars') {
        const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
        if (starDiff !== 0) return starDiff;
      }

      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
  }, [repos, searchTerm, selectedLanguage, sortBy]);

  const hasActiveFilters =
    searchTerm.trim().length > 0 || selectedLanguage !== 'ALL';

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedLanguage('ALL');
    setSortBy('updated');
  };

  if (repos.length === 0) {
    return (
      <section id="repositories" className="repo-section">
        <div className="repo-toolbar">
          <div className="repo-heading-group">
            <h2 className="section-title">Repositories</h2>
            <span className="count-badge">0</span>
          </div>
        </div>
        <EmptyState
          variant="no-repos"
          username={username}
        />
      </section>
    );
  }

  return (
    <section id="repositories" className="repo-section" aria-label="Public repositories">
      <div className="repo-toolbar">
        <div className="repo-heading-group">
          <h2 className="section-title">Repositories</h2>
          <span className="count-badge">
            {filteredRepos.length === repos.length
              ? repos.length
              : `${filteredRepos.length} of ${repos.length}`}
          </span>
        </div>

        <div className="repo-controls">
          <div className="control-input-wrap">
            <Search size={15} className="control-icon" aria-hidden="true" />
            <label htmlFor="repo-filter-input" className="sr-only">
              Filter repositories by name
            </label>
            <input
              id="repo-filter-input"
              type="search"
              className="control-input"
              placeholder="Filter repositories…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <label htmlFor="language-filter-select" className="sr-only">
            Filter by programming language
          </label>
          <select
            id="language-filter-select"
            className="control-select"
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
          >
            <option value="ALL">All languages</option>
            {languages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>

          <label htmlFor="repo-sort-select" className="sr-only">
            Sort repositories
          </label>
          <select
            id="repo-sort-select"
            className="control-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="updated">Recently updated</option>
            <option value="stars">Most stars</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn-secondary"
              style={{ height: '40px', padding: '0 13px' }}
              onClick={handleResetFilters}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {totalPublicRepos > repos.length && (
        <p className="repo-cap-note">
          Showing the {repos.length} most recently updated repositories out of{' '}
          {totalPublicRepos} total public repositories (GitHub API single-page limit).
        </p>
      )}

      {filteredRepos.length === 0 ? (
        <EmptyState
          variant="no-matches"
          onResetFilters={handleResetFilters}
        />
      ) : (
        <div className="repo-grid">
          {filteredRepos.map((repo) => (
            <RepositoryCard key={repo.id} repo={repo} />
          ))}
        </div>
      )}
    </section>
  );
}

export default RepositoryList;

