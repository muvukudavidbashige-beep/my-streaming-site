import { Suspense } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Movie, watchHref } from "@/data/movies";
import { searchAll, getRelated } from "@/lib/tmdb";
import CardLogo from "@/components/CardLogo";
import ListButton from "@/components/ListButton";

const keyOf = (m: Movie) => `${m.type ?? "movie"}-${m.id}`;

async function Results({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();

  if (!query) {
    return <p className="text-gray-400">Type a title in the search box above.</p>;
  }

  const matches = (await searchAll(query)).filter((m) => m.thumb);

  if (matches.length === 0) {
    return <p className="text-gray-400">No results for “{query}”.</p>;
  }

  const top = matches[0];
  const related = (await getRelated(top.id, top.type ?? "movie")).filter((m) => m.thumb);
  const seen = new Set<string>(matches.map(keyOf));
  const extra: Movie[] = [];
  for (const m of related) {
    if (!seen.has(keyOf(m))) {
      seen.add(keyOf(m));
      extra.push(m);
    }
  }
  const all = [...matches, ...extra];

  const chips = Array.from(new Set(matches.slice(0, 10).map((m) => m.title))).slice(0, 8);

  return (
    <>
      <p className="mb-3 text-sm text-gray-400">More to explore:</p>
      <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-1">
        {chips.map((c) => (
          <Link
            key={c}
            href={`/search?q=${encodeURIComponent(c)}`}
            className="shrink-0 rounded bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/20"
          >
            {c}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {all.map((m) => (
          <Link
            key={keyOf(m)}
            href={watchHref(m)}
            className="relative aspect-video overflow-hidden rounded transition-transform duration-200 hover:z-10 hover:scale-105"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.thumb} alt={m.title} className="h-full w-full object-cover" />
            <CardLogo movie={m} />
          </Link>
        ))}
      </div>
    </>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <main className="min-h-screen bg-[#141414] px-6 pb-16 pt-24 text-white md:px-12">
      <Navbar />
      <Suspense fallback={<p className="text-gray-400">Searching…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </main>
  );
}