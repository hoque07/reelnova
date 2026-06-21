import { useMemo, useState } from "react";
import GenreFilter from "../components/GenreFilter";
import Layout from "../components/Layout";
import MediaGrid from "../components/MediaGrid";
import PageHeader from "../components/PageHeader";
import { filterByGenre, filterByType, getAllGenres } from "../utils/media";

export default function Movies() {
  const [genre, setGenre] = useState("All");
  const movies = useMemo(() => filterByType("movie"), []);
  const genres = useMemo(() => ["All", ...getAllGenres(movies)], [movies]);
  const filtered = useMemo(() => filterByGenre(movies, genre), [movies, genre]);

  return (
    <Layout>
      <PageHeader
        eyebrow="Movies"
        title="Cinematic movie collection"
        description="Browse action, sci-fi, mystery, sports, drama, and thriller titles from the local demo dataset."
      />
      <GenreFilter genres={genres} selected={genre} onSelect={setGenre} />
      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <MediaGrid items={filtered} />
      </section>
    </Layout>
  );
}
