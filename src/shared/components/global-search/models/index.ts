export interface SearchBase {
  id: number;
  media_type: "movie" | "tv" | "person";
  popularity: number;
  poster_path?: string | null;
  profile_path?: string | null;
  vote_average?: number;
}

export interface MovieSearchResult extends SearchBase {
  media_type: "movie";
  title: string;
  original_title: string;
  release_date?: string;
  overview?: string;
}

export interface TVSearchResult extends SearchBase {
  media_type: "tv";
  name: string;
  original_name: string;
  first_air_date?: string;
  overview?: string;
}

export interface PersonSearchResult extends SearchBase {
  media_type: "person";
  name: string;
  known_for_department: string;
  known_for?: Array<MovieSearchResult | TVSearchResult>;
}

export type SearchMultiResult =
  | MovieSearchResult
  | TVSearchResult
  | PersonSearchResult;

export interface SearchMultiResponse {
  page: number;
  results: SearchMultiResult[];
  total_pages: number;
  total_results: number;
}
