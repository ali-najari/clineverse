import { MediaType } from "../../models";

import styles from "./styles.module.scss";

interface CategoryTypeSwitchProps {
  value: MediaType;
  onChange: (value: MediaType) => void;
}

const CategoryTypeSwitch = ({ value, onChange }: CategoryTypeSwitchProps) => {
  return (
    <div className={styles.switchWrapper}>
      <button
        type="button"
        className={`${styles.switchButton} ${
          value === "movies" ? styles.active : ""
        }`}
        onClick={() => onChange("movies")}
        aria-pressed={value === "movies"}
      >
        Movies
      </button>

      <button
        type="button"
        className={`${styles.switchButton} ${
          value === "tv-shows" ? styles.active : ""
        }`}
        onClick={() => onChange("tv-shows")}
        aria-pressed={value === "tv-shows"}
      >
        TV Shows
      </button>
    </div>
  );
};

export default CategoryTypeSwitch;
