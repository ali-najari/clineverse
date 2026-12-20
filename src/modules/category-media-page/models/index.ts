import { MediaType } from "@/modules/category-page/models";

export interface CategoryMovie {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
}

export interface CategoryTvShow {
  id: number;
  name: string;
  poster_path: string | null;
  vote_average: number;
  first_air_date: string;
}

export type CategoryMediaItem = CategoryMovie | CategoryTvShow;

export interface CategoryMediaApiResponse {
  page: number;
  results: CategoryMediaItem[];
  total_pages: number;
  total_results: number;
}

export type CategorySortOption = "popularity" | "rating" | "newest";

export interface UseCategoryMediaProps {
  mediaType: MediaType;
  genreId: number;
  page: number;
  sortBy: CategorySortOption;
  enabled: boolean;
}

export interface NormalizedCategoryMedia {
  id: number;
  href: string;
  poster: string;
  title: string;
  rate: number;
  date: string;
}
