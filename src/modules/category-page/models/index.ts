import { IconType } from "react-icons";

export type MediaType = "movies" | "tv-shows";

export interface Genre {
  id: number;
  name: string;
}

export interface GenreResponse {
  genres: Genre[];
}

export interface GenreConfig {
  icon: IconType;
  color: string;
}
