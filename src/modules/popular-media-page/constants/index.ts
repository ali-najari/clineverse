import { PopularMediaType } from "../models";

export const MAX_TMDB_PAGES = 500;

export const POPULAR_MEDIA_QUERY_KEY = "popular-media";

export const POPULAR_MEDIA_CONFIG: Record<
  PopularMediaType,
  {
    title: string;
    description: string;
    endpoint: string;
    href: string;
  }
> = {
  movie: {
    title: "Popular Movies",
    description: "Explore the movies audiences are watching and loving.",
    endpoint: "movie",
    href: "/media/movies",
  },
  tv: {
    title: "Popular TV Shows",
    description: "Discover the TV shows capturing everyone's attention.",
    endpoint: "tv",
    href: "/media/tv",
  },
};
