import Layout from "../components/Layout";
import Hero from "../components/Hero";
import MediaRow from "../components/MediaRow";
import StatsStrip from "../components/StatsStrip";
import { media } from "../data/media";

export default function Home() {
  const featured = media.find((item) => item.id === "m01") ?? media[0];
  const trending = media.filter((item) => item.trending);
  const popularMovies = media.filter((item) => item.type === "movie" && item.popular);
  const topSeries = media.filter((item) => item.type === "series");
  const animePicks = media.filter((item) => item.type === "anime");
  const recentlyAdded = media.filter((item) => item.recent);

  return (
    <Layout>
      <Hero item={featured} />
      <StatsStrip />
      <MediaRow title="Trending now" subtitle="Fast picks with cinematic demo data." items={trending} />
      <MediaRow title="Popular movies" subtitle="Action, drama, mystery, sci-fi, and more." items={popularMovies} />
      <MediaRow title="Top series" subtitle="Binge-ready fictional shows for the UI demo." items={topSeries} />
      <MediaRow title="Anime picks" subtitle="Original anime-style sample titles." items={animePicks} />
      <MediaRow title="Recently added" subtitle="Fresh items from the local dataset." items={recentlyAdded} />
    </Layout>
  );
}
