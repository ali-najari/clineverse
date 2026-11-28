"use client";

import { useQueryApi } from "@/utils/services/useQueryApi";
import { API_ROUTES } from "@/shared/api";
import { SearchMultiResponse } from "../models";

interface UseGlobalSearchProps {
  query: string;
  page?: number;
}

const useGlobalSearch = ({ query, page = 1 }: UseGlobalSearchProps) => {
  const normalizedQuery = query.trim();

  return useQueryApi<SearchMultiResponse>({
    queryKey: ["search-multi", normalizedQuery, page],
    url: API_ROUTES.get_search_multi,
    config: {
      params: {
        query: normalizedQuery,
        page,
        include_adult: false,
      },
    },
    options: {
      enabled: normalizedQuery.length >= 2,
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
    },
  });
};

export default useGlobalSearch;
