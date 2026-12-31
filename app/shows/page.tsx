import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Browse from "@/components/Browse";
import { getShowRows } from "@/lib/tmdb";


export const instant = false;

async function Content() {
  return <Browse rows={await getShowRows()} />;
}

export default function ShowsPage() {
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