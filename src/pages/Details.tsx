import { ArrowLeft, Calendar, Clock, Star, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Badge from "../components/Badge";
import Layout from "../components/Layout";
import MediaRow from "../components/MediaRow";
import PlayerPlaceholder from "../components/PlayerPlaceholder";
import { media } from "../data/media";
import { getSimilarMedia } from "../utils/media";

export default function Details() {
  const { id } = useParams();
  const item = media.find((mediaItem) => mediaItem.id === id);

  if (!item) {
    return (
      <Layout>
        <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowLeft size={16} />
            Back to home
          </Link>
          <h1 className="mt-8 text-4xl font-black">Title not found</h1>
          <p className="mt-4 text-white/55">The media item you are looking for does not exist in the demo dataset.</p>
        </section>
      </Layout>
    );
  }

  const similar = getSimilarMedia(item);

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url(${item.backdrop})` }}
        />
        <div className="hero-mask absolute inset-0" />

        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 pb-12 pt-12 md:grid-cols-[320px_1fr] md:px-6 md:pb-20 md:pt-20">
          <div>
            <img src={item.poster} alt={item.title} className="w-full rounded-[2rem] border border-white/10 object-cover shadow-card" />
          </div>

          <div className="flex flex-col justify-center">
            <Link to="/" className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/62 hover:bg-white/10 hover:text-white">
              <ArrowLeft size={16} />
              Back to home
            </Link>

            <h1 className="text-5xl font-black leading-none tracking-tight md:text-7xl">{item.title}</h1>

            <div className="mt-5 flex flex-wrap gap-3">
              <Badge>{item.type.toUpperCase()}</Badge>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium text-white/75">
                <Calendar size={14} />
                {item.year}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs font-medium text-white/75">
                <Clock size={14} />
                {item.duration}
              </span>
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

            <p className="mt-7 max-w-3xl text-base leading-8 text-white/68">{item.description}</p>

            <div className="mt-6 flex items-center gap-3 text-sm text-white/58">
              <Users size={18} />
              <span>{item.cast.join(", ")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <PlayerPlaceholder />
      </section>

      <MediaRow title="Similar titles" subtitle="Recommended from matching genres and type." items={similar} />
    </Layout>
  );
}
