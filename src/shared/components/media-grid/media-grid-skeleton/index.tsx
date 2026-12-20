import MediaCardSkeleton from "@/shared/components/cards/media-cards/media-cards-skeleton";

import MediaGrid, { MediaGridColumns } from "..";

import styles from "./styles.module.scss";

const DEFAULT_SKELETON_COUNT = 20;

interface MediaGridSkeletonProps {
  count?: number;
  columns?: MediaGridColumns;
  label?: string;
}

const MediaGridSkeleton = ({
  count = DEFAULT_SKELETON_COUNT,
  columns,
  label = "Loading titles...",
}: MediaGridSkeletonProps) => {
  return (
    <>
      <span className={styles.srOnly} role="status">
        {label}
      </span>

      <MediaGrid columns={columns}>
        {Array.from({ length: count }).map((_, index) => (
          <MediaCardSkeleton key={index} />
        ))}
      </MediaGrid>
    </>
  );
};

export default MediaGridSkeleton;
