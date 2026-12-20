import Skeleton from "@/shared/components/skeleton";

import pageStyles from "../../styles.module.scss";
import styles from "./styles.module.scss";

const DEFAULT_SKELETON_COUNT = 18;

interface CategoryPageSkeletonProps {
  count?: number;
}

const CategoryPageSkeleton = ({
  count = DEFAULT_SKELETON_COUNT,
}: CategoryPageSkeletonProps) => {
  return (
    <>
      <span className={styles.srOnly} role="status">
        Loading genres...
      </span>

      {/* Same grid class as the real list, so columns and gaps always match. */}
      <div className={pageStyles.categoryGrid} aria-hidden="true">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.content}>
              <Skeleton decorative width={90} height={12} borderRadius="4px" />

              <Skeleton
                decorative
                width="min(180px, 100%)"
                height={30}
                borderRadius="6px"
              />

              <div className={styles.explore}>
                <Skeleton
                  decorative
                  width={110}
                  height={14}
                  borderRadius="4px"
                />
              </div>
            </div>

            <div className={styles.iconWrapper}>
              <Skeleton
                decorative
                width="85%"
                height="85%"
                borderRadius="50%"
              />
            </div>

            <div className={styles.decoration} />
          </div>
        ))}
      </div>
    </>
  );
};

export default CategoryPageSkeleton;
