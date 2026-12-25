"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import SearchInput from "./components/search-input";
import SearchFilters from "./components/search-filter";
import SearchResults from "./components/search-results";
import SearchPageSkeleton from "./components/search-page-skeleton";

import useSearchPage from "./hooks/useSearchPage";
import useDebounce from "@/utils/services/useDecounce/useDebounce";
import Pagination from "@/shared/components/pagination";

import CategoryCards from "@/shared/components/cards/category-cards";
import CategoryTypeSwitch from "@/modules/category-page/components/type-switch";
import CategoryPageSkeleton from "@/modules/category-page/components/category-page-skeleton";

import useGenres from "@/modules/category-page/hooks/useGenres";
import {
  DEFAULT_MEDIA_TYPE,
  MEDIA_GENRE_EYEBROW,
  getGenreConfig,
} from "@/modules/category-page/constants";

import { Genre, MediaType } from "@/modules/category-page/models";
import { SearchFilter } from "./models";

import styles from "./styles.module.scss";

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
  const [mediaType, setMediaType] = useState<MediaType>(DEFAULT_MEDIA_TYPE);

  const lastWrittenQuery = useRef(urlQuery);

  const debouncedQuery = useDebounce(searchTerm.trim(), SEARCH_DEBOUNCE);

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

  const {
    data: genresData,
    isPending: isGenresPending,
    isError: isGenresError,
  } = useGenres(mediaType);

  const genres = genresData?.genres ?? [];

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

  const getGenreLink = (genre: Genre) => `/category/${mediaType}/${genre.id}`;

  const hasValidQuery = searchTerm.trim().length >= MIN_SEARCH_LENGTH;
  const isWaitingForDebounce = searchTerm.trim() !== debouncedQuery;

  const shouldShowLoading =
    hasValidQuery && (isWaitingForDebounce || isPending);

  return (
    <main className={styles.searchPage}>
      <SearchInput value={searchTerm} onChange={setSearchTerm} />

      {!hasValidQuery ? (
        <section className={styles.searchPage__categories}>
          <div className={styles.searchPage__categoriesHeader}>
            <div className={styles.searchPage__heading}>
              <span className={styles.searchPage__eyebrow}>
                EXPLORE CONTENT
              </span>

              <h1>Browse Categories</h1>

              <p>Discover movies and TV shows by your favorite genres.</p>
            </div>

            <CategoryTypeSwitch value={mediaType} onChange={setMediaType} />
          </div>

          {isGenresPending && <CategoryPageSkeleton />}

          {isGenresError && (
            <div className={styles.searchPage__message}>
              <h2>Something went wrong</h2>
              <p>Failed to load genres. Please try again.</p>
            </div>
          )}

          {!isGenresPending && !isGenresError && (
            <div className={styles.searchPage__categoryGrid}>
              {genres.map((genre) => {
                const { icon, color } = getGenreConfig(genre.id);

                return (
                  <CategoryCards
                    key={genre.id}
                    title={genre.name}
                    link={getGenreLink(genre)}
                    icon={icon}
                    eyebrow={MEDIA_GENRE_EYEBROW[mediaType]}
                    accent={mediaType === "movies" ? "primary" : "secondary"}
                    accentColor={color}
                  />
                );
              })}
            </div>
          )}
        </section>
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
