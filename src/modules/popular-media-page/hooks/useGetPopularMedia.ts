import { API_ROUTES } from "@/shared/api";
import { useQueryApi } from "@/utils/services/useQueryApi";

import { PopularMediaResponse, PopularMediaType } from "../models";
import { POPULAR_MEDIA_QUERY_KEY } from "../constants";

interface UseGetPopularMediaProps {
  mediaType: PopularMediaType;
  page?: number;
}

const useGetPopularMedia = ({
  mediaType,
  page = 1,
}: UseGetPopularMediaProps) => {
  const endpoint =
    mediaType === "movie"
      ? API_ROUTES.get_popular_movie
      : API_ROUTES.get_popular_tv;

  return useQueryApi<PopularMediaResponse>({
    queryKey: [POPULAR_MEDIA_QUERY_KEY, mediaType, page],
    url: `${endpoint}?page=${page}`,
    options: {
      staleTime: 1000 * 60 * 15,
      placeholderData: (previousData) => previousData,
    },
  });
};

export default useGetPopularMedia;
