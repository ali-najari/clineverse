# ClineVerse

### A Movie & TV Discovery Platform

ClineVerse is a modern movie and TV discovery platform built with Next.js, React, and TypeScript. It allows users to explore movies and TV shows, discover trending and popular content, search for titles and people, and browse detailed information about movies, TV shows, and industry professionals.

The project focuses on modular architecture, reusable components, type-safe development, and responsive user experiences.

---

## Screenshots

### Home Page

![ClineVerse Home Page](screenshots/HomePageScreenshot.png)

### Movies Page

![ClineVerse Movies Page](screenshots/MoviesPageScreenshot.png)

### TV Shows Page

![ClineVerse TV Shows Page](screenshots/TvShowPageScreenshot.png)

### Media Details Page

![ClineVerse Media Details Page](screenshots/MediaDetailsPageScreenshot.png)

### Person Page

![ClineVerse Person Page](screenshots/PersonPageScreenshot.png)

---

## Features

### Discovery

- **Movie Discovery:** Browse popular and upcoming movies.
- **TV Show Discovery:** Explore popular TV shows and series.
- **Trending Content:** Discover daily and weekly trending movies and TV shows.
- **Category-Based Browsing:** Explore movies and TV shows through dedicated media pages.

### Search

- **Global Search:** Search for movies, TV shows, and people directly from the application header.
- **Search Suggestions:** View relevant results while typing.
- **Search History:** Keep track of recent searches, with the ability to remove individual entries or clear the history.
- **Search Highlighting:** Highlight matching text in search suggestions.
- **Search Results Page:** Browse search results in a dedicated page.
- **Search Filters:** Filter results by all categories, movies, TV shows, or people.
- **Pagination:** Navigate through multiple pages of search results.

### Media & People

- **Media Details:** View detailed information about movies and TV shows.
- **Person Details:** Explore information about actors, directors, and other industry professionals.
- **Cast & Crew:** Browse cast and crew information for movies and TV shows.

### User Experience & Architecture

- **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.
- **Reusable Components:** Modular UI components designed for reuse and maintainability.
- **Loading States:** Skeleton loading components for a smoother browsing experience.
- **Type Safety:** TypeScript models and interfaces for API responses and application data.
- **Search Optimization:** Debounced search input and query-based data fetching.
- **Request Management:** Query-based caching and request cancellation through TanStack Query and Axios.

---

## Tech Stack

| Technology     | Purpose                                              |
| -------------- | ---------------------------------------------------- |
| Next.js 15     | React framework, App Router, and application routing |
| React 19       | Building user interfaces                             |
| TypeScript     | Static typing and type safety                        |
| Sass / SCSS    | Component-level styling and CSS architecture         |
| TanStack Query | Server-state management, caching, and data fetching  |
| Axios          | HTTP requests and API communication                  |
| TMDB API       | Movie, TV show, and person data                      |
| React Icons    | UI icons                                             |

---

## Project Architecture

The project follows a feature-based modular structure to keep application features organized and maintainable.

```text
src/
├── app/                         # Next.js App Router
│   ├── page.tsx                 # Home page
│   ├── media/
│   │   └── [type]/
│   │       ├── page.tsx         # Movies / TV shows
│   │       └── [id]/
│   │           └── page.tsx     # Media details
│   ├── person/
│   │   └── [id]/
│   │       └── page.tsx         # Person details
│   ├── popular/
│   │   └── page.tsx             # Popular media
│   ├── search/
│   │   └── page.tsx             # Search results
│   └── trending/
│       ├── page.tsx             # Trending overview
│       └── [type]/
│           └── page.tsx         # Trending by media type
│
├── modules/                     # Feature-based page modules
│   ├── home-page/
│   ├── media-page/
│   ├── media-details-page/
│   ├── person-page/
│   ├── popular-movies-page/
│   ├── search-page/
│   ├── trending-page/
│   └── trending-media-page/
│
├── shared/                      # Shared application resources
│   ├── api/                     # API configuration and endpoints
│   ├── components/              # Reusable UI components
│   ├── routes/                  # Shared route utilities
│   └── sass/                    # Global styles and design tokens
│
└── utils/                       # Shared utilities and services
    ├── helpers/
    └── services/
```

_Note: The structure above represents the main application areas and route organization. Individual modules may contain their own components, hooks, models, and styles._

### Architecture Principles

- **Feature-Based Organization:** Keep related functionality grouped within dedicated modules.
- **Separation of Concerns:** Separate UI components, API communication, data models, and utility logic.
- **Reusable Components:** Build shared components to reduce duplication.
- **Type Safety:** Use TypeScript to define application models and API response types.
- **Server-State Management:** Use TanStack Query to manage asynchronous data, caching, and request lifecycles.
- **Centralized API Configuration:** Keep API endpoints and HTTP communication organized.
- **Responsive Styling:** Use Sass modules and shared design tokens to maintain consistent styling.

---

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- A TMDB account and API credentials

### Installation

1. Clone the repository:

```bash
git clone https://github.com/ali-najari/clineverse.git
```

2. Navigate to the project directory:

```bash
cd clineverse
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env.local` file in the project root and configure the environment variables:

```env
NEXT_PUBLIC_APP_BRANCH=dev
NEXT_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p
NEXT_PUBLIC_API_MAIN=https://api.themoviedb.org/3
NEXT_PUBLIC_API_TEST=https://api.themoviedb.org/3
```

Configure your TMDB API credentials according to the authentication method implemented in the project's Axios configuration.

5. Start the development server:

```bash
npm run dev
```

6. Open the application:

```text
http://localhost:3000
```

### Production Build

To create an optimized production build:

```bash
npm run build
```

To start the production server after building:

```bash
npm start
```

---

## Application Routes

| Route                | Description                    |
| -------------------- | ------------------------------ |
| `/`                  | Home page                      |
| `/media/[type]`      | Browse movies or TV shows      |
| `/media/[type]/[id]` | Movie or TV show details       |
| `/person/[id]`       | Person details                 |
| `/popular`           | Popular media                  |
| `/search`            | Search results                 |
| `/trending`          | Trending overview              |
| `/trending/[type]`   | Trending content by media type |

---

## API Reference

ClineVerse uses the [TMDB API](https://developer.themoviedb.org/docs) to retrieve movie, TV show, and person information.

The application uses TMDB endpoints for:

- Movie discovery and trending content
- TV show discovery and trending content
- Multi-search and category-specific search
- Movie and TV show details
- Credits and cast information
- Person details

All media metadata and images are provided by TMDB.

---

## Build & Deployment

The project has successfully passed a production build using Next.js 15.5.3.

The production build includes both statically generated and dynamically rendered routes.

To verify the project locally, run:

```bash
npm run build
```

---

## Git Workflow

The project uses separate branches for stable and ongoing development:

- **main:** Stable branch.
- **dev:** Development branch containing the latest project changes.

New features and improvements are developed on `dev` before being considered for the stable branch.

---

## Security

Environment-specific configuration is stored in local environment files.

- `.env.local` should never be committed to the repository.
- Do not commit API credentials or private access tokens.
- Variables prefixed with `NEXT_PUBLIC_` are exposed to client-side code and should not contain private secrets.
- Keep `.env*` files out of version control, except for intentionally shared example files such as `.env.example`.
- For production environments, sensitive API credentials should be handled through a server-side API layer when required.

---

## License

No license has been specified for this project yet.
