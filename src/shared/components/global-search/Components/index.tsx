import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiFilm, FiTv, FiUser } from "react-icons/fi";

import { getImageUrl } from "@/utils/helpers/poster-path";

import { SearchMultiResult } from "../models";

import styles from "./styles.module.scss";

export const getSearchResultHref = (result: SearchMultiResult) =>
  result.media_type === "person"
    ? `/person/${result.id}`
    : `/media/${result.media_type === "movie" ? "movies" : "tv"}/${result.id}`;

const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const HighlightedText = ({ text, query }: { text: string; query: string }) => {
  if (!query) return <>{text}</>;

  // With a capture group, matches land on the odd indexes of the split result
  const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, "gi"));

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <mark key={index} className={styles.result__highlight}>
            {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
};

interface SearchResultItemProps {
  result: SearchMultiResult;
  query: string;
  id: string;
  isActive: boolean;
  onHover: () => void;
  onSelect: () => void;
}

const SearchResultItem = ({
  result,
  query,
  id,
  isActive,
  onHover,
  onSelect,
}: SearchResultItemProps) => {
  const isMovie = result.media_type === "movie";
  const isTV = result.media_type === "tv";
  const isPerson = result.media_type === "person";

  const title = isMovie ? result.title : result.name;

  const imagePath = isPerson ? result.profile_path : result.poster_path;

  const imageAlt = isPerson ? `${title} profile` : `${title} poster`;

  const href = getSearchResultHref(result);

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

  const TypeIcon = isMovie ? FiFilm : isTV ? FiTv : FiUser;

  return (
    <Link
      id={id}
      href={href}
      role="option"
      aria-selected={isActive}
      tabIndex={-1}
      className={`${styles.result} ${isActive ? styles["result--active"] : ""}`}
      onMouseEnter={onHover}
      onClick={onSelect}
    >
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
        <span className={styles.result__title}>
          <HighlightedText text={title} query={query} />
        </span>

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
