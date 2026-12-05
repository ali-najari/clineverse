export interface SearchResultBase {
  id: number;
  poster_path?: string | null;
  profile_path?: string | null;
  vote_average?: number;
}

export interface MovieSearchResult extends SearchResultBase {
  media_type: "movie";
  title?: string;
  release_date?: string;
}

export interface TVSearchResult extends SearchResultBase {
  media_type: "tv";
  name?: string;
  first_air_date?: string;
}

export interface PersonSearchResult extends SearchResultBase {
  media_type: "person";
  name?: string;
  known_for_department?: string;
}

export type SearchResult =
  | MovieSearchResult
  | TVSearchResult
  | PersonSearchResult;

/**
 * Raw result returned by TMDB search endpoints.
 * Filtered search endpoints don't necessarily include media_type.
 */
export interface SearchApiResult extends SearchResultBase {
  media_type?: "movie" | "tv" | "person";
  title?: string;
  name?: string;
  release_date?: string;
  first_air_date?: string;
  known_for_department?: string;
}

export interface SearchApiResponse {
  page: number;
  results: SearchApiResult[];
  total_pages: number;
  total_results: number;
}

export interface SearchPageResponse {
  page: number;
  results: SearchResult[];
  total_pages: number;
  total_results: number;
}

export type SearchFilter = "all" | "movie" | "tv" | "person";
