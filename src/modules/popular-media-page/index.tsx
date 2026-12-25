"use client";

import { useState } from "react";
import { FiTrendingUp } from "react-icons/fi";

import MediaCard from "@/shared/components/cards/media-cards";
import MediaGrid from "@/shared/components/media-grid";
import MediaGridSkeleton from "@/shared/components/media-grid/media-grid-skeleton";
import Pagination from "@/shared/components/pagination";

import { getImageUrl } from "@/utils/helpers/poster-path";

import useGetPopularMedia from "./hooks/useGetPopularMedia";

import { MAX_TMDB_PAGES, POPULAR_MEDIA_CONFIG } from "./constants";

import { PopularMediaType } from "./models";

import styles from "./styles.module.scss";

interface PopularMediaPageModuleProps {
  mediaType: PopularMediaType;
}

const PopularMediaPageModule = ({ mediaType }: PopularMediaPageModuleProps) => {
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, isError, refetch } = useGetPopularMedia({
    mediaType,
    page,
  });

  const handlePageChange = (nextPage: number) => {
    if (nextPage === page) return;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setPage(nextPage);
  };

  const config = POPULAR_MEDIA_CONFIG[mediaType];

  const isMovie = mediaType === "movie";

  const totalPages = Math.min(data?.total_pages ?? 1, MAX_TMDB_PAGES);

  return (
    <main className={styles.mainWrapper}>
      <section className={styles.pageIntro}>
        <div className={styles.introContent}>
          <span className={styles.eyebrow}>
            <FiTrendingUp />
            DISCOVER WHAT`S POPULAR
          </span>

          <h1>
            Popular <span>{isMovie ? "Movies" : "TV Shows"}.</span>
          </h1>

          <p>{config.description}</p>
        </div>
      </section>

      <section className={styles.resultsSection}>
        <div className={styles.resultsHeader}>
          <div>
            <span className={styles.sectionEyebrow}>MOST WATCHED</span>

            <h2>{config.title}</h2>
          </div>

          {data && (
            <span className={styles.resultsCount}>
              {data.total_results.toLocaleString()} Titles
            </span>
          )}
        </div>

        {isLoading && <MediaGridSkeleton label="Loading popular titles..." />}

        {isError && (
          <div className={styles.statusMessage}>
            <p>Something went wrong while loading popular titles.</p>

            <button type="button" onClick={() => refetch()}>
              Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && data?.results.length === 0 && (
          <div className={styles.statusMessage}>No popular titles found.</div>
        )}

        {!isLoading && !isError && data && data.results.length > 0 && (
          <>
            <div
              className={`${styles.gridWrapper} ${
                isFetching ? styles.isUpdating : ""
              }`}
              aria-busy={isFetching}
            >
              <MediaGrid>
                {data.results.map((media) => (
                  <MediaCard
                    key={media.id}
                    poster={getImageUrl(media.poster_path)}
                    title={media.title ?? media.name ?? "Untitled"}
                    rate={media.vote_average}
                    href={
                      isMovie
                        ? `/media/movies/${media.id}`
                        : `/media/tv/${media.id}`
                    }
                    date={media.release_date ?? media.first_air_date}
                  />
                ))}
              </MediaGrid>
            </div>

            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              ariaLabel="Popular media pagination"
            />
          </>
        )}
      </section>
    </main>
  );
};

export default PopularMediaPageModule;
