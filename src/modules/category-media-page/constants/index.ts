import { MediaType } from "@/modules/category-page/models";

import { CategorySortOption } from "../models";

export const MAX_TMDB_PAGES = 500;

export const MIN_VOTE_COUNT_FOR_RATING = 100;

export const DEFAULT_SORT: CategorySortOption = "popularity";

export const SORT_OPTIONS: { value: CategorySortOption; label: string }[] = [
  { value: "popularity", label: "Popularity" },
  { value: "rating", label: "Rating" },
  { value: "newest", label: "Release Date" },
];

export const TMDB_SORT_BY: Record<
  CategorySortOption,
  Record<MediaType, string>
> = {
  popularity: {
    movies: "popularity.desc",
    "tv-shows": "popularity.desc",
  },
  rating: {
    movies: "vote_average.desc",
    "tv-shows": "vote_average.desc",
  },
  newest: {
    movies: "primary_release_date.desc",
    "tv-shows": "first_air_date.desc",
  },
};
