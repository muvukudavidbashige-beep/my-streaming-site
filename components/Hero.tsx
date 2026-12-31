"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Movie, watchHref } from "@/data/movies";
import ListButton from "@/components/ListButton";

export default function Hero({ movies }: { movies: Movie[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || movies.length < 2) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % movies.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [paused, movies.length]);

  return (
    <header
      className="relative h-[90vh] min-h-[560px] w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {movies.map((movie, i) => {
        const background = movie.backdrop
          ? `url(${movie.backdrop}) center / cover no-repeat`
          : `linear-gradient(135deg, ${movie.from}, ${movie.to})`;
        const active = i === index;

        return (
          <div
            key={movie.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={!active}
          >
            <div className="absolute inset-0" style={{ background }} />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#141414] to-transparent" />

            <div className="absolute bottom-[22%] left-6 max-w-2xl md:left-12">
              <div className="mb-4 flex items-center gap-3 text-sm font-semibold">
                <span className="rounded bg-emerald-600 px-2 py-0.5 text-xs tracking-wider">
                  TOP 10
                </span>
                <span className="text-gray-200">#{i + 1} in Trending today</span>
              </div>

              <h1 className="mb-4 text-5xl font-black uppercase leading-none tracking-tight drop-shadow-lg md:text-7xl">
                {movie.title}
              </h1>

              <p className="mb-6 line-clamp-3 max-w-xl text-base text-gray-100 drop-shadow md:text-lg">
                {movie.description}
              </p>

              <div className="flex gap-3">
                <Link
                  href={watchHref(movie)}
                  className="flex items-center gap-2 rounded bg-white px-7 py-3 text-base font-bold text-black transition hover:bg-white/80"
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Play
                </Link>
                <ListButton movie={movie} variant="full" />
              </div>
            </div>
          </div>
        );
      })}

      {/* Slide dots */}
      {movies.length > 1 && (
        <div className="absolute bottom-[22%] right-6 z-10 flex gap-2 md:right-12">
          {movies.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setIndex(i)}
              aria-label={`Show ${m.title}`}
              className={`h-1 rounded-full transition-all ${
                i === index ? "w-8 bg-white" : "w-4 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      )}
    </header>
  );
}