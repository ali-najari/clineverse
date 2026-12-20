"use client";

import Link from "next/link";
import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import MediaCard from "@/shared/components/cards/media-cards";
import SectionCarousel from "@/shared/components/carousel/section-carousel";
import SectionCarouselSkeleton from "@/shared/components/carousel/section-carousel/section-carousel-skeleton";
import useSectionCarousel from "@/shared/components/carousel/section-carousel/hooks";
import { MediaSectionProps } from "../../models";
import styles from "./styles.module.scss";

const MediaSection = ({
  title,
  type,
  items,
  isLoading = false,
  viewAllUrl,
  viewAllLabel = "View All",
}: MediaSectionProps) => {
  const {
    scrollRef,
    trackRef,
    canScrollPrev,
    canScrollNext,
    scrollPrev,
    scrollNext,
  } = useSectionCarousel();

  if (!isLoading && !items.length) return null;

  return (
    <section className={styles.mainWrapper}>
      <div className={styles.sectionHeader}>
        <div className={styles.headerContent}>
          <span className={styles.sectionType}>{type.replace("-", " ")}</span>

          <h2 className={styles.sectionTitle}>{title}</h2>
        </div>

        {!isLoading && (
          <div className={styles.headerActions}>
            <span className={styles.itemCount}>{items.length} Titles</span>

            {items.length > 1 && (
              <div className={styles.carouselControls}>
                <button
                  type="button"
                  onClick={scrollPrev}
                  disabled={!canScrollPrev}
                  aria-label="Previous titles"
                  className={styles.controlButton}
                >
                  <FiChevronLeft />
                </button>

                <button
                  type="button"
                  onClick={scrollNext}
                  disabled={!canScrollNext}
                  aria-label="Next titles"
                  className={styles.controlButton}
                >
                  <FiChevronRight />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className={styles.sectionContent}>
        {isLoading ? (
          <SectionCarouselSkeleton
            label={`Loading ${title}...`}
            className={styles.sectionCarousel}
          />
        ) : (
          <SectionCarousel
            items={items}
            getKey={(item) => item.id}
            scrollRef={scrollRef}
            trackRef={trackRef}
            ariaLabel={title}
            className={styles.sectionCarousel}
            renderItem={(item) => (
              <MediaCard
                href={item.detailsUrl}
                poster={item.posterUrl}
                title={item.title}
                rate={item.voteAverage}
                date={item.releaseDate}
              />
            )}
          />
        )}
      </div>

      {viewAllUrl && (
        <div className={styles.viewAllWrapper}>
          <Link href={viewAllUrl} className={styles.viewAllLink}>
            <span>{viewAllLabel}</span>
            <FiArrowRight />
          </Link>
        </div>
      )}
    </section>
  );
};

export default MediaSection;
