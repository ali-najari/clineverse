"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import SearchInput from "./components/search-input";
import SearchFilters from "./components/search-filter";
import SearchResults from "./components/search-results";
import SearchPageSkeleton from "./components/search-page-skeleton";

import useSearchPage from "./hooks/useSearchPage";
import { SearchFilter } from "./models";

import styles from "./styles.module.scss";
import useDebounce from "@/utils/services/useDecounce/useDebounce";
import Pagination from "@/shared/components/pagination";

const MIN_SEARCH_LENGTH = 2;
const SEARCH_DEBOUNCE = 500;

const FILTERS: SearchFilter[] = ["all", "movie", "tv", "person"];

const parseFilter = (value: string | null): SearchFilter =>
  FILTERS.includes(value as SearchFilter) ? (value as SearchFilter) : "all";

const parsePage = (value: string | null): number => {
  const page = Number(value);

  return Number.isInteger(page) && page >= 1 ? page : 1;
};

const SearchPageModule = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlQuery = searchParams.get("query") ?? "";
  const activeFilter = parseFilter(searchParams.get("type"));
  const urlPage = parsePage(searchParams.get("page"));

  const [searchTerm, setSearchTerm] = useState(urlQuery);

  // The last query value this component wrote to (or read from) the URL.
  // Used to tell our own URL updates apart from external ones (back/forward, header search).
  const lastWrittenQuery = useRef(urlQuery);

  const debouncedQuery = useDebounce(searchTerm.trim(), SEARCH_DEBOUNCE);

  // While the typed query hasn't reached the URL yet, ignore the old page number
  const isQueryInUrl = debouncedQuery === urlQuery.trim();
  const page = isQueryInUrl ? urlPage : 1;

  const buildUrl = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    const queryString = params.toString();

    return queryString ? `${pathname}?${queryString}` : pathname;
  };

  useEffect(() => {
    if (urlQuery === lastWrittenQuery.current) return;

    lastWrittenQuery.current = urlQuery;
    setSearchTerm(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (debouncedQuery === lastWrittenQuery.current.trim()) return;

    lastWrittenQuery.current = debouncedQuery;

    router.replace(buildUrl({ query: debouncedQuery, page: null }), {
      scroll: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  const { data, isPending, isError, isPlaceholderData } = useSearchPage({
    query: debouncedQuery,
    filter: activeFilter,
    page,
  });

  const handleFilterChange = (filter: SearchFilter) => {
    if (filter === activeFilter) return;

    router.push(
      buildUrl({ type: filter === "all" ? null : filter, page: null }),
      { scroll: false },
    );
  };

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > (data?.total_pages ?? 1)) {
      return;
    }

    router.push(buildUrl({ page: nextPage === 1 ? null : String(nextPage) }));
  };

  const hasValidQuery = searchTerm.trim().length >= MIN_SEARCH_LENGTH;

  const isWaitingForDebounce = searchTerm.trim() !== debouncedQuery;

  // Skeleton only when there is nothing to show yet (first load or a new search term)
  const shouldShowLoading =
    hasValidQuery && (isWaitingForDebounce || isPending);

  return (
    <main className={styles.searchPage}>
      <SearchInput value={searchTerm} onChange={setSearchTerm} />

      {!hasValidQuery ? (
        <div className={styles.searchPage__initial}>
          <h1>Discover Something New</h1>
          <p>Search for your favorite movies, TV shows, and people.</p>
        </div>
      ) : shouldShowLoading ? (
        <SearchPageSkeleton />
      ) : isError ? (
        <div className={styles.searchPage__message}>
          <h2>Something went wrong</h2>
          <p>We couldn&apos;t complete your search. Please try again.</p>
        </div>
      ) : (
        <>
          <div className={styles.searchPage__header}>
            <h1>Search Results</h1>
            <p>
              Results for <strong>{debouncedQuery}</strong>
            </p>
          </div>

          <SearchFilters
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
            totalResults={data?.total_results ?? 0}
          />

          <div
            className={`${styles.searchPage__content} ${
              isPlaceholderData ? styles["searchPage__content--loading"] : ""
            }`}
            aria-busy={isPlaceholderData}
          >
            <SearchResults results={data?.results ?? []} />

            <Pagination
              currentPage={page}
              totalPages={data?.total_pages ?? 0}
              onPageChange={handlePageChange}
              ariaLabel="Search results pagination"
            />
          </div>
        </>
      )}
    </main>
  );
};

export default SearchPageModule;
