import {
  SearchApiResponse,
  SearchApiResult,
  SearchFilter,
  SearchPageResponse,
  SearchResult,
} from "../models";

export const isSearchResult = (
  result: SearchApiResult,
): result is SearchResult => {
  return (
    result.media_type === "movie" ||
    result.media_type === "tv" ||
    result.media_type === "person"
  );
};

const toSearchResult = (
  result: SearchApiResult,
  fallback: Exclude<SearchFilter, "all">,
): SearchResult =>
  ({
    ...result,
    media_type: result.media_type ?? fallback,
  }) as SearchResult;

export const normalizeSearchResponse = (
  response: SearchApiResponse,
  filter: SearchFilter,
): SearchPageResponse => {
  const results =
    filter === "all"
      ? response.results.filter(isSearchResult)
      : response.results.map((result) => toSearchResult(result, filter));

  return {
    ...response,
    results,
  };
};
