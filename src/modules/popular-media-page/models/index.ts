import { TMDBMedia } from "@/modules/media-page/models";

export type PopularMediaType = "movie" | "tv";

export interface PopularMediaResponse {
  page: number;
  results: TMDBMedia[];
  total_pages: number;
  total_results: number;
}
