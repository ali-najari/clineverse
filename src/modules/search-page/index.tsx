"use client";

import { useEffect, useState } from "react";

import SearchInput from "./components/search-input";
import SearchFilters from "./components/search-filter";
import SearchResults from "./components/search-results";
import SearchPagination from "./components/search-pagination";
import SearchPageSkeleton from "./components/search-page-skeleton";

import useSearchPage from "./hooks/useSearchPage";
import { SearchFilter } from "./models";

import styles from "./styles.module.scss";

const MIN_SEARCH_LENGTH = 2;
const SEARCH_DEBOUNCE = 500;

const SearchPageModule = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const [activeFilter, setActiveFilter] = useState<SearchFilter>("all");

  const [page, setPage] = useState(1);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedQuery(searchTerm.trim());
    }, SEARCH_DEBOUNCE);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, activeFilter]);

  const { data, isPending, isError } = useSearchPage({
    query: debouncedQuery,
    filter: activeFilter,
    page,
  });

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleFilterChange = (filter: SearchFilter) => {
    if (filter === activeFilter) return;

    setActiveFilter(filter);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > (data?.total_pages ?? 1)) {
      return;
    }

    setPage(nextPage);
  };

  const hasValidQuery = searchTerm.trim().length >= MIN_SEARCH_LENGTH;

  const isWaitingForDebounce = searchTerm.trim() !== debouncedQuery;

  const shouldShowLoading =
    hasValidQuery && (isWaitingForDebounce || isPending);

  return (
    <main className={styles.searchPage}>
      <SearchInput value={searchTerm} onChange={handleSearchChange} />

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

          <SearchResults results={data?.results ?? []} filter={activeFilter} />

          <SearchPagination
            currentPage={page}
            totalPages={data?.total_pages ?? 0}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </main>
  );
};

export default SearchPageModule;