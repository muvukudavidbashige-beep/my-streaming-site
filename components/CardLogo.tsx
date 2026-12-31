"use client";
import { useEffect, useRef, useState } from "react";
import { Movie } from "@/data/movies";

// Remembers logos already fetched, so scrolling back doesn't refetch
const cache = new Map<string, string | null>();

export default function CardLogo({ movie }: { movie: Movie }) {
  const type = movie.type ?? "movie";
  const key = `${type}-${movie.id}`;
  const ref = useRef<HTMLDivElement>(null);
  const [logo, setLogo] = useState<string | null | undefined>(cache.get(key));

  useEffect(() => {
    if (logo !== undefined) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        fetch(`/api/logo?type=${type}&id=${movie.id}`)
          .then((r) => r.json())
          .then((d) => {
            cache.set(key, d.logo ?? null);
            setLogo(d.logo ?? null);
          })
          .catch(() => {
            cache.set(key, null);
            setLogo(null);
          });
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [key, logo, movie.id, type]);

  return (
    <div
      ref={ref}
      className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 pt-12"
    >
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo}
          alt={movie.title}
          className="max-h-14 max-w-[75%] object-contain object-left drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
        />
      ) : (
        <span className="text-sm font-bold drop-shadow">{movie.title}</span>
      )}
    </div>
  );
}