import { Play, ShieldCheck } from "lucide-react";

export default function PlayerPlaceholder() {
  return (
    <div className="glass-card overflow-hidden rounded-[2rem]">
      <div className="flex aspect-video flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(255,47,109,.22),transparent_30%),linear-gradient(135deg,#11111a,#050509)] p-6 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white text-black">
          <Play size={34} fill="currentColor" />
        </div>
        <h3 className="text-2xl font-black">Preview Player Placeholder</h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/58">
          This demo project does not stream copyrighted content. Add your own licensed trailer, public-domain video, or original demo video here.
        </p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-4 py-2 text-xs text-white/62">
          <ShieldCheck size={15} />
          Legal demo UI only
        </div>
      </div>
    </div>
  );
}
