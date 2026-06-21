import type { MediaItem } from "../types/media";
import MediaCard from "./MediaCard";

type MediaRowProps = {
  title: string;
  subtitle?: string;
  items: MediaItem[];
};

export default function MediaRow({ title, subtitle, items }: MediaRowProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight md:text-3xl">{title}</h2>
          {subtitle && <p className="mt-2 text-sm text-white/50">{subtitle}</p>}
        </div>
      </div>

      <div className="media-row flex gap-4 overflow-x-auto pb-4">
        {items.map((item) => (
          <MediaCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
