export type SearchFilter = "all" | "movie" | "tv" | "person";

export interface SearchResult {
  id: number;
  media_type?: "movie" | "tv" | "person";

  title?: string;
  name?: string;

  poster_path?: string | null;
  profile_path?: string | null;

  vote_average?: number;

  release_date?: string;
  first_air_date?: string;

  known_for_department?: string;
}

export interface SearchPageResponse {
  page: number;
  results: SearchResult[];
  total_pages: number;
  total_results: number;
}
