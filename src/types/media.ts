export type MediaType = "movie" | "series" | "anime";

export type MediaItem = {
  id: string;
  title: string;
  type: MediaType;
  year: number;
  rating: number;
  duration: string;
  genres: string[];
  poster: string;
  backdrop: string;
  description: string;
  cast: string[];
  trending: boolean;
  popular: boolean;
  recent: boolean;
};
