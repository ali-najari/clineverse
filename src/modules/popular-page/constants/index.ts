import { FiFilm, FiTv } from "react-icons/fi";

import { PopularMediaType } from "@/modules/popular-media-page/models";

export interface PopularCategory {
  title: string;
  description: string;
  eyebrow: string;
  link: string;
  icon: typeof FiFilm;
  accent: "primary" | "secondary";
  mediaType: PopularMediaType;
}

export const CATEGORIES: PopularCategory[] = [
  {
    title: "Popular Movies",
    description: "Discover the movies audiences are watching.",
    eyebrow: "01 / MOVIES",
    link: "/popular/movies",
    icon: FiFilm,
    accent: "primary",
    mediaType: "movie",
  },
  {
    title: "Popular TV Shows",
    description: "Explore the series everyone is talking about.",
    eyebrow: "02 / TV SHOWS",
    link: "/popular/tv",
    icon: FiTv,
    accent: "secondary",
    mediaType: "tv",
  },
];

export const POPULAR_SNAPSHOT_COUNT = 6;
