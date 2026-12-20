import { ReactNode } from "react";

import styles from "./styles.module.scss";

export type MediaGridColumns = 5 | 6;

interface MediaGridProps {
  children: ReactNode;
  columns?: MediaGridColumns;
  isLoading?: boolean;
  className?: string;
}

const MediaGrid = ({
  children,
  columns = 6,
  isLoading = false,
  className,
}: MediaGridProps) => {
  const classNames = [
    styles.grid,
    styles[`columns${columns}`],
    isLoading && styles.loading,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classNames} aria-busy={isLoading}>
      {children}
    </div>
  );
};

export default MediaGrid;
