"use client";

import { useEffect } from "react";

import MediaCard from "@/shared/components/cards/media-cards";
import MediaGrid from "@/shared/components/media-grid";
import MediaGridSkeleton from "@/shared/components/media-grid/media-grid-skeleton";
import Pagination from "@/shared/components/pagination";
import useGenres from "@/modules/category-page/hooks/useGenres";
import { MEDIA_TYPE_LABEL } from "@/modules/category-page/constants";
import { MediaType } from "@/modules/category-page/models";

import SortSelect from "./components/sort-select";
import StateMessage from "./components/state-message";
import { MAX_TMDB_PAGES } from "./constants";
import useCategoryMedia from "./hooks/useCategoryMedia";
import useCategoryQueryParams from "./hooks/useCategoryQueryParams";
import normalizeCategoryMedia from "./hooks/normalize-category-media";

import styles from "./styles.module.scss";

interface CategoryMediaPageProps {
  mediaType: MediaType;
  genreId: number;
}

const CategoryMediaPage = ({ mediaType, genreId }: CategoryMediaPageProps) => {
  const { page, sortBy, changePage, replacePage, changeSort } =
    useCategoryQueryParams();

  const {
    data: genresData,
    isPending: isGenresPending,
    isError: isGenresError,
    refetch: refetchGenres,
  } = useGenres(mediaType);

  const genre = genresData?.genres.find((item) => item.id === genreId);

  const { data, isPending, isError, isFetching, isPlaceholderData, refetch } =
    useCategoryMedia({
      mediaType,
      genreId,
      page,
      sortBy,
      enabled: Boolean(genre),
    });

  const mediaTypeLabel = MEDIA_TYPE_LABEL[mediaType];

  const maxPage = Math.min(Math.max(data?.total_pages ?? 1, 1), MAX_TMDB_PAGES);

  const handlePageChange = (nextPage: number) => {
    if (nextPage < 1 || nextPage > maxPage || nextPage === page) return;

    changePage(nextPage);
  };

  // Correct page numbers that exceed the real total once data is available.
  useEffect(() => {
    if (!data || isPlaceholderData || isFetching) return;
    if (page <= maxPage) return;

    replacePage(maxPage);
  }, [data, isPlaceholderData, isFetching, page, maxPage, replacePage]);

  const isInitialLoading = isGenresPending || (Boolean(genre) && isPending);

  const isGenreInvalid =
    !isGenresPending && !isGenresError && genresData !== undefined && !genre;

  const renderContent = () => {
    if (isGenresError) {
      return (
        <StateMessage
          title="Unable to load categories"
          description="We couldn't retrieve category information. Please try again."
          onRetry={() => refetchGenres()}
        />
      );
    }

    if (isGenreInvalid) {
      return (
        <StateMessage
          title="Category not found"
          description="This category doesn't exist or is no longer available."
        />
      );
    }

    if (isInitialLoading) {
      return <MediaGridSkeleton />;
    }

    if (isError && !data) {
      return (
        <StateMessage
          title="Something went wrong"
          description="We couldn't load this collection. Please try again."
          onRetry={() => refetch()}
        />
      );
    }

    if (!data) return null;

    const mediaItems = data.results.map((media) =>
      normalizeCategoryMedia(media, mediaType),
    );

    return (
      <>
        <div className={styles.toolbar}>
          <p className={styles.toolbar__result}>
            Showing {data.total_results.toLocaleString()} results
          </p>

          <SortSelect value={sortBy} onChange={changeSort} />
        </div>

        {mediaItems.length > 0 ? (
          <MediaGrid isLoading={isFetching}>
            {mediaItems.map((media) => (
              <MediaCard
                key={media.id}
                href={media.href}
                poster={media.poster}
                title={media.title}
                rate={media.rate}
                date={media.date}
              />
            ))}
          </MediaGrid>
        ) : (
          <StateMessage
            title="No titles found"
            description="There are no titles available in this collection yet. Try changing the sorting option."
          />
        )}

        <Pagination
          currentPage={page}
          totalPages={maxPage}
          onPageChange={handlePageChange}
          ariaLabel="Category media pagination"
        />
      </>
    );
  };

  return (
    <main className={styles.categoryMediaPage}>
      <header className={styles.header}>
        <div className={styles.header__content}>
          <span className={styles.header__eyebrow}>
            Explore {mediaTypeLabel}
          </span>

          <h1 className={styles.header__title}>
            {isGenresPending ? "Loading..." : (genre?.name ?? "Category")}
          </h1>

          <p className={styles.header__description}>
            Discover {mediaTypeLabel.toLowerCase()} from this collection.
          </p>
        </div>

        {data && (
          <span className={styles.header__count}>
            {data.total_results.toLocaleString()} titles
          </span>
        )}
      </header>

      {renderContent()}
    </main>
  );
};

export default CategoryMediaPage;
