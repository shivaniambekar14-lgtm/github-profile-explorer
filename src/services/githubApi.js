const GITHUB_API_BASE = 'https://api.github.com';

export class GitHubApiError extends Error {
  constructor(message, { code = 'UNKNOWN_ERROR', status = null, resetTime = null } = {}) {
    super(message);
    this.name = 'GitHubApiError';
    this.code = code;
    this.status = status;
    this.resetTime = resetTime;
  }
}

function parseRateLimitInfo(headers) {
  const remainingRaw = headers.get('x-ratelimit-remaining');
  const limitRaw = headers.get('x-ratelimit-limit');
  const resetRaw = headers.get('x-ratelimit-reset');

  const remaining = remainingRaw !== null ? Number(remainingRaw) : null;
  const limit = limitRaw !== null ? Number(limitRaw) : null;
  const resetTime = resetRaw !== null ? new Date(Number(resetRaw) * 1000) : null;

  return { remaining, limit, resetTime };
}

function formatResetTime(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

async function fetchJson(url, signal) {
  let response;

  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      throw error;
    }

    throw new GitHubApiError(
      'Unable to reach GitHub right now. Please check your internet connection and try again.',
      { code: 'NETWORK_ERROR' }
    );
  }

  const rateLimit = parseRateLimitInfo(response.headers);

  if (!response.ok) {
    let apiMessage = '';
    try {
      const errorBody = await response.json();
      if (errorBody && typeof errorBody.message === 'string') {
        apiMessage = errorBody.message;
      }
    } catch {
      // Ignore non-JSON error responses
    }

    if (response.status === 404) {
      throw new GitHubApiError(
        'We could not find a GitHub user with that username. Please check the spelling and try again.',
        { code: 'NOT_FOUND', status: 404 }
      );
    }

    const isRateLimited =
      response.status === 429 ||
      (response.status === 403 &&
        (rateLimit.remaining === 0 || apiMessage.toLowerCase().includes('rate limit')));

    if (isRateLimited) {
      const formattedReset = formatResetTime(rateLimit.resetTime);
      const resetNote = formattedReset ? ` Limit resets around ${formattedReset}.` : '';
      throw new GitHubApiError(
        `GitHub API rate limit exceeded for unauthenticated requests.${resetNote}`,
        {
          code: 'RATE_LIMIT',
          status: response.status,
          resetTime: rateLimit.resetTime,
        }
      );
    }

    if (response.status >= 500) {
      throw new GitHubApiError(
        'GitHub is experiencing temporary server issues. Please wait a moment and try again.',
        { code: 'SERVER_ERROR', status: response.status }
      );
    }

    throw new GitHubApiError(
      apiMessage || `GitHub returned an unexpected error (HTTP ${response.status}).`,
      { code: 'UNKNOWN_ERROR', status: response.status }
    );
  }

  const data = await response.json();
  return { data, rateLimit };
}

/**
 * Fetches a GitHub user's public profile.
 * Endpoint: https://api.github.com/users/{username}
 */
export async function fetchGitHubProfile(username, signal) {
  const cleanedUsername = username.trim();

  if (!cleanedUsername) {
    throw new GitHubApiError('Please enter a GitHub username to search.', {
      code: 'BAD_REQUEST',
    });
  }

  const encodedUsername = encodeURIComponent(cleanedUsername);
  return fetchJson(`${GITHUB_API_BASE}/users/${encodedUsername}`, signal);
}

/**
 * Fetches up to 100 public repositories for a GitHub user sorted by most recently updated.
 * Endpoint: https://api.github.com/users/{username}/repos?sort=updated&per_page=100
 */
export async function fetchGitHubRepos(username, signal) {
  const cleanedUsername = username.trim();
  const encodedUsername = encodeURIComponent(cleanedUsername);
  return fetchJson(
    `${GITHUB_API_BASE}/users/${encodedUsername}/repos?sort=updated&per_page=100`,
    signal
  );
}

/**
 * Fetches the profile first (to avoid spending an extra API request on nonexistent users),
 * then fetches their public repositories.
 */
export async function fetchDeveloperData(username, signal) {
  const profileResult = await fetchGitHubProfile(username, signal);
  const reposResult = await fetchGitHubRepos(profileResult.data.login, signal);

  return {
    profile: profileResult.data,
    repos: Array.isArray(reposResult.data) ? reposResult.data : [],
    rateLimit: reposResult.rateLimit ?? profileResult.rateLimit,
  };
}

