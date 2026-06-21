import { Search } from "lucide-react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative mx-auto max-w-4xl">
      <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/42" size={22} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title, genre, type, year, rating, or cast..."
        className="w-full rounded-3xl border border-white/10 bg-white/8 py-5 pl-14 pr-5 text-base text-white outline-none backdrop-blur-xl placeholder:text-white/35 focus:border-nova-red/70"
      />
    </div>
  );
}
