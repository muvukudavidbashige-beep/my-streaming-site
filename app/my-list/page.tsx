"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ListButton from "@/components/ListButton";
import { watchHref } from "@/data/movies";
import { useApp } from "@/lib/store";

export default function MyListPage() {
  const { list, active } = useApp();
  const items = list.filter((m) => m.thumb);

  return (
    <main className="min-h-screen bg-[#141414] px-6 pb-16 pt-24 text-white md:px-12">
      <Navbar />
      <h1 className="mb-6 text-2xl font-semibold">
        My List{active ? ` · ${active.name}` : ""}
      </h1>

      {items.length === 0 ? (
        <p className="text-gray-400">
          Nothing here yet. Press the + on any title to add it.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {items.map((m) => (
            <div
              key={`${m.type ?? "movie"}-${m.id}`}
              className="relative aspect-video overflow-hidden rounded transition-transform duration-200 hover:z-10 hover:scale-105"
            >
              <Link href={watchHref(m)} className="absolute inset-0 block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.thumb} alt={m.title} className="h-full w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-2 pb-1.5 pt-6">
                  <span className="line-clamp-1 text-xs font-semibold drop-shadow">
                    {m.title}
                  </span>
                </div>
              </Link>
              <ListButton movie={m} className="absolute right-2 top-2 z-10" />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}