import { useQueryApi } from "@/utils/services/useQueryApi";
import { API_ROUTES } from "@/shared/api";

import { SearchApiResponse, SearchFilter, SearchPageResponse } from "../models";
import { normalizeSearchResponse } from "./normalize-search-response";

interface UseSearchPageProps {
  query: string;
  filter: SearchFilter;
  page: number;
}

const SEARCH_ENDPOINTS: Record<SearchFilter, string> = {
  all: API_ROUTES.get_search_multi,
  movie: API_ROUTES.get_search_movie,
  tv: API_ROUTES.get_search_tv,
  person: API_ROUTES.get_search_person,
};

const useSearchPage = ({ query, filter, page }: UseSearchPageProps) => {
  const normalizedQuery = query.trim();

  return useQueryApi<SearchApiResponse, SearchPageResponse>({
    queryKey: ["search-page", normalizedQuery, filter, page],
    url: SEARCH_ENDPOINTS[filter],
    config: {
      params: {
        query: normalizedQuery,
        page,
        include_adult: false,
      },
    },
    options: {
      enabled: normalizedQuery.length >= 2,
      select: (response) => normalizeSearchResponse(response, filter),
      placeholderData: (previousData, previousQuery) => {
        const previousKey = previousQuery?.queryKey;

        const isSameQuery = previousKey?.[1] === normalizedQuery;
        const isCompatibleFilter =
          previousKey?.[2] === filter || previousKey?.[2] === "all";

        return isSameQuery && isCompatibleFilter ? previousData : undefined;
      },
    },
  });
};

export default useSearchPage;
