import MediaCard from "@/modules/media-page/components/media-cards";
import { getImageUrl } from "@/utils/helpers/poster-path";

import PersonCard from "../person-card";
import { SearchFilter, SearchResult } from "../../models";

import styles from "./styles.module.scss";

interface SearchResultsProps {
  results: SearchResult[];
  filter: SearchFilter;
}

const SearchResults = ({ results, filter }: SearchResultsProps) => {
  if (results.length === 0) {
    return (
      <div className={styles.results__empty}>
        <h2>No results found</h2>
        <p>
          Try another search term or select a different category.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.results}>
      {results.map((result) => {
        const mediaType =
          result.media_type ?? (filter === "all" ? undefined : filter);

        if (mediaType === "person") {
          return <PersonCard key={`person-${result.id}`} person={result} />;
        }

        if (mediaType !== "movie" && mediaType !== "tv") {
          return null;
        }

        const isMovie = mediaType === "movie";
        const title = isMovie ? result.title : result.name;
        const date = isMovie
          ? result.release_date
          : result.first_air_date;

        return (
          <MediaCard
            key={`${mediaType}-${result.id}`}
            href={`/media/${isMovie ? "movies" : "tv"}/${result.id}`}
            poster={getImageUrl(`${result.poster_path}`)}
            title={title ?? "Untitled"}
            rate={result.vote_average ?? 0}
            date={date}
          />
        );
      })}
    </div>
  );
};

export default SearchResults;