import { useQueryApi } from "@/utils/services/useQueryApi";
import { API_ROUTES } from "@/shared/api";
import { SearchFilter, SearchPageResponse } from "../models";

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

  return useQueryApi<SearchPageResponse>({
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
    },
  });
};

export default useSearchPage;
