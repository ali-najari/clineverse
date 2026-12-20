import { API_ROUTES } from "@/shared/api";
import { useQueryApi } from "@/utils/services/useQueryApi";

import { GenreResponse, MediaType } from "../models";

const GENRES_QUERY_KEY = "genres";

const useGenres = (mediaType: MediaType) => {
  const url =
    mediaType === "movies"
      ? API_ROUTES.get_movie_genres
      : API_ROUTES.get_tv_genres;

  return useQueryApi<GenreResponse>({
    queryKey: [GENRES_QUERY_KEY, mediaType],
    url,
    options: {
      staleTime: 1000 * 60 * 15,
    },
  });
};

export default useGenres;