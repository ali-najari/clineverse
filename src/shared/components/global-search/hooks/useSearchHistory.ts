"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "cineverse:search-history";
const MAX_HISTORY_ITEMS = 8;
const MIN_TERM_LENGTH = 2;

const readHistory = (): string[] => {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item): item is string => typeof item === "string")
      .slice(0, MAX_HISTORY_ITEMS);
  } catch {
    // Corrupted JSON or storage access blocked: behave as if history is empty
    return [];
  }
};

const writeHistory = (items: string[]) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage full or blocked (e.g. private mode): history just won't persist
  }
};

const useSearchHistory = () => {
  const [history, setHistory] = useState<string[]>([]);

  // Read after mount so the server and first client render match
  useEffect(() => {
    setHistory(readHistory());

    const handleStorage = (event: StorageEvent) => {
      // key === null means the whole storage was cleared
      if (event.key === STORAGE_KEY || event.key === null) {
        setHistory(readHistory());
      }
    };

    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const addToHistory = useCallback((term: string) => {
    const normalizedTerm = term.trim();

    if (normalizedTerm.length < MIN_TERM_LENGTH) return;

    const next = [
      normalizedTerm,
      ...readHistory().filter(
        (item) => item.toLowerCase() !== normalizedTerm.toLowerCase(),
      ),
    ].slice(0, MAX_HISTORY_ITEMS);

    writeHistory(next);
    setHistory(next);
  }, []);

  const removeFromHistory = useCallback((term: string) => {
    const next = readHistory().filter((item) => item !== term);

    writeHistory(next);
    setHistory(next);
  }, []);

  const clearHistory = useCallback(() => {
    writeHistory([]);
    setHistory([]);
  }, []);

  return { history, addToHistory, removeFromHistory, clearHistory };
};

export default useSearchHistory;
