import Skeleton from "@/shared/components/skeleton";
import styles from "./styles.module.scss";

const SearchPageSkeleton = () => {
  return (
    <div className={styles.skeleton}>
      <div className={styles.skeleton__header}>
        <Skeleton width={190} height={28} />
        <Skeleton width={240} height={16} />
      </div>

      <div className={styles.skeleton__filters}>
        {[75, 100, 110, 90].map((width, index) => (
          <Skeleton key={index} width={width} height={38} borderRadius={12} />
        ))}
      </div>

      <div className={styles.skeleton__grid}>
        {Array.from({ length: 20 }).map((_, index) => (
          <div className={styles.skeleton__card} key={index}>
            <div className={styles.skeleton__poster}>
              <Skeleton width="100%" aspectRatio="2 / 3" borderRadius={0} />

              <Skeleton
                className={styles.skeleton__rating}
                width={48}
                height={24}
                borderRadius={7}
              />
            </div>

            <div className={styles.skeleton__info}>
              <Skeleton width="85%" height={16} />
              <Skeleton width="40%" height={13} />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.skeleton__pagination}>
        {[34, 34, 34, 34, 34].map((size, index) => (
          <Skeleton key={index} width={size} height={34} borderRadius={9} />
        ))}
      </div>
    </div>
  );
};

export default SearchPageSkeleton;
