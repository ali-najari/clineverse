import type { MouseEvent } from "react";
import { FiClock, FiX } from "react-icons/fi";

import styles from "./styles.module.scss";

interface SearchHistoryProps {
  items: string[];
  activeIndex: number;
  listboxId: string;
  getOptionId: (index: number) => string;
  onHover: (index: number) => void;
  onSelect: (term: string) => void;
  onRemove: (term: string) => void;
  onClear: () => void;
}

const keepInputFocus = (event: MouseEvent) => event.preventDefault();

const SearchHistory = ({
  items,
  activeIndex,
  listboxId,
  getOptionId,
  onHover,
  onSelect,
  onRemove,
  onClear,
}: SearchHistoryProps) => {
  return (
    <div className={styles.history}>
      <div className={styles.history__header}>
        <span className={styles.history__title}>Recent searches</span>

        <button
          type="button"
          className={styles.history__clearAll}
          onMouseDown={keepInputFocus}
          onClick={onClear}
        >
          Clear all
        </button>
      </div>

      <div
        id={listboxId}
        role="listbox"
        aria-label="Recent searches"
        className={styles.history__list}
      >
        {items.map((term, index) => (
          <div
            key={term}
            id={getOptionId(index)}
            role="option"
            aria-selected={index === activeIndex}
            className={`${styles.history__item} ${
              index === activeIndex ? styles["history__item--active"] : ""
            }`}
            onMouseEnter={() => onHover(index)}
            onClick={() => onSelect(term)}
          >
            <FiClock className={styles.history__icon} aria-hidden="true" />

            <span className={styles.history__term}>{term}</span>

            <button
              type="button"
              tabIndex={-1}
              className={styles.history__remove}
              aria-label={`Remove ${term} from recent searches`}
              onMouseDown={keepInputFocus}
              onClick={(event) => {
                event.stopPropagation();
                onRemove(term);
              }}
            >
              <FiX />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;
