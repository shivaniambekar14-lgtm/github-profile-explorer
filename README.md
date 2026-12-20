# GitHub Profile Explorer

A responsive, client-side web application built with **React**, **Vite**, and the **GitHub REST API** for searching public developer profiles, reviewing account metrics, and exploring public repositories in real time.

> Submitted as a technical screening assignment for the **Software Development Engineer Internship at Enlog**.

---

## Project Overview

**GitHub Profile Explorer** provides a focused interface for inspecting live public GitHub data directly from the browser. Users can enter any GitHub username—or select an example or recent search—to view structured profile details, summary statistics, and a filterable, sortable list of public repositories.

All data is fetched directly from GitHub's public REST API with **no backend server, database, or hardcoded mock data**.

## Problem Statement

Looking up a developer's GitHub presence typically means navigating raw API JSON or switching across multiple profile and repository tabs to gauge languages, stars, and recent activity. This project addresses that by pairing live REST API integration with clear UI state management (`idle`, `loading`, `success`, `error`, and `empty`), defensive input validation, and client-side repository filtering and sorting.

---

## Main Features

- **Username Search & Validation**:
  - Search by clicking **Search** or pressing `Enter`.
  - Strips leading `@` symbols automatically and trims surrounding whitespace.
  - Validates empty inputs and usernames containing spaces inline before making a network request.
- **Example Shortcuts & Local Search History**:
  - Includes clickable example usernames (`torvalds`, `gaearon`, `sindresorhus`, `yyx990803`, `shadcn`).
  - Stores up to **6** unique recent usernames in `localStorage` (key: `github_profile_explorer_history`, case-insensitively deduplicated) with a one-click **Clear** button.
- **Developer Profile Card**:
  - Displays avatar, display name (falling back to `login`), `@username`, account type badge, bio, company, location, website link, join date, and a direct **View on GitHub** link.
  - Unavailable optional fields are omitted rather than rendered as `null` or `undefined`.
  - External website and repository links are sanitized to allow only `http:` and `https:` URLs and open safely with `target="_blank" rel="noopener noreferrer"`.
- **Summary Metrics**:
  - Displays four stat cards: **Public Repositories**, **Followers**, **Following**, and **Repository Stars** (summed across the loaded repositories).
  - Compact formatting (e.g., `1.5K`, `1.3M`) with exact formatted numbers available via hover tooltips.
- **Repository Explorer**:
  - Live keyword filter matching repository **name** or **description**.
  - Dynamic **programming language** dropdown populated from the loaded repositories (ordered by frequency, then alphabetically).
  - Sort options: **Recently updated** (default) and **Most stars**.
  - Displays fork indicator badges, primary language color dots, star/fork counts, relative last-updated timestamps, and direct links to each repository on GitHub.
  - Displays a **Reset** button in the toolbar when a search keyword or language filter is active.
  - Displays a notice when a user has more than 100 public repositories, explaining that only the 100 most recently updated are loaded in this single-page request.
- **Loading, Error & Empty States**:
  - Animated skeleton placeholders matching the profile, stats, and repository grid layouts, paired with an accessible status banner (`role="status"`, `aria-live="polite"`).
  - Prevents duplicate concurrent searches while a request is in flight.
  - Distinct recovery views for nonexistent users (`404`), rate limits (`429` or rate-limit `403`), network failures, server errors (`5xx`), and unexpected HTTP responses.
  - Dedicated empty states before the first search, for users with zero public repositories, and for filters that match zero repositories (with a **Clear Filters** button).
- **Rate-Limit Indicator**:
  - Shows remaining unauthenticated GitHub REST API requests in the navbar (and mobile drawer) after a successful response supplies both `x-ratelimit-remaining` and `x-ratelimit-limit` headers, with color indicators (green above 10, amber at 1–10, red at 0).
- **Responsive Design**:
  - Dark navy and charcoal theme built with responsive CSS Grid/Flexbox layouts, a collapsible mobile navigation menu, accessible focus outlines, and `prefers-reduced-motion` support.

---

## Technologies Used

Exact dependency versions are defined in [`package.json`](package.json):

| Technology | Version / Details |
| --- | --- |
| **React** | `^19.1.0` (Hooks: `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`) |
| **Vite** | `^6.3.5` (development server and production bundler) |
| **Lucide React** | `^0.511.0` (UI icons) |
| **JavaScript (ES6+)** | `async`/`await`, Fetch API, `AbortController`, `Intl` formatting APIs |
| **HTML5 & CSS3** | Semantic markup, CSS custom properties, Grid, Flexbox, responsive media queries |
| **GitHub REST API** | Public unauthenticated endpoints |

---

## GitHub API Endpoints

All API requests are isolated in [`src/services/githubApi.js`](src/services/githubApi.js):

| Purpose | Method | Endpoint |
| --- | --- | --- |
| Fetch developer profile | `GET` | `https://api.github.com/users/{username}` |
| Fetch public repositories | `GET` | `https://api.github.com/users/{username}/repos?sort=updated&per_page=100` |

> **API Limit Note:** GitHub restricts unauthenticated REST API calls to **60 requests per hour per IP address**. Because repositories are fetched in a single page with `per_page=100`, accounts with more than 100 public repositories show the 100 most recently updated repositories.

---

## Folder Structure

Verified against the current workspace contents (`node_modules/` and `dist/` are generated locally and excluded via `.gitignore`):

```text
github-profile-explorer/
├── public/
│   └── favicon.svg
├── screenshots/
│   ├── error.png
│   ├── home.png
│   ├── profile.png
│   └── repositories.png
├── src/
│   ├── components/
│   │   ├── EmptyState.jsx
│   │   ├── ErrorState.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── LoadingState.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProfileCard.jsx
│   │   ├── RepositoryCard.jsx
│   │   ├── RepositoryList.jsx
│   │   ├── SearchBar.jsx
│   │   └── StatsCards.jsx
│   ├── services/
│   │   └── githubApi.js
│   ├── utils/
│   │   └── formatters.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

---

## Installation & Running Locally

### Prerequisites

- **Node.js** (v18 or later recommended)
- **npm** (bundled with Node.js)

### Local Setup

1. Clone this repository or open the `github-profile-explorer` directory in your terminal.
2. Install dependencies:

```bash
npm install
```

3. Start the Vite development server:

```bash
npm run dev
```

4. Open the local URL printed in your terminal (typically `http://localhost:5173`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## How the API Integration Works

1. Submitting the form or clicking an example/recent chip calls `executeSearch()` in [`src/App.jsx`](src/App.jsx).
2. `executeSearch()` checks `isFetchingRef` to prevent duplicate concurrent requests, strips leading `@` characters, and rejects empty or space-containing inputs with an inline validation error.
3. An `AbortController` is created for the request. Its signal is aborted automatically if the component unmounts or if the user clicks the navbar brand to reset back to the initial view.
4. `fetchDeveloperData()` in [`src/services/githubApi.js`](src/services/githubApi.js) requests the **profile endpoint first** using `Accept: application/vnd.github+json`. If the user does not exist (`404`), it throws immediately without making a second request for repositories.
5. When the profile succeeds, it fetches repositories using the canonical `login` returned by GitHub (`profileResult.data.login`).
6. On success, the app updates `profile`, `repos`, and `rateLimit` (parsed from the `x-ratelimit-remaining`, `x-ratelimit-limit`, and `x-ratelimit-reset` headers) and saves `profile.login` to local search history via [`src/utils/formatters.js`](src/utils/formatters.js).
7. A `finally` block resets the `isFetchingRef` lock and clears the active controller reference so subsequent searches are never blocked.

---

## Error and Loading State Handling

| State / Condition | Application Behavior |
| --- | --- |
| **Idle** | Renders the hero search section and an introductory welcome card before the first search. |
| **Loading** | Displays a live status banner (`aria-live="polite"`) and shimmer skeleton cards for the profile, metrics, and repository grid while disabling search submission and quick chips. |
| **Success** | Renders [`ProfileCard`](src/components/ProfileCard.jsx), [`StatsCards`](src/components/StatsCards.jsx), and [`RepositoryList`](src/components/RepositoryList.jsx) (keyed by `profile.login` so filters reset on each new developer). |
| **Validation error (client-side)** | Shows an inline message below the search bar for empty inputs or inputs containing spaces without calling the API. (`fetchGitHubProfile()` also throws `BAD_REQUEST` if called directly with an empty string.) |
| **`404` — Not Found** | Shows a **Developer Not Found** card with **Search Another Username** and three quick example buttons (no Retry button). |
| **`429` or rate-limit `403`** | Detected when status is `429`, or when status is `403` and either `x-ratelimit-remaining` is `0` or the response message contains `"rate limit"`. Displays the approximate reset time when `x-ratelimit-reset` is present, along with **Try Again** and **Search Another Username**. |
| **Network error** | Catches `fetch` failures (e.g., offline connection) and displays a **Connection Error** card with **Try Again** and **Search Another Username**. |
| **`5xx` — Server error** | Displays a **GitHub Server Issue** card with **Try Again** and **Search Another Username**. |
| **Other non-OK HTTP status** | Displays a **Something Went Wrong** card with GitHub's message (or HTTP status code), **Try Again**, and **Search Another Username**. |
| **`AbortError`** | Propagated without overwriting UI state with an error banner. |
| **Empty (no repos / no matches)** | Displays a dedicated empty state when a user has zero public repositories or when search/language filters match nothing (with a **Clear Filters** button). |

> **Current behavior note:** The navbar rate-limit indicator updates only after a successful `fetchDeveloperData()` call. Failed responses (such as a `403` rate-limit error) still display the parsed reset time inside the error card when available.

---

## Screenshots

### 1. Homepage

![Homepage](screenshots/home.png)

### 2. Developer Profile and Statistics

![Developer Profile and Statistics](screenshots/profile.png)

### 3. Repository Explorer

![Repository Explorer](screenshots/repositories.png)

### 4. Error Handling

![Error Handling](screenshots/error.png)

---

## Future Improvements

- Pagination or "Load more" controls for accounts with more than 100 public repositories.
- Optional session-only GitHub personal access token input to raise the hourly rate limit from 60 to 5,000 requests.
- Visual language distribution breakdown across loaded repositories.
- Updating the navbar rate-limit badge even when an API request returns an error response with rate-limit headers.
- Light/dark theme toggle.
- Automated unit and component tests using Vitest and React Testing Library.

---

## License

No open-source license file is currently included in this repository. This project was created for technical evaluation as part of the Enlog Software Development Engineer Internship screening assignment. All rights are reserved by the author unless a license is explicitly added in the future.
