"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { FiSearch, FiX } from "react-icons/fi";
import Link from "next/link";

import useDebounce from "./hooks/useDebounce";
import useGlobalSearch from "./hooks/useGlobalSearch";
import SearchResultItem from "./Components";

import styles from "./styles.module.scss";

const GlobalSearch = () => {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();

  const debouncedSearch = useDebounce(search, 400);

  const normalizedSearch = search.trim();
  const normalizedDebouncedSearch = debouncedSearch.trim();

  const isSynchronized = normalizedSearch === normalizedDebouncedSearch;

  const shouldShowDropdown = isOpen && normalizedSearch.length >= 2;

  const { data, isFetching, isError } = useGlobalSearch({
    query: normalizedDebouncedSearch,
  });

  const results = data?.results ?? [];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  // Navigate to full search page
  const handleSearchSubmit = () => {
    if (normalizedSearch.length < 2) return;

    setIsOpen(false);

    router.push(`/search?query=${encodeURIComponent(normalizedSearch)}`);
  };

  // Clear input
  const handleClearSearch = () => {
    setSearch("");
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSearchSubmit();
    }

    if (event.key === "Escape") {
      setIsOpen(false);
    }
  };
  return (
    <div ref={searchRef} className={styles.search}>
      <FiSearch className={styles.search__icon} />

      <input
        ref={inputRef}
        type="text"
        role="combobox"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder="Search movies, series, people..."
        aria-label="Search movies, series and people"
        aria-expanded={shouldShowDropdown}
        aria-controls="global-search-dropdown"
        aria-autocomplete="list"
        autoComplete="off"
      />
      {search.length > 0 && (
        <button
          type="button"
          className={styles.search__clear}
          onClick={handleClearSearch}
          aria-label="Clear search"
        >
          <FiX />
        </button>
      )}

      {shouldShowDropdown && (
        <div id="global-search-dropdown" role="listbox" className={styles.search__dropdown}>
          {!isSynchronized && <p>Updating search...</p>}

          {isSynchronized && isFetching && !data && <p>Searching...</p>}

          {isSynchronized && isError && <p>Something went wrong.</p>}

          {isSynchronized &&
            !isFetching &&
            !isError &&
            results.length === 0 && <p>No results found.</p>}

          {isSynchronized && !isError && results.length > 0 && (
            <>
              <div className={styles.search__results}>
                {results.slice(0, 6).map((result) => (
                  <SearchResultItem
                    key={`${result.media_type}-${result.id}`}
                    result={result}
                  />
                ))}
              </div>

              <Link
                href={`/search?query=${encodeURIComponent(normalizedSearch)}`}
                className={styles.search__viewAll}
                onClick={() => setIsOpen(false)}
              >
                View all results
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;
