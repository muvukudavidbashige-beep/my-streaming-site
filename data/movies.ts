export type Movie = {
  id: number;
  title: string;
  description: string;
  category: string;
  from: string;
  to: string;
  backdrop?: string;
  poster?: string;
  thumb?: string;
   type?: "movie" | "tv";
}

export const movies: Movie[] = [
  { id: 1, title: "Midnight Run", description: "A getaway driver has one night to clear his name.", category: "Trending", from: "#7f1d1d", to: "#111827" },
  { id: 2, title: "Ocean Deep", description: "A research crew finds something ancient below the waves.", category: "Trending", from: "#0e7490", to: "#0f172a" },
  { id: 3, title: "Neon City", description: "In a city that never sleeps, one detective never stops.", category: "Trending", from: "#7e22ce", to: "#0f172a" },
  { id: 4, title: "Last Frontier", description: "Settlers push west into the unknown.", category: "Trending", from: "#b45309", to: "#1c1917" },
  { id: 5, title: "Paper Hearts", description: "Two strangers swap letters across a decade.", category: "Trending", from: "#be185d", to: "#1e1b4b" },
  { id: 6, title: "Iron Sky", description: "The last pilots defend the final city.", category: "Action", from: "#334155", to: "#020617" },
  { id: 7, title: "Rogue Signal", description: "A hacker uncovers a global conspiracy.", category: "Action", from: "#15803d", to: "#052e16" },
  { id: 8, title: "Blade Road", description: "A highway chase that spans three countries.", category: "Action", from: "#b91c1c", to: "#450a0a" },
  { id: 9, title: "Titan Fall", description: "Giants return and humanity has days to act.", category: "Action", from: "#4338ca", to: "#1e1b4b" },
  { id: 10, title: "The Quiet House", description: "Something is wrong with the new family home.", category: "Horror", from: "#3f3f46", to: "#09090b" },
  { id: 11, title: "Hollow Woods", description: "Campers realise they are not alone.", category: "Horror", from: "#14532d", to: "#022c22" },
  { id: 12, title: "Dead Signal", description: "The broadcast should have ended years ago.", category: "Horror", from: "#9f1239", to: "#0c0a09" },
]
export function watchHref(m: Movie) {
  return m.type === "tv" ? `/watch/tv/${m.id}` : `/watch/${m.id}`;
}