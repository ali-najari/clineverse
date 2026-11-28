
import Image from "next/image";
import Link from "next/link";
import { FiFilm, FiTv, FiUser } from "react-icons/fi";

import { SearchMultiResult } from "../models";

import styles from "./styles.module.scss";
import { getImageUrl } from "@/utils/helpers/poster-path";

interface SearchResultItemProps {
  result: SearchMultiResult;
}

const SearchResultItem = ({ result }: SearchResultItemProps) => {
  const isMovie = result.media_type === "movie";
  const isTV = result.media_type === "tv";
  const isPerson = result.media_type === "person";

  const title = isMovie ? result.title : result.name;

  const imagePath = isPerson
    ? result.profile_path
    : result.poster_path;

  const imageAlt = isPerson
    ? `${title} profile`
    : `${title} poster`;

  const href = isPerson
    ? `/person/${result.id}`
    : `/media/${isMovie ? "movies" : "tv"}/${result.id}`;

  const year = isMovie
    ? result.release_date?.slice(0, 4)
    : isTV
      ? result.first_air_date?.slice(0, 4)
      : null;

  const typeLabel = isMovie
    ? "Movie"
    : isTV
      ? "TV Series"
      : result.known_for_department || "Person";

  const TypeIcon = isMovie
    ? FiFilm
    : isTV
      ? FiTv
      : FiUser;

  return (
    <Link href={href} className={styles.result}>
      <div className={styles.result__image}>
        {imagePath ? (
          <Image
            src={getImageUrl(`${imagePath}`)}
            alt={imageAlt}
            fill
            sizes="56px"
            unoptimized
          />
        ) : (
          <div className={styles.result__placeholder}>
            <TypeIcon />
          </div>
        )}
      </div>

      <div className={styles.result__info}>
        <span className={styles.result__title}>{title}</span>

        <div className={styles.result__meta}>
          <span className={styles.result__type}>
            <TypeIcon />
            {typeLabel}
          </span>

          {year && (
            <>
              <span className={styles.result__separator}>•</span>
              <span className={styles.result__year}>{year}</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
};

export default SearchResultItem;
