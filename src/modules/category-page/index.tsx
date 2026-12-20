"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import CategoryCards from "@/shared/components/cards/category-cards";

import CategoryTypeSwitch from "./components/type-switch";
import {
  DEFAULT_MEDIA_TYPE,
  MEDIA_GENRE_EYEBROW,
  MEDIA_TYPE_QUERY_KEY,
  getGenreConfig,
  isMediaType,
} from "./constants";
import useGenres from "./hooks/useGenres";
import { Genre, MediaType } from "./models";

import styles from "./styles.module.scss";
import CategoryPageSkeleton from "./components/category-page-skeleton";

const CategoryPageModule = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const typeParam = searchParams.get(MEDIA_TYPE_QUERY_KEY);
  const mediaType: MediaType = isMediaType(typeParam)
    ? typeParam
    : DEFAULT_MEDIA_TYPE;

  const { data, isPending, isError } = useGenres(mediaType);

  const genres = data?.genres ?? [];

  const handleTypeChange = (nextType: MediaType) => {
    if (nextType === mediaType) return;

    const params = new URLSearchParams(searchParams.toString());

    if (nextType === DEFAULT_MEDIA_TYPE) {
      params.delete(MEDIA_TYPE_QUERY_KEY);
    } else {
      params.set(MEDIA_TYPE_QUERY_KEY, nextType);
    }

    const queryString = params.toString();

    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  const getGenreLink = (genre: Genre) => `/category/${mediaType}/${genre.id}`;

  return (
    <section className={styles.mainWrapper}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>EXPLORE CONTENT</span>

          <h1 className={styles.title}>Browse Categories</h1>

          <p className={styles.description}>
            Discover movies and TV shows by your favorite genres.
          </p>
        </div>

        <CategoryTypeSwitch value={mediaType} onChange={handleTypeChange} />
      </div>

      {isPending && <CategoryPageSkeleton />}

      {isError && (
        <div className={styles.status}>
          Failed to load genres. Please try again.
        </div>
      )}

      {!isPending && !isError && (
        <div className={styles.categoryGrid}>
          {genres.map((genre) => {
            const { icon, color } = getGenreConfig(genre.id);

            return (
              <CategoryCards
                key={genre.id}
                title={genre.name}
                link={getGenreLink(genre)}
                icon={icon}
                eyebrow={MEDIA_GENRE_EYEBROW[mediaType]}
                accent={mediaType === "movies" ? "primary" : "secondary"}
                accentColor={color}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};

export default CategoryPageModule;
