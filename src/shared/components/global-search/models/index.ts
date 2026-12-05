export interface SearchMultiBase {
  id: number;
  media_type: "movie" | "tv" | "person";
  popularity: number;
  poster_path?: string | null;
  profile_path?: string | null;
  vote_average?: number;
}

export interface MovieMultiResult extends SearchMultiBase {
  media_type: "movie";
  title: string;
  original_title: string;
  release_date?: string;
  overview?: string;
}

export interface TVMultiResult extends SearchMultiBase {
  media_type: "tv";
  name: string;
  original_name: string;
  first_air_date?: string;
  overview?: string;
}

export interface PersonMultiResult extends SearchMultiBase {
  media_type: "person";
  name: string;
  known_for_department: string;
  known_for?: Array<MovieMultiResult | TVMultiResult>;
}

export type SearchMultiResult =
  | MovieMultiResult
  | TVMultiResult
  | PersonMultiResult;

export interface SearchMultiResponse {
  page: number;
  results: SearchMultiResult[];
  total_pages: number;
  total_results: number;
}
