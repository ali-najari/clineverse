import {
  FiAnchor,
  FiAward,
  FiBookOpen,
  FiCamera,
  FiClock,
  FiCoffee,
  FiCompass,
  FiEyeOff,
  FiFeather,
  FiFilm,
  FiFlag,
  FiGift,
  FiGlobe,
  FiHeart,
  FiHelpCircle,
  FiLayers,
  FiMusic,
  FiRadio,
  FiShield,
  FiSmile,
  FiStar,
  FiTarget,
  FiTv,
  FiUsers,
  FiZap,
} from "react-icons/fi";

import { GenreConfig, MediaType } from "../models";

/* ---------- Media type ---------- */

export const MEDIA_TYPE_QUERY_KEY = "type";

export const DEFAULT_MEDIA_TYPE: MediaType = "movies";

export const MEDIA_TYPES: MediaType[] = ["movies", "tv-shows"];

export const MEDIA_TYPE_LABEL: Record<MediaType, string> = {
  movies: "Movies",
  "tv-shows": "TV Shows",
};

export const MEDIA_GENRE_EYEBROW: Record<MediaType, string> = {
  movies: "MOVIE GENRE",
  "tv-shows": "TV SHOW GENRE",
};

// Route segment used by the media details pages.
export const MEDIA_DETAILS_SEGMENT: Record<MediaType, string> = {
  movies: "movies",
  "tv-shows": "tv",
};

export const isMediaType = (value: string | null): value is MediaType =>
  MEDIA_TYPES.includes(value as MediaType);

/* ---------- Genres (keyed by stable TMDB genre id) ---------- */

const COLORS = {
  amber: "#ffb800",
  orange: "#ff8c42",
  blue: "#35a4ff",
  yellow: "#ffd15a",
  lavender: "#b4a5ff",
  green: "#19d17f",
  rose: "#ff6b8a",
  cyan: "#4dd0e1",
  violet: "#987fff",
  sand: "#d6a76c",
  red: "#ff5d5d",
  pink: "#f472b6",
  indigo: "#7d5cff",
  gray: "#97a0b2",
} as const;

export const DEFAULT_GENRE_CONFIG: GenreConfig = {
  icon: FiLayers,
  color: COLORS.gray,
};

export const GENRE_CONFIG: Record<number, GenreConfig> = {
  // Shared between movies and TV
  16: { icon: FiFilm, color: COLORS.blue }, // Animation
  35: { icon: FiSmile, color: COLORS.yellow }, // Comedy
  80: { icon: FiShield, color: COLORS.lavender }, // Crime
  99: { icon: FiBookOpen, color: COLORS.green }, // Documentary
  18: { icon: FiAward, color: COLORS.rose }, // Drama
  10751: { icon: FiUsers, color: COLORS.cyan }, // Family
  9648: { icon: FiHelpCircle, color: COLORS.indigo }, // Mystery
  37: { icon: FiAnchor, color: COLORS.sand }, // Western

  // Movies
  28: { icon: FiZap, color: COLORS.amber }, // Action
  12: { icon: FiCompass, color: COLORS.orange }, // Adventure
  14: { icon: FiStar, color: COLORS.violet }, // Fantasy
  36: { icon: FiClock, color: COLORS.sand }, // History
  27: { icon: FiEyeOff, color: COLORS.red }, // Horror
  10402: { icon: FiMusic, color: COLORS.pink }, // Music
  10749: { icon: FiHeart, color: COLORS.pink }, // Romance
  878: { icon: FiGlobe, color: COLORS.blue }, // Science Fiction
  10770: { icon: FiTv, color: COLORS.gray }, // TV Movie
  53: { icon: FiTarget, color: COLORS.orange }, // Thriller
  10752: { icon: FiFlag, color: COLORS.red }, // War

  // TV shows
  10759: { icon: FiZap, color: COLORS.amber }, // Action & Adventure
  10762: { icon: FiGift, color: COLORS.cyan }, // Kids
  10763: { icon: FiRadio, color: COLORS.blue }, // News
  10764: { icon: FiCamera, color: COLORS.green }, // Reality
  10765: { icon: FiGlobe, color: COLORS.blue }, // Sci-Fi & Fantasy
  10766: { icon: FiFeather, color: COLORS.pink }, // Soap
  10767: { icon: FiCoffee, color: COLORS.violet }, // Talk
  10768: { icon: FiFlag, color: COLORS.red }, // War & Politics
};

export const getGenreConfig = (genreId: number): GenreConfig =>
  GENRE_CONFIG[genreId] ?? DEFAULT_GENRE_CONFIG;
