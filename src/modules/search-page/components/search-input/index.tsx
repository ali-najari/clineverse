"use client";

import { FiSearch, FiX } from "react-icons/fi";
import styles from "./styles.module.scss";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchInput = ({ value, onChange }: SearchInputProps) => {
  return (
    <div className={styles.searchInput}>
      <FiSearch className={styles.searchInput__icon} />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search movies, TV shows, people..."
        aria-label="Search movies, TV shows, and people"
      />

      {value && (
        <button
          type="button"
          className={styles.searchInput__clear}
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <FiX />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
