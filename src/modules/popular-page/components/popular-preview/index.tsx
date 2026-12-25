"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

import MediaCard from "@/shared/components/cards/media-cards";
import MediaGrid from "@/shared/components/media-grid";
import MediaGridSkeleton from "@/shared/components/media-grid/media-grid-skeleton";

import { getImageUrl } from "@/utils/helpers/poster-path";

import useGetPopularMedia from "@/modules/popular-media-page/hooks/useGetPopularMedia";

import { PopularMediaType } from "@/modules/popular-media-page/models";

import { POPULAR_MEDIA_CONFIG } from "@/modules/popular-media-page/constants";

import { POPULAR_SNAPSHOT_COUNT } from "../../constants";

import styles from "./styles.module.scss";

interface PopularPreviewProps {
  mediaType: PopularMediaType;
}

const PopularPreview = ({ mediaType }: PopularPreviewProps) => {
  const { data, isLoading, isError } = useGetPopularMedia({
    mediaType,
    page: 1,
  });

  const config = POPULAR_MEDIA_CONFIG[mediaType];

  const isMovie = mediaType === "movie";

  const results = data?.results.slice(0, POPULAR_SNAPSHOT_COUNT) ?? [];

  return (
    <section className={styles.previewSection}>
      <div className={styles.previewHeader}>
        <div>
          <span className={styles.sectionEyebrow}>
            {isMovie ? "MOVIES COLLECTION" : "TV SHOWS COLLECTION"}
          </span>

          <h3>{config.title}</h3>
        </div>

        <Link href={isMovie ? "/popular/movies" : "/popular/tv"}>
          View All
          <FiArrowRight />
        </Link>
      </div>

      {isLoading && (
        <MediaGridSkeleton
          count={POPULAR_SNAPSHOT_COUNT}
          label={`Loading popular ${isMovie ? "movies" : "TV shows"}...`}
        />
      )}

      {isError && (
        <div className={styles.statusMessage}>
          Unable to load popular titles.
        </div>
      )}

      {!isLoading && !isError && results.length === 0 && (
        <div className={styles.statusMessage}>No popular titles found.</div>
      )}

      {!isLoading && !isError && results.length > 0 && (
        <MediaGrid>
          {results.map((media) => (
            <MediaCard
              key={media.id}
              poster={getImageUrl(media.poster_path)}
              title={media.title ?? media.name ?? "Untitled"}
              rate={media.vote_average}
              href={
                isMovie ? `/media/movies/${media.id}` : `/media/tv/${media.id}`
              }
              date={media.release_date ?? media.first_air_date}
            />
          ))}
        </MediaGrid>
      )}
    </section>
  );
};

export default PopularPreview;
