import { Suspense } from "react";
import Link from "next/link";
import { getShow, getSeason } from "@/lib/tmdb";

export const instant = false;

async function Content({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ s?: string; e?: string }>;
}) {
  const { id } = await params;
  const sp = await searchParams;
  const show = await getShow(id);

  if (!show) {
    return <main className="p-12 text-white">Show not found.</main>;
  }

  const requested = Number(sp.s);
  const season = show.seasonNumbers.includes(requested)
    ? requested
    : show.seasonNumbers[0] ?? 1;
  const episodes = await getSeason(id, season);
  const current = episodes.find((e) => e.number === Number(sp.e)) ?? episodes[0];

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex items-center gap-4 px-6 py-4">
        <Link href="/shows" className="text-gray-300 hover:text-white">
          ← Back
        </Link>
        <h1 className="text-xl font-bold">{show.title}</h1>
      </div>

      <video
        key={`${season}-${current?.number}`}
        className="mx-auto aspect-video w-full max-w-5xl bg-black"
        controls
        autoPlay
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      />

      <div className="mx-auto max-w-5xl px-6 py-4">
        <h2 className="text-lg font-semibold">
          {current ? `S${season} · E${current.number} — ${current.name}` : show.title}
        </h2>
        <p className="mt-2 text-gray-300">{current?.overview || show.description}</p>
      </div>

      <div className="mx-auto max-w-5xl px-6 pb-16">
        <div className="mb-4 flex flex-wrap gap-2">
          {show.seasonNumbers.map((n) => (
            <Link
              key={n}
              href={`/watch/tv/${id}?s=${n}`}
              className={`rounded px-4 py-2 text-sm font-medium transition ${
                n === season ? "bg-white text-black" : "bg-white/10 hover:bg-white/20"
              }`}
            >
              Season {n}
            </Link>
          ))}
        </div>

        <ul className="divide-y divide-white/10">
          {episodes.map((e) => (
            <li key={e.number}>
              <Link
                href={`/watch/tv/${id}?s=${season}&e=${e.number}`}
                className={`flex gap-4 p-3 transition hover:bg-white/10 ${
                  current?.number === e.number ? "bg-white/10" : ""
                }`}
              >
                <span className="w-6 shrink-0 self-center text-center text-xl text-gray-400">
                  {e.number}
                </span>
                <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded bg-white/10 md:w-44">
                  {e.still && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={e.still} alt={e.name} className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex justify-between gap-4">
                    <h3 className="font-semibold">{e.name}</h3>
                    {e.runtime && (
                      <span className="shrink-0 text-sm text-gray-400">{e.runtime}m</span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-gray-400">{e.overview}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

export default function WatchShow({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ s?: string; e?: string }>;
}) {
  return (
    <Suspense
      fallback={<main className="min-h-screen bg-black p-12 text-white">Loading…</main>}
    >
      <Content params={params} searchParams={searchParams} />
    </Suspense>
  );
}