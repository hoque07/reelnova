import { Github, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-[1.3fr_.7fr_.7fr] md:px-6">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-nova-red via-nova-purple to-nova-blue">
              <PlayCircle size={22} />
            </span>
            <span className="text-xl font-black">ReelNova</span>
          </div>
          <p className="max-w-xl text-sm leading-6 text-white/60">
            A legal cinematic discovery UI for movies, shows, and anime. It uses demo data and a preview placeholder only. Add licensed trailers or your own content before publishing real media.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white/45">Explore</h3>
          <div className="grid gap-2 text-sm text-white/65">
            <Link to="/movies" className="hover:text-white">Movies</Link>
            <Link to="/series" className="hover:text-white">Series</Link>
            <Link to="/anime" className="hover:text-white">Anime</Link>
            <Link to="/search" className="hover:text-white">Search</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white/45">Project</h3>
          <div className="grid gap-2 text-sm text-white/65">
            <a href="https://github.com/hoque07" className="inline-flex items-center gap-2 hover:text-white" target="_blank" rel="noreferrer">
              <Github size={16} />
              GitHub
            </a>
            <Link to="/faq" className="hover:text-white">FAQ</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">
        Developed by TANVIR NIBIR. Demo UI only.
      </div>
    </footer>
  );
}
