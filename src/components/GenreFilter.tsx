type GenreFilterProps = {
  genres: string[];
  selected: string;
  onSelect: (genre: string) => void;
};

export default function GenreFilter({ genres, selected, onSelect }: GenreFilterProps) {
  return (
    <div className="mx-auto mb-8 flex max-w-7xl gap-3 overflow-x-auto px-4 pb-2 md:px-6">
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelect(genre)}
          className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${
            selected === genre
              ? "border-white bg-white text-black"
              : "border-white/10 bg-white/5 text-white/65 hover:bg-white/10 hover:text-white"
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
