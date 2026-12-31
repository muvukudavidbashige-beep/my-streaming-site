import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Browse from "@/components/Browse";
import { getMovieRows, getShowRows } from "@/lib/tmdb";

async function Content() {
  const [movieRows, showRows] = await Promise.all([getMovieRows(), getShowRows()]);

  const rows = [];
  const longest = Math.max(movieRows.length, showRows.length);
  for (let i = 0; i < longest; i++) {
    if (movieRows[i]) rows.push(movieRows[i]);
    if (showRows[i]) rows.push(showRows[i]);
  }

  return <Browse rows={rows} />;
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <Navbar />
      <Suspense fallback={<div className="h-screen" />}>
        <Content />
      </Suspense>
      <footer className="px-6 py-10 text-xs text-gray-500 md:px-12">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </footer>
    </main>
  );
}