import ListButton from "@/components/ListButton";
import { Suspense } from "react";
import Link from "next/link";
import { movies } from "@/data/movies";

export const instant = false;

async function WatchContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return <main className="p-12 text-white">Title not found.</main>;
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex items-center gap-4 px-6 py-4">
        <Link href="/" className="text-gray-300 hover:text-white">
          ← Back
        </Link>
        <h1 className="text-xl font-bold">{movie.title}</h1>
        <ListButton movie={movie} variant="small" className="ml-auto" />
      </div>
      <video
        className="mx-auto aspect-video w-full max-w-5xl bg-black"
        controls
        autoPlay
        src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      />
      <p className="mx-auto max-w-5xl px-6 py-4 text-gray-300">
        {movie.description}
      </p>
    </main>
  );
}

export default function Watch({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={<main className="min-h-screen bg-black p-12 text-white">Loading…</main>}
    >
      <WatchContent params={params} />
    </Suspense>
  );
}