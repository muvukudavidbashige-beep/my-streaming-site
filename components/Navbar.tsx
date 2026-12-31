"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/lib/store";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Movies" },
  { href: "/shows", label: "Shows" },
  { href: "/my-list", label: "My List" },
];

export default function Navbar() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const { profiles, active, selectProfile, switchProfile } = useApp();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between bg-black px-6 py-4 md:px-12">
      <div className="flex items-center gap-8">
        {/* Your name and colour */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-wide text-blue-500"
        >
          MODO
        </Link>
        <ul className="hidden gap-5 text-sm md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={
                  pathname === l.href
                    ? "font-semibold text-white"
                    : "text-gray-300 hover:text-white"
                }
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-200">
        <form onSubmit={onSubmit}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies…"
            className="w-36 rounded border border-white/30 bg-black/60 px-3 py-1.5 text-sm text-white placeholder-gray-400 outline-none transition-all focus:w-56 focus:border-white md:w-48 md:focus:w-72"
          />
        </form>

        {/* Profile menu */}
        <div className="group relative">
          <button className="flex items-center gap-2" aria-label="Profiles">
            <span
              className="flex h-8 w-8 items-center justify-center rounded text-sm font-bold text-white"
              style={{ background: active?.color ?? "#2563eb" }}
            >
              {active?.name.charAt(0).toUpperCase() ?? "?"}
            </span>
            <span className="text-xs">▾</span>
          </button>

          <div className="invisible absolute right-0 top-full w-56 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
            <div className="rounded border border-white/10 bg-black/95 py-2 text-sm shadow-xl">
              {profiles
                .filter((p) => p.id !== active?.id)
                .map((p) => (
                  <button
                    key={p.id}
                    onClick={() => selectProfile(p.id)}
                    className="flex w-full items-center gap-3 px-4 py-2 text-left hover:bg-white/10"
                  >
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded text-xs font-bold text-white"
                      style={{ background: p.color }}
                    >
                      {p.name.charAt(0).toUpperCase()}
                    </span>
                    {p.name}
                  </button>
                ))}
              <button
                onClick={() => switchProfile(true)}
                className="block w-full px-4 py-2 text-left hover:bg-white/10"
              >
                Manage Profiles
              </button>
              <button
                onClick={() => switchProfile(false)}
                className="block w-full border-t border-white/10 px-4 py-2 text-left hover:bg-white/10"
              >
                Switch profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}