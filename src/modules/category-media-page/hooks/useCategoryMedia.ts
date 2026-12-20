import { API_ROUTES } from "@/shared/api";
import { useQueryApi } from "@/utils/services/useQueryApi";

import { MIN_VOTE_COUNT_FOR_RATING, TMDB_SORT_BY } from "../constants";
import { CategoryMediaApiResponse, UseCategoryMediaProps } from "../models";

const CATEGORY_MEDIA_QUERY_KEY = "category-media";

const useCategoryMedia = ({
  mediaType,
  genreId,
  page,
  sortBy,
  enabled,
}: UseCategoryMediaProps) => {
  const url =
    mediaType === "movies"
      ? API_ROUTES.get_discover_movies
      : API_ROUTES.get_discover_tv_shows;

  return useQueryApi<CategoryMediaApiResponse>({
    // Keep the key order in sync with `placeholderData` below.
    queryKey: [CATEGORY_MEDIA_QUERY_KEY, mediaType, genreId, sortBy, page],
    url,
    config: {
      params: {
        with_genres: genreId,
        page,
        include_adult: false,
        sort_by: TMDB_SORT_BY[sortBy][mediaType],
        ...(sortBy === "rating" && {
          "vote_count.gte": MIN_VOTE_COUNT_FOR_RATING,
        }),
      },
    },
    options: {
      enabled:
        enabled &&
        Number.isSafeInteger(genreId) &&
        genreId > 0 &&
        Number.isInteger(page) &&
        page > 0,

      placeholderData: (previousData, previousQuery) => {
        const previousKey = previousQuery?.queryKey;

        const isSameMediaType = previousKey?.[1] === mediaType;
        const isSameGenre = previousKey?.[2] === genreId;
        const isSameSort = previousKey?.[3] === sortBy;

        return isSameMediaType && isSameGenre && isSameSort
          ? previousData
          : undefined;
      },
    },
  });
};

export default useCategoryMedia;
