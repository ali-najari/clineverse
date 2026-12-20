"use client";

import MediaCard from "@/shared/components/cards/media-cards";
import MediaGrid from "@/shared/components/media-grid";
import MediaGridSkeleton from "@/shared/components/media-grid/media-grid-skeleton";
import { getImageUrl } from "@/utils/helpers/poster-path";

import { useGetPopularMovies } from "./hooks/useGetPopularMovies";

import styles from "./styles.module.scss";

const PopularMoviesModules = () => {
  const { data, isLoading, isError, refetch } = useGetPopularMovies();

  if (isLoading) {
    return (
      <section className={styles.mainWrapper}>
        <h2 className={styles.header}>Popular Movies</h2>

        <MediaGridSkeleton label="Loading popular movies..." />
      </section>
    );
  }

  if (isError) {
    return (
      <div className={styles.mainWrapper}>
        <h2 className={styles.header}>Popular Movies</h2>
        <p>Something went wrong while fetching the data.</p>
        <button type="button" onClick={() => refetch()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className={styles.mainWrapper}>
      <h2 className={styles.header}>Popular Movies</h2>

      <MediaGrid>
        {data?.results.map((movie) => (
          <MediaCard
            key={movie.id}
            poster={getImageUrl(movie.poster_path)}
            title={movie.title ?? movie.name ?? "Untitled"}
            rate={movie.vote_average}
            href={`/media/movies/${movie.id}`}
            date={movie.release_date ?? movie.first_air_date}
          />
        ))}
      </MediaGrid>
    </section>
  );
};

export default PopularMoviesModules;
