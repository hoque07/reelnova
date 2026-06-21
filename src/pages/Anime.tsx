import { useMemo, useState } from "react";
import GenreFilter from "../components/GenreFilter";
import Layout from "../components/Layout";
import MediaGrid from "../components/MediaGrid";
import PageHeader from "../components/PageHeader";
import { filterByGenre, filterByType, getAllGenres } from "../utils/media";

export default function Anime() {
  const [genre, setGenre] = useState("All");
  const anime = useMemo(() => filterByType("anime"), []);
  const genres = useMemo(() => ["All", ...getAllGenres(anime)], [anime]);
  const filtered = useMemo(() => filterByGenre(anime, genre), [anime, genre]);

  return (
    <Layout>
      <PageHeader
        eyebrow="Anime"
        title="Anime-style demo titles"
        description="A responsive anime discovery page with original sample content, genre chips, and cinematic poster cards."
      />
      <GenreFilter genres={genres} selected={genre} onSelect={setGenre} />
      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <MediaGrid items={filtered} />
      </section>
    </Layout>
  );
}
