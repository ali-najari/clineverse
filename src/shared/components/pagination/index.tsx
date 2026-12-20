import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import styles from "./styles.module.scss";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  ariaLabel = "Pagination",
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);

  const visiblePages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index,
  );

  const firstVisible = visiblePages[0];
  const lastVisible = visiblePages[visiblePages.length - 1];

  return (
    <nav className={styles.pagination} aria-label={ariaLabel}>
      <button
        type="button"
        className={styles.pagination__arrow}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        <FiChevronLeft />
      </button>

      {firstVisible > 1 && (
        <>
          <button
            type="button"
            className={styles.pagination__page}
            onClick={() => onPageChange(1)}
            aria-label="Page 1"
          >
            1
          </button>

          {firstVisible > 2 && (
            <span className={styles.pagination__dots} aria-hidden="true">
              ...
            </span>
          )}
        </>
      )}

      {visiblePages.map((pageNumber) => {
        const isActive = currentPage === pageNumber;

        return (
          <button
            key={pageNumber}
            type="button"
            className={`${styles.pagination__page} ${
              isActive ? styles["pagination__page--active"] : ""
            }`}
            onClick={() => onPageChange(pageNumber)}
            aria-label={`Page ${pageNumber}`}
            aria-current={isActive ? "page" : undefined}
          >
            {pageNumber}
          </button>
        );
      })}

      {lastVisible < totalPages && (
        <>
          {lastVisible < totalPages - 1 && (
            <span className={styles.pagination__dots} aria-hidden="true">
              ...
            </span>
          )}

          <button
            type="button"
            className={styles.pagination__page}
            onClick={() => onPageChange(totalPages)}
            aria-label={`Page ${totalPages}`}
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        type="button"
        className={styles.pagination__arrow}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        <FiChevronRight />
      </button>
    </nav>
  );
};

export default Pagination;
