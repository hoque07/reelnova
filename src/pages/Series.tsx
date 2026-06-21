import { useMemo, useState } from "react";
import GenreFilter from "../components/GenreFilter";
import Layout from "../components/Layout";
import MediaGrid from "../components/MediaGrid";
import PageHeader from "../components/PageHeader";
import { filterByGenre, filterByType, getAllGenres } from "../utils/media";

export default function Series() {
  const [genre, setGenre] = useState("All");
  const series = useMemo(() => filterByType("series"), []);
  const genres = useMemo(() => ["All", ...getAllGenres(series)], [series]);
  const filtered = useMemo(() => filterByGenre(series, genre), [series, genre]);

  return (
    <Layout>
      <PageHeader
        eyebrow="Series"
        title="Series made for long viewing sessions"
        description="Explore fictional technology, legal, crime, fantasy, and drama series designed for a premium streaming-style UI."
      />
      <GenreFilter genres={genres} selected={genre} onSelect={setGenre} />
      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <MediaGrid items={filtered} />
      </section>
    </Layout>
  );
}
