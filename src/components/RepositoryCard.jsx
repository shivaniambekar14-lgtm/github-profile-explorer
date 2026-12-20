import { ExternalLink, GitFork, Star } from 'lucide-react';
import {
  formatCompactNumber,
  formatRelativeDate,
  getLanguageColor,
  sanitizeExternalUrl,
} from '../utils/formatters.js';

function RepositoryCard({ repo }) {
  const repoUrl = sanitizeExternalUrl(repo.html_url);
  const languageColor = getLanguageColor(repo.language);
  const updatedLabel = formatRelativeDate(repo.updated_at);

  return (
    <article className="repo-card">
      <div className="repo-card-top">
        <div className="repo-title-wrap">
          {repoUrl ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-name-link"
            >
              {repo.name}
            </a>
          ) : (
            <span className="repo-name-link">{repo.name}</span>
          )}
          {repo.fork && <span className="repo-fork-badge">Fork</span>}
        </div>

        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-external-btn"
            aria-label={`Open ${repo.name} on GitHub`}
          >
            View
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        )}
      </div>

      <p className={`repo-description ${repo.description ? '' : 'muted'}`}>
        {repo.description || 'No description provided.'}
      </p>

      <div className="repo-meta-row">
        {repo.language && (
          <span className="repo-meta-item" title="Primary language">
            <span
              className="lang-dot"
              style={{ backgroundColor: languageColor }}
              aria-hidden="true"
            />
            <span>{repo.language}</span>
          </span>
        )}

        <span className="repo-meta-item" title="Stars">
          <Star size={14} aria-hidden="true" />
          <span>{formatCompactNumber(repo.stargazers_count)}</span>
        </span>

        <span className="repo-meta-item" title="Forks">
          <GitFork size={14} aria-hidden="true" />
          <span>{formatCompactNumber(repo.forks_count)}</span>
        </span>

        <span className="repo-updated" title={repo.updated_at || undefined}>
          Updated {updatedLabel}
        </span>
      </div>
    </article>
  );
}

export default RepositoryCard;

