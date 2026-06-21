import { useMemo, useState } from "react";
import Layout from "../components/Layout";
import MediaGrid from "../components/MediaGrid";
import PageHeader from "../components/PageHeader";
import SearchBar from "../components/SearchBar";
import { searchMedia } from "../utils/media";

export default function Search() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchMedia(query), [query]);

  return (
    <Layout>
      <PageHeader
        eyebrow="Search"
        title="Find titles instantly"
        description="Search across title, genre, type, year, rating, duration, description, and cast from the local dataset."
      />
      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <SearchBar value={query} onChange={setQuery} />
        <div className="mb-6 mt-8 flex items-center justify-between gap-4">
          <p className="text-sm text-white/55">
            Showing <span className="font-semibold text-white">{results.length}</span> result{results.length === 1 ? "" : "s"}
          </p>
          {query && (
            <button
              onClick={() => setQuery("")}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60 hover:bg-white/10 hover:text-white"
            >
              Clear search
            </button>
          )}
        </div>
        <MediaGrid items={results} />
      </section>
    </Layout>
  );
}
