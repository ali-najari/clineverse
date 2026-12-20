import Skeleton from "@/shared/components/skeleton";
import MediaGridSkeleton from "@/shared/components/media-grid/media-grid-skeleton";

import styles from "./styles.module.scss";

const FILTER_SKELETON_WIDTHS = [75, 100, 110, 90];
const PAGINATION_SKELETON_COUNT = 5;

const SearchPageSkeleton = () => {
  return (
    <div className={styles.skeleton}>
      <div className={styles.skeleton__header} aria-hidden="true">
        <Skeleton decorative width={190} height={28} />
        <Skeleton decorative width={240} height={16} />
      </div>

      <div className={styles.skeleton__filters} aria-hidden="true">
        {FILTER_SKELETON_WIDTHS.map((width, index) => (
          <Skeleton
            decorative
            key={index}
            width={width}
            height={38}
            borderRadius={12}
          />
        ))}
      </div>

      <MediaGridSkeleton count={20} label="Searching..." />

      <div className={styles.skeleton__pagination} aria-hidden="true">
        {Array.from({ length: PAGINATION_SKELETON_COUNT }).map((_, index) => (
          <Skeleton
            decorative
            key={index}
            width={34}
            height={34}
            borderRadius={9}
          />
        ))}
      </div>
    </div>
  );
};

export default SearchPageSkeleton;
