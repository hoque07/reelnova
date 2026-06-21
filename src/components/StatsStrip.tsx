import { Film, Flame, Search, Tv } from "lucide-react";
import { media } from "../data/media";

const stats = [
  {
    label: "Demo titles",
    value: media.length,
    icon: Film
  },
  {
    label: "Trending picks",
    value: media.filter((item) => item.trending).length,
    icon: Flame
  },
  {
    label: "Series and anime",
    value: media.filter((item) => item.type !== "movie").length,
    icon: Tv
  },
  {
    label: "Searchable fields",
    value: 7,
    icon: Search
  }
];

export default function StatsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 md:px-6">
      <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.label} className="rounded-3xl bg-black/25 p-5">
              <Icon className="mb-4 text-nova-red" size={24} />
              <p className="text-3xl font-black">{stat.value}</p>
              <p className="mt-1 text-sm text-white/52">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
