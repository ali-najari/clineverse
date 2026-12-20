import React, { useMemo } from "react";
import styles from "./styles.module.scss";

interface SkeletonProps {
  children?: React.ReactNode;
  width?: string | number;
  height?: string | number;
  minWidth?: string | number;
  borderRadius?: string | number;
  className?: string;
  animated?: boolean;
  aspectRatio?: string;
  decorative?: boolean;
}

const toCssSize = (value?: string | number): string | undefined =>
  typeof value === "number" ? `${value}px` : value;

const Skeleton: React.FC<SkeletonProps> = ({
  children,
  width = "100%",
  height = "100%",
  minWidth,
  borderRadius = "8px",
  className = "",
  animated = true,
  aspectRatio,
  decorative = false,
}) => {
  const style = useMemo(
    () => ({
      width: toCssSize(width),
      height: toCssSize(height),
      minWidth: toCssSize(minWidth),
      borderRadius: toCssSize(borderRadius),
      aspectRatio: aspectRatio ? String(aspectRatio) : undefined,
    }),
    [width, height, minWidth, borderRadius, aspectRatio],
  );

  const accessibilityProps = decorative
    ? { "aria-hidden": true }
    : {
        role: "status",
        "aria-label": "Loading content",
        "aria-busy": true,
      };

  return (
    <div
      className={`${styles.skeleton} ${animated ? styles.animated : ""} ${className}`}
      style={style}
      {...accessibilityProps}
    >
      {children}
    </div>
  );
};

export default Skeleton;