import MediaCard from "@/shared/components/cards/media-cards";
import MediaGrid from "@/shared/components/media-grid";
import { getImageUrl } from "@/utils/helpers/poster-path";

import PersonCard from "../person-card";
import { SearchResult } from "../../models";

import styles from "./styles.module.scss";

interface SearchResultsProps {
  results: SearchResult[];
}

const SearchResults = ({ results }: SearchResultsProps) => {
  if (results.length === 0) {
    return (
      <div className={styles.results__empty}>
        <h2>No results found</h2>
        <p>Try another search term or select a different category.</p>
      </div>
    );
  }

  return (
    <MediaGrid>
      {results.map((result) => {
        if (result.media_type === "person") {
          return <PersonCard key={`person-${result.id}`} person={result} />;
        }

        const isMovie = result.media_type === "movie";

        const title = isMovie ? result.title : result.name;
        const date = isMovie ? result.release_date : result.first_air_date;

        return (
          <MediaCard
            key={`${result.media_type}-${result.id}`}
            href={`/media/${isMovie ? "movies" : "tv"}/${result.id}`}
            poster={getImageUrl(result.poster_path ?? null)}
            title={title ?? "Untitled"}
            rate={result.vote_average ?? 0}
            date={date}
          />
        );
      })}
    </MediaGrid>
  );
};

export default SearchResults;
