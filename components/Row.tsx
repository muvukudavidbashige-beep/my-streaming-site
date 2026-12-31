"use client";
import { useRef } from "react";
import Link from "next/link";
import { Movie, watchHref } from "@/data/movies";
import ListButton from "@/components/ListButton";
import CardLogo from "@/components/CardLogo";

export default function Row({ title, items }: { title: string; items: Movie[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = items.filter((m) => m.thumb);

  const scroll = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="group/row mb-8">
      <h2 className="mb-1 px-6 text-xl font-semibold md:px-12">{title}</h2>
      <div className="relative">
        <button
          onClick={() => scroll(-1)}
          aria-label="Scroll left"
          className="absolute bottom-0 left-0 top-0 z-20 w-12 bg-black/50 text-4xl opacity-0 transition hover:bg-black/70 group-hover/row:opacity-100"
        >
          ‹
        </button>

        <div
          ref={ref}
          className="no-scrollbar flex gap-3 overflow-x-scroll px-6 py-4 md:px-12"
        >
          {visible.map((m) => (
            <div
              key={`${m.type ?? "movie"}-${m.id}`}
              className="group/card relative aspect-video w-[42vw] shrink-0 overflow-hidden rounded transition-transform duration-300 hover:z-10 hover:scale-110 sm:w-[28vw] md:w-[21vw] xl:w-[16vw] 2xl:w-[13vw]"
              style={{ background: `linear-gradient(135deg, ${m.from}, ${m.to})` }}
            >
              <Link href={watchHref(m)} className="absolute inset-0 block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.thumb} alt={m.title} className="h-full w-full object-cover" />
                <CardLogo movie={m} />
              </Link>
              <ListButton
                movie={m}
                className="absolute right-2 top-2 z-10 md:opacity-0 md:group-hover/card:opacity-100"
              />
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll(1)}
          aria-label="Scroll right"
          className="absolute bottom-0 right-0 top-0 z-20 w-12 bg-black/50 text-4xl opacity-0 transition hover:bg-black/70 group-hover/row:opacity-100"
        >
          ›
        </button>
      </div>
    </section>
  );
}