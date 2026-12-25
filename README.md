# ClineVerse

### A Movie & TV Discovery Platform

ClineVerse is a modern movie and TV discovery platform built with Next.js, React, and TypeScript.

The application allows users to discover movies and TV shows, explore trending and popular content, browse media by genre, search for titles and people, and view detailed information about movies, TV shows, and industry professionals.

ClineVerse focuses on feature-based architecture, reusable components, type-safe development, efficient server-state management, and responsive user experiences.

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

### Categories Page

![ClineVerse Categories Page](screenshots/CategoriesPageScreenshot.png)

### Category Media Page

![ClineVerse Category Media Page](screenshots/CategoryMediaPageScreenshot.png)

### Popular Page

![ClineVerse Popular Page](screenshots/PopularPageScreenshot.png)

### Search Page

![ClineVerse Search Page](screenshots/SearchPageScreenshot.png)

### Search Results Page

![ClineVerse Search Results](screenshots/SearchResultsScreenshot.png)

---

## Features

### Discovery

- **Movie Discovery:** Browse movies and explore available movie collections.
- **TV Show Discovery:** Explore TV shows and discover different series.
- **Trending Content:** Discover daily and weekly trending movies and TV shows.
- **Popular Movies & TV Shows:** Explore popular content through dedicated overview and media pages.
- **Genre-Based Browsing:** Discover movies and TV shows through dedicated genre categories.
- **Category Switching:** Switch between movie and TV show genres.
- **Category Previews:** Explore available genres directly from the initial Search page.
- **Pagination:** Navigate through multiple pages of popular and category-based media.

### Search

- **Global Search:** Search for movies, TV shows, and people directly from the application header.
- **Search Suggestions:** View relevant results while typing.
- **Search History:** Keep track of recent searches, with the ability to remove individual entries or clear the history.
- **Search Highlighting:** Highlight matching text in search suggestions.
- **Search Results Page:** Browse search results in a dedicated page.
- **Search Filters:** Filter results by all categories, movies, TV shows, or people.
- **Genre Discovery:** Browse movie and TV show categories before entering a search query.
- **Debounced Search:** Reduce unnecessary API requests while users type.
- **Pagination:** Navigate through multiple pages of search results.

### Media & People

- **Media Details:** View detailed information about movies and TV shows.
- **Person Details:** Explore information about actors, directors, and other industry professionals.
- **Cast & Crew:** Browse cast and crew information for movies and TV shows.
- **Media Navigation:** Navigate between related media and individual person pages.

### User Experience & Architecture

- **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.
- **Reusable Components:** Shared UI components designed for consistency and maintainability.
- **Loading States:** Skeleton components for improved loading experiences.
- **Type Safety:** TypeScript models and interfaces for API responses and application data.
- **Feature-Based Architecture:** Organize application functionality into independent feature modules.
- **Server-State Management:** Use TanStack Query for asynchronous data, caching, and request lifecycle management.
- **Request Management:** Use Axios and TanStack Query to handle API communication and request cancellation.
- **URL Synchronization:** Keep search filters and pagination state synchronized with URL query parameters.

---

## Tech Stack

| Technology     | Purpose                                              |
| -------------- | ---------------------------------------------------- |
| Next.js 15     | React framework, App Router, and application routing |
| React 19       | Building user interfaces                             |
| TypeScript     | Static typing and type safety                        |
| Sass / SCSS    | Component-level styling and CSS architecture         |
| Redux Toolkit  | Client-side state management                         |
| React Redux    | Connecting React components to the Redux store       |
| TanStack Query | Server-state management, caching, and data fetching  |
| Axios          | HTTP requests and API communication                  |
| TMDB API       | Movie, TV show, and person data                      |
| React Icons    | UI icons                                             |

---

## Project Architecture

ClineVerse follows a feature-based modular architecture. Application pages are organized into independent modules, while reusable components and shared utilities are maintained in dedicated directories.

### Directory Structure

```text
src/
├── app/                              # Next.js App Router
│   ├── page.tsx                      # Home page
│   ├── media/
│   │   └── [type]/
│   │       ├── page.tsx              # Movies / TV shows
│   │       └── [id]/
│   │           └── page.tsx          # Media details
│   ├── person/
│   │   └── [id]/
│   │       └── page.tsx              # Person details
│   ├── category/
│   │   ├── page.tsx                  # Genre overview
│   │   └── [type]/
│   │       └── [genreId]/
│   │           └── page.tsx          # Media by genre
│   ├── popular/
│   │   ├── page.tsx                  # Popular overview
│   │   └── [type]/
│   │       └── page.tsx              # Popular by media type
│   ├── search/
│   │   └── page.tsx                  # Search page
│   └── trending/
│       ├── page.tsx                  # Trending overview
│       └── [type]/
│           └── page.tsx              # Trending by media type
│
├── modules/                          # Feature-based page modules
│   ├── category-media-page/
│   ├── category-page/
│   ├── home-page/
│   ├── media-details-page/
│   ├── media-page/
│   ├── person-page/
│   ├── popular-media-page/
│   ├── popular-page/
│   ├── search-page/
│   ├── trending-media-page/
│   └── trending-page/
│
├── shared/                           # Shared application resources
│   ├── api/                          # API configuration and endpoints
│   ├── components/                   # Reusable UI components
│   │   ├── app-layout/
│   │   ├── cards/
│   │   ├── carousel/
│   │   ├── drop-down/
│   │   ├── global-search/
│   │   ├── media-grid/
│   │   ├── pagination/
│   │   └── skeleton/
│   ├── constants/
│   ├── hooks/
│   ├── models/
│   └── sass/                         # Shared styles and design tokens
│
└── utils/                            # Shared utilities and services
    ├── helpers/
    └── services/
        ├── axios/
        ├── useDebounce/
        └── useQueryApi/
```

_Note: The directory structure highlights the main application areas. Individual feature modules may contain their own components, hooks, constants, models, and Sass modules._

### Architecture Principles

- **Feature-Based Organization:** Keep related functionality grouped within dedicated feature modules.
- **Separation of Concerns:** Separate UI components, API communication, data models, and utility logic.
- **Shared UI Architecture:** Maintain reusable components in the shared layer to reduce duplication and ensure consistent interfaces.
- **Reusable Data Fetching:** Reuse query logic where appropriate while keeping query keys and request parameters specific to each resource.
- **Type Safety:** Use TypeScript to define application models, component props, and API response types.
- **Server-State Management:** Use TanStack Query to manage asynchronous data, caching, and request lifecycles.
- **Centralized API Configuration:** Organize API endpoints and HTTP communication in shared API and service layers.
- **Responsive Styling:** Use Sass modules and shared design tokens to maintain consistent styling across the application.
- **Dynamic Routing:** Use Next.js dynamic routes to support different media types, genres, and individual content pages.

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

Configure TMDB authentication credentials according to the authentication method implemented in the project's Axios configuration.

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

| Route                        | Description                          |
| ---------------------------- | ------------------------------------ |
| `/`                          | Home page                            |
| `/media/[type]`              | Browse movies or TV shows            |
| `/media/[type]/[id]`         | Movie or TV show details             |
| `/person/[id]`               | Person details                       |
| `/category`                  | Browse movie and TV show genres      |
| `/category/[type]/[genreId]` | Browse media by genre                |
| `/popular`                   | Popular movies and TV shows overview |
| `/popular/[type]`            | Popular content by media type        |
| `/search`                    | Search results and genre discovery   |
| `/trending`                  | Trending overview                    |
| `/trending/[type]`           | Trending content by media type       |

---

## API Reference

ClineVerse uses the [TMDB API](https://developer.themoviedb.org/docs) to retrieve movie, TV show, and person information.

The application uses TMDB endpoints for:

- Movie discovery and trending content.
- TV show discovery and trending content.
- Popular movies and TV shows.
- Movie and TV show genre lists.
- Genre-based movie and TV show discovery.
- Multi-search and category-specific search.
- Movie and TV show details.
- Credits and cast information.
- Person details.

All media metadata and images are provided by TMDB.

---

## Build & Deployment

ClineVerse uses Next.js production build tooling to generate an optimized application.

To verify the project locally, run:

```bash
npm run build
```

The build process checks the application for production compilation issues and generates the optimized output.

For deployment, configure the required environment variables in the hosting environment before building the application.

---

## Git Workflow

The project uses a branch-based workflow to organize development and feature integration.

- **main:** Stable branch containing production-ready changes.
- **dev:** Main development branch.
- **Feature Branches:** Dedicated branches for implementing new features, improvements, and refactoring.

New features are developed independently and integrated into the development branch through Pull Requests.

Pull Requests provide an opportunity to review code changes before merging them into the shared development branch.

---

## Security

Environment-specific configuration is stored in local environment files.

- `.env.local` should never be committed to the repository.
- Do not commit API credentials or private access tokens.
- Variables prefixed with `NEXT_PUBLIC_` are exposed to client-side code and must not contain private secrets.
- Keep `.env*` files out of version control, except for intentionally shared example files such as `.env.example`.
- For production environments, sensitive API credentials should be handled through a server-side API layer when required.

---

## License

No license has been specified for this project yet.
