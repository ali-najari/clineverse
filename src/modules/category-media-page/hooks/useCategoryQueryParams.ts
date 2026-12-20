"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { DEFAULT_SORT, MAX_TMDB_PAGES, SORT_OPTIONS } from "../constants";
import { CategorySortOption } from "../models";

const parsePage = (value: string | null): number => {
  const page = Number(value);

  if (!Number.isSafeInteger(page) || page < 1) return 1;

  // TMDB rejects any page above 500, so never let it reach the API.
  return Math.min(page, MAX_TMDB_PAGES);
};

const parseSort = (value: string | null): CategorySortOption =>
  SORT_OPTIONS.some((option) => option.value === value)
    ? (value as CategorySortOption)
    : DEFAULT_SORT;

const useCategoryQueryParams = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = parsePage(searchParams.get("page"));
  const sortBy = parseSort(searchParams.get("sort"));

  const buildUrl = useCallback(
    (updates: Record<string, string | null>) => {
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
    },
    [pathname, searchParams],
  );

  const changePage = useCallback(
    (nextPage: number) => {
      router.push(buildUrl({ page: nextPage === 1 ? null : String(nextPage) }));
    },
    [router, buildUrl],
  );

  const replacePage = useCallback(
    (nextPage: number) => {
      router.replace(
        buildUrl({ page: nextPage === 1 ? null : String(nextPage) }),
        { scroll: false },
      );
    },
    [router, buildUrl],
  );

  const changeSort = useCallback(
    (nextSort: CategorySortOption) => {
      if (nextSort === sortBy) return;

      router.push(
        buildUrl({
          sort: nextSort === DEFAULT_SORT ? null : nextSort,
          page: null,
        }),
      );
    },
    [router, buildUrl, sortBy],
  );

  return { page, sortBy, changePage, replacePage, changeSort };
};

export default useCategoryQueryParams;
