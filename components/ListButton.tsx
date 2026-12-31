"use client";
import { Movie } from "@/data/movies";
import { useApp } from "@/lib/store";

const PLUS = "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z";
const CHECK = "M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z";

export default function ListButton({
  movie,
  variant = "icon",
  className = "",
}: {
  movie: Movie;
  variant?: "icon" | "small" | "full";
  className?: string;
}) {
  const { inList, toggleList } = useApp();
  const added = inList(movie);

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleList(movie);
  };

  const icon = (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d={added ? CHECK : PLUS} />
    </svg>
  );
  const label = added ? "In My List" : "My List";

  if (variant === "full") {
    return (
      <button
        onClick={onClick}
        className={`flex items-center gap-2 rounded bg-gray-500/60 px-7 py-3 text-base font-bold backdrop-blur transition hover:bg-gray-500/40 ${className}`}
      >
        {icon}
        {label}
      </button>
    );
  }

  if (variant === "small") {
    return (
      <button
        onClick={onClick}
        className={`flex items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 text-sm font-semibold transition hover:bg-white/20 ${className}`}
      >
        {icon}
        {label}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      aria-label={added ? "Remove from My List" : "Add to My List"}
      title={added ? "Remove from My List" : "Add to My List"}
      className={`flex h-8 w-8 items-center justify-center rounded-full border border-white/70 bg-black/70 text-white transition hover:border-white hover:bg-black ${className}`}
    >
      {icon}
    </button>
  );
}