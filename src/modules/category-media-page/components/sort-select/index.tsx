import { SORT_OPTIONS } from "../../constants";
import { CategorySortOption } from "../../models";

import styles from "./styles.module.scss";

interface SortSelectProps {
  value: CategorySortOption;
  onChange: (value: CategorySortOption) => void;
}

const SortSelect = ({ value, onChange }: SortSelectProps) => {
  return (
    <label className={styles.sortControl}>
      <span className={styles.sortControl__label}>Sort by</span>

      <select
        className={styles.sortControl__select}
        value={value}
        onChange={(event) => onChange(event.target.value as CategorySortOption)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

export default SortSelect;
