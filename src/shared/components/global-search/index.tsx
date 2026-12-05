"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { FiSearch, FiX } from "react-icons/fi";
import Link from "next/link";

import useDebounce from "@/utils/services/useDecounce/useDebounce";
import useGlobalSearch from "./hooks/useGlobalSearch";
import useSearchHistory from "./hooks/useSearchHistory";
import SearchResultItem, { getSearchResultHref } from "./components";
import SearchHistory from "./components/search-history";

import styles from "./styles.module.scss";

const LISTBOX_ID = "global-search-listbox";
const MAX_VISIBLE_RESULTS = 6;
const MIN_SEARCH_LENGTH = 2;

const getOptionId = (index: number) => `global-search-option-${index}`;

const GlobalSearch = () => {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();

  const { history, addToHistory, removeFromHistory, clearHistory } =
    useSearchHistory();

  const debouncedSearch = useDebounce(search, 400);

  const normalizedSearch = search.trim();
  const normalizedDebouncedSearch = debouncedSearch.trim();

  const isSynchronized = normalizedSearch === normalizedDebouncedSearch;

  // Empty input -> show recent searches instead of results
  const isHistoryMode = normalizedSearch.length === 0;

  const shouldShowDropdown =
    isOpen &&
    (normalizedSearch.length >= MIN_SEARCH_LENGTH ||
      (isHistoryMode && history.length > 0));

  const shouldShowHistory = shouldShowDropdown && isHistoryMode;

  const { data, isFetching, isError } = useGlobalSearch({
    query: normalizedDebouncedSearch,
  });

  const visibleResults = (data?.results ?? []).slice(0, MAX_VISIBLE_RESULTS);

  const hasVisibleResults =
    shouldShowDropdown &&
    !isHistoryMode &&
    isSynchronized &&
    !isError &&
    visibleResults.length > 0;

  // Number of keyboard-selectable options in whichever list is showing
  const optionCount = shouldShowHistory
    ? history.length
    : hasVisibleResults
      ? visibleResults.length
      : 0;

  const activeOptionIndex =
    optionCount > 0 && activeIndex < optionCount ? activeIndex : -1;

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  // Keep the active option visible inside the scrollable dropdown
  useEffect(() => {
    if (activeOptionIndex < 0) return;

    document
      .getElementById(getOptionId(activeOptionIndex))
      ?.scrollIntoView({ block: "nearest" });
  }, [activeOptionIndex]);

  const closeDropdown = () => {
    setIsOpen(false);
    setActiveIndex(-1);
  };

  // Save to history and navigate to the full search page
  const submitSearch = (term: string) => {
    const normalizedTerm = term.trim();

    if (normalizedTerm.length < MIN_SEARCH_LENGTH) return;

    addToHistory(normalizedTerm);
    setSearch(normalizedTerm);
    closeDropdown();

    router.push(`/search?query=${encodeURIComponent(normalizedTerm)}`);
  };

  // A result was picked (mouse): remember what the user typed
  const handleResultSelect = () => {
    addToHistory(normalizedSearch);
    closeDropdown();
  };

  // Clear input (and show recent searches again, since the input is focused)
  const handleClearSearch = () => {
    setSearch("");
    setActiveIndex(-1);
    setIsOpen(true);
    inputRef.current?.focus();
  };

  const handleClearHistory = () => {
    clearHistory();
    setActiveIndex(-1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();

        if (!isOpen) {
          setIsOpen(true);
          return;
        }

        if (optionCount === 0) return;

        setActiveIndex((activeOptionIndex + 1) % optionCount);
        break;
      }

      case "ArrowUp": {
        event.preventDefault();

        if (optionCount === 0) return;

        setActiveIndex(
          activeOptionIndex <= 0 ? optionCount - 1 : activeOptionIndex - 1,
        );
        break;
      }

      case "Enter": {
        event.preventDefault();

        if (activeOptionIndex >= 0) {
          if (shouldShowHistory) {
            submitSearch(history[activeOptionIndex]);
            return;
          }

          const activeResult = visibleResults[activeOptionIndex];

          if (activeResult) {
            addToHistory(normalizedSearch);
            closeDropdown();
            router.push(getSearchResultHref(activeResult));
            return;
          }
        }

        submitSearch(normalizedSearch);
        break;
      }

      case "Delete": {
        // Remove the highlighted recent search (input is empty here, so no text is lost)
        if (shouldShowHistory && activeOptionIndex >= 0) {
          event.preventDefault();

          removeFromHistory(history[activeOptionIndex]);
          setActiveIndex(Math.min(activeOptionIndex, history.length - 2));
        }
        break;
      }

      case "Escape": {
        closeDropdown();
        break;
      }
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
          setActiveIndex(-1);
        }}
        onFocus={() => {
          setIsOpen(true);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        placeholder="Search movies, series, people..."
        aria-label="Search movies, series and people"
        aria-expanded={shouldShowDropdown}
        aria-controls={optionCount > 0 ? LISTBOX_ID : undefined}
        aria-activedescendant={
          activeOptionIndex >= 0 ? getOptionId(activeOptionIndex) : undefined
        }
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
        <div className={styles.search__dropdown}>
          {shouldShowHistory ? (
            <SearchHistory
              items={history}
              activeIndex={activeOptionIndex}
              listboxId={LISTBOX_ID}
              getOptionId={getOptionId}
              onHover={setActiveIndex}
              onSelect={submitSearch}
              onRemove={removeFromHistory}
              onClear={handleClearHistory}
            />
          ) : (
            <>
              {!isSynchronized && <p>Updating search...</p>}

              {isSynchronized && isFetching && !data && <p>Searching...</p>}

              {isSynchronized && isError && <p>Something went wrong.</p>}

              {isSynchronized &&
                !isFetching &&
                !isError &&
                visibleResults.length === 0 && <p>No results found.</p>}

              {hasVisibleResults && (
                <>
                  <div
                    id={LISTBOX_ID}
                    role="listbox"
                    aria-label="Search suggestions"
                    className={styles.search__results}
                  >
                    {visibleResults.map((result, index) => (
                      <SearchResultItem
                        key={`${result.media_type}-${result.id}`}
                        id={getOptionId(index)}
                        result={result}
                        query={normalizedDebouncedSearch}
                        isActive={index === activeOptionIndex}
                        onHover={() => setActiveIndex(index)}
                        onSelect={handleResultSelect}
                      />
                    ))}
                  </div>

                  <Link
                    href={`/search?query=${encodeURIComponent(normalizedSearch)}`}
                    className={styles.search__viewAll}
                    onClick={handleResultSelect}
                  >
                    View all results
                  </Link>
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;
