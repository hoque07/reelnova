import { Play, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { MediaItem } from "../types/media";

type MediaCardProps = {
  item: MediaItem;
};

export default function MediaCard({ item }: MediaCardProps) {
  return (
    <Link
      to={`/watch/${item.id}`}
      className="group block min-w-[170px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] shadow-card transition duration-300 hover:-translate-y-1 hover:bg-white/[0.075] md:min-w-[210px]"
    >
      <div className="relative overflow-hidden">
        <img
          src={item.poster}
          alt={item.title}
          className="aspect-[2/3] w-full object-cover transition duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-300 group-hover:bg-black/45 group-hover:opacity-100">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
            <Play size={22} fill="currentColor" />
          </span>
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold backdrop-blur-md">
          {item.type}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-yellow-400 px-2.5 py-1 text-xs font-bold text-black">
          <Star size={12} fill="currentColor" />
          {item.rating}
        </span>
      </div>

      <div className="p-4">
        <h3 className="line-clamp-1 text-sm font-bold md:text-base">{item.title}</h3>
        <p className="mt-1 text-xs text-white/48">
          {item.year} • {item.duration}
        </p>
        <p className="mt-2 line-clamp-1 text-xs text-white/55">
          {item.genres.join(" • ")}
        </p>
      </div>
    </Link>
  );
}
