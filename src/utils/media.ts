import type { MediaItem, MediaType } from "../types/media";
import { media } from "../data/media";

export function getAllGenres(items: MediaItem[] = media) {
  return Array.from(new Set(items.flatMap((item) => item.genres))).sort();
}

export function filterByType(type: MediaType) {
  return media.filter((item) => item.type === type);
}

export function filterByGenre(items: MediaItem[], genre: string) {
  if (genre === "All") return items;
  return items.filter((item) => item.genres.includes(genre));
}

export function searchMedia(query: string) {
  const value = query.trim().toLowerCase();

  if (!value) return media;

  return media.filter((item) => {
    const searchable = [
      item.title,
      item.type,
      item.year.toString(),
      item.rating.toString(),
      item.duration,
      item.description,
      ...item.genres,
      ...item.cast
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(value);
  });
}

export function getSimilarMedia(current: MediaItem, limit = 8) {
  return media
    .filter((item) => item.id !== current.id)
    .map((item) => ({
      item,
      score: item.genres.filter((genre) => current.genres.includes(genre)).length + (item.type === current.type ? 1 : 0)
    }))
    .sort((a, b) => b.score - a.score || b.item.rating - a.item.rating)
    .slice(0, limit)
    .map(({ item }) => item);
}
