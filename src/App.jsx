import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import StatsCards from './components/StatsCards.jsx';
import RepositoryList from './components/RepositoryList.jsx';
import LoadingState from './components/LoadingState.jsx';
import ErrorState from './components/ErrorState.jsx';
import EmptyState from './components/EmptyState.jsx';
import Footer from './components/Footer.jsx';
import { fetchDeveloperData } from './services/githubApi.js';
import {
  clearSearchHistoryStorage,
  loadSearchHistory,
  saveUsernameToHistory,
} from './utils/formatters.js';

function App() {
  const [query, setQuery] = useState('');
  const [searchedUsername, setSearchedUsername] = useState('');
  const [validationError, setValidationError] = useState('');
  const [status, setStatus] = useState('idle');
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState(null);
  const [rateLimit, setRateLimit] = useState(null);
  const [searchHistory, setSearchHistory] = useState(() => loadSearchHistory());

  const searchInputRef = useRef(null);
  const resultsRef = useRef(null);
  const abortControllerRef = useRef(null);
  const isFetchingRef = useRef(false);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const scrollToResults = useCallback(() => {
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const executeSearch = useCallback(
    async (rawUsername) => {
      if (isFetchingRef.current) {
        return;
      }

      const cleanedUsername = rawUsername.trim().replace(/^@+/, '');

      if (!cleanedUsername) {
        setValidationError('Please enter a GitHub username to search.');
        searchInputRef.current?.focus();
        return;
      }

      if (/\s/.test(cleanedUsername)) {
        setValidationError('GitHub usernames cannot contain spaces.');
        searchInputRef.current?.focus();
        return;
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;
      isFetchingRef.current = true;

      setValidationError('');
      setQuery(cleanedUsername);
      setSearchedUsername(cleanedUsername);
      setError(null);
      setProfile(null);
      setRepos([]);
      setStatus('loading');
      scrollToResults();

      try {
        const result = await fetchDeveloperData(cleanedUsername, controller.signal);

        setProfile(result.profile);
        setRepos(result.repos);
        setRateLimit(result.rateLimit);
        setStatus('success');

        setSearchHistory((prev) =>
          saveUsernameToHistory(result.profile.login, prev)
        );
      } catch (err) {
        if (err?.name === 'AbortError') {
          return;
        }

        setError(err);
        setStatus('error');
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
          isFetchingRef.current = false;
        }
      }
    },
    [scrollToResults]
  );

  const handleFormSubmit = (event) => {
    event.preventDefault();
    executeSearch(query);
  };

  const handleQueryChange = (nextValue) => {
    setQuery(nextValue);
    if (validationError) {
      setValidationError('');
    }
  };

  const handleClearInput = () => {
    setQuery('');
    setValidationError('');
    searchInputRef.current?.focus();
  };

  const handleSearchAgain = () => {
    setQuery('');
    setValidationError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 180);
  };

  const handleRetry = () => {
    if (searchedUsername) {
      executeSearch(searchedUsername);
    }
  };

  const handleClearHistory = () => {
    clearSearchHistoryStorage();
    setSearchHistory([]);
  };

  const handleBrandClick = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      isFetchingRef.current = false;
    }
    setQuery('');
    setSearchedUsername('');
    setValidationError('');
    setProfile(null);
    setRepos([]);
    setError(null);
    setStatus('idle');
  };

  return (
    <div className="app-shell">
      <Navbar
        hasResults={status === 'success' && Boolean(profile)}
        rateLimit={rateLimit}
        onBrandClick={handleBrandClick}
      />

      <main className="main-content">
        <div className="container">
          <Hero
            searchInputRef={searchInputRef}
            query={query}
            onQueryChange={handleQueryChange}
            onSubmit={handleFormSubmit}
            onClearInput={handleClearInput}
            onQuickSearch={executeSearch}
            isLoading={status === 'loading'}
            validationError={validationError}
            searchHistory={searchHistory}
            onClearHistory={handleClearHistory}
          />

          <div id="results" ref={resultsRef} className="results-section">
            {status === 'idle' && <EmptyState variant="initial" />}

            {status === 'loading' && (
              <LoadingState username={searchedUsername} />
            )}

            {status === 'error' && (
              <ErrorState
                error={error}
                searchedUsername={searchedUsername}
                onRetry={handleRetry}
                onSearchAgain={handleSearchAgain}
                onQuickSearch={executeSearch}
              />
            )}

            {status === 'success' && profile && (
              <>
                <ProfileCard profile={profile} />
                <StatsCards profile={profile} repos={repos} />
                <RepositoryList
                  key={profile.login}
                  repos={repos}
                  totalPublicRepos={profile.public_repos}
                  username={profile.login}
                />
              </>
            )}
          </div>

          <section id="about" className="about-section" aria-label="About this project">
            <div className="panel about-card">
              <div className="about-text">
                <h2>About GitHub Profile Explorer</h2>
                <p>
                  A client-side developer dashboard built with React, Vite, and the native
                  Fetch API. It consumes GitHub&apos;s public REST endpoints with dedicated
                  service separation, skeleton loading states, resilient error handling,
                  and local-only search history.
                </p>
              </div>
              <div className="about-badges">
                <span className="tech-pill">React 19</span>
                <span className="tech-pill">Vite</span>
                <span className="tech-pill">Fetch API</span>
                <span className="tech-pill">GitHub REST API</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;

