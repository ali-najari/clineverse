import { SearchFilter } from "../../models";
import styles from "./styles.module.scss";

interface SearchFiltersProps {
  activeFilter: SearchFilter;
  onFilterChange: (filter: SearchFilter) => void;
  totalResults: number;
}

const filters: { label: string; value: SearchFilter }[] = [
  { label: "All", value: "all" },
  { label: "Movies", value: "movie" },
  { label: "TV Shows", value: "tv" },
  { label: "People", value: "person" },
];

const SearchFilters = ({
  activeFilter,
  onFilterChange,
  totalResults,
}: SearchFiltersProps) => {
  return (
    <div className={styles.filters}>
      <div className={styles.filters__list}>
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={`${styles.filters__item} ${
              activeFilter === filter.value
                ? styles["filters__item--active"]
                : ""
            }`}
            onClick={() => onFilterChange(filter.value)}
            aria-pressed={activeFilter === filter.value}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <span className={styles.filters__count}>
        {totalResults.toLocaleString()} results
      </span>
    </div>
  );
};

export default SearchFilters;
