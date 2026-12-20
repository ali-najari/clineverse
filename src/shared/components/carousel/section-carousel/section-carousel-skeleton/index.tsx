import MediaCardSkeleton from "@/shared/components/cards/media-cards/media-cards-skeleton";

import carouselStyles from "../styles.module.scss";
import styles from "./styles.module.scss";

const DEFAULT_SKELETON_COUNT = 5;

interface SectionCarouselSkeletonProps {
  count?: number;
  label?: string;
  className?: string;
}

const SectionCarouselSkeleton = ({
  count = DEFAULT_SKELETON_COUNT,
  label = "Loading titles...",
  className = "",
}: SectionCarouselSkeletonProps) => {
  return (
    <div className={`${carouselStyles.carousel} ${className}`}>
      <span className={styles.srOnly} role="status">
        {label}
      </span>

      <div className={styles.clip} aria-hidden="true">
        <div className={carouselStyles.track}>
          {Array.from({ length: count }).map((_, index) => (
            <div key={index} className={carouselStyles.slide}>
              <MediaCardSkeleton />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionCarouselSkeleton;
