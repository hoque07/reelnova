import { Info, Play, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { MediaItem } from "../types/media";
import Badge from "./Badge";

type HeroProps = {
  item: MediaItem;
};

export default function Hero({ item }: HeroProps) {
  return (
    <section className="relative min-h-[680px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${item.backdrop})` }}
      />
      <div className="hero-mask absolute inset-0" />
      <div className="absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-nova-red/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-20 md:grid-cols-[1.15fr_.85fr] md:px-6 md:pt-28">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/78 backdrop-blur-xl">
            <Sparkles size={16} className="text-nova-red" />
            Featured cinematic pick
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
            {item.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Badge>{item.type.toUpperCase()}</Badge>
            <Badge>{item.year}</Badge>
            <Badge>{item.duration}</Badge>
            <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
              <Star size={14} fill="currentColor" />
              {item.rating}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {item.genres.map((genre) => (
              <Badge key={genre}>{genre}</Badge>
            ))}
          </div>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
            {item.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to={`/watch/${item.id}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:scale-[1.02]"
            >
              <Play size={18} fill="currentColor" />
              Watch Preview
            </Link>
            <Link
              to={`/watch/${item.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-xl transition hover:bg-white/15"
            >
              <Info size={18} />
              View Details
            </Link>
          </div>
        </div>

        <div className="hidden justify-end md:flex">
          <div className="glass-card relative w-[350px] rounded-[2rem] p-4">
            <img src={item.poster} alt={item.title} className="aspect-[2/3] w-full rounded-[1.45rem] object-cover" />
            <div className="absolute -bottom-6 left-8 right-8 rounded-2xl border border-white/10 bg-black/75 p-4 text-center backdrop-blur-xl">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className="mt-1 text-xs text-white/50">Premium demo UI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
