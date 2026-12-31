import { Movie } from "@/data/movies";

const BASE = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p";

type Kind = "movie" | "tv";

type TmdbItem = {
  id: number;
  title?: string;
  name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  media_type?: string;
};

const headers = {
  Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
  accept: "application/json",
};

function toMovie(m: TmdbItem, category: string, type: Kind): Movie {
  return {
    id: m.id,
    title: m.title ?? m.name ?? "Untitled",
    description: m.overview,
    category,
    from: "#1f2937",
    to: "#0b0f19",
    poster: m.poster_path ? `${IMG}/w342${m.poster_path}` : undefined,
    backdrop: m.backdrop_path ? `${IMG}/original${m.backdrop_path}` : undefined,
    thumb: m.backdrop_path ? `${IMG}/w500${m.backdrop_path}` : undefined,
    type,
  };
}

async function list(
  path: string,
  category: string,
  pages = 1,
  type: Kind = "movie"
): Promise<Movie[]> {
  const sep = path.includes("?") ? "&" : "?";
  const responses = await Promise.all(
    Array.from({ length: pages }, (_, i) =>
      fetch(`${BASE}${path}${sep}page=${i + 1}`, { headers })
        .then((r) => (r.ok ? r.json() : { results: [] }))
        .catch(() => ({ results: [] }))
    )
  );

  const seen = new Set<number>();
  const out: Movie[] = [];
  for (const data of responses) {
    for (const m of data.results ?? []) {
      if (!seen.has(m.id)) {
        seen.add(m.id);
        out.push(toMovie(m, category, type));
      }
    }
  }
  return out;
}

const MOVIE_ROWS: [string, string][] = [
  ["Trending", "/trending/movie/week"],
  ["Top Searches", "/movie/popular"],
  ["We Think You'll Love These", "/movie/top_rated"],
  ["New Releases", "/movie/now_playing"],
  ["Coming Soon", "/movie/upcoming"],
  ["Action & Adventure", "/discover/movie?with_genres=28%7C12"],
  ["Comedies", "/discover/movie?with_genres=35"],
  ["Horror", "/discover/movie?with_genres=27"],
  ["Sci-Fi & Fantasy", "/discover/movie?with_genres=878%7C14"],
  ["Thrillers", "/discover/movie?with_genres=53"],
  ["Dramas", "/discover/movie?with_genres=18"],
  ["Romance", "/discover/movie?with_genres=10749"],
  ["Animation", "/discover/movie?with_genres=16"],
  ["Japanese Anime", "/discover/movie?with_genres=16&with_original_language=ja"],
  ["Family Favourites", "/discover/movie?with_genres=10751"],
  ["Documentaries", "/discover/movie?with_genres=99"],
  ["Critically Acclaimed", "/discover/movie?sort_by=vote_average.desc&vote_count.gte=5000"],
];

const SHOW_ROWS: [string, string][] = [
  ["Trending Shows", "/trending/tv/week"],
  ["Popular Shows", "/tv/popular"],
  ["Top Rated Shows", "/tv/top_rated"],
  ["On Air Now", "/tv/on_the_air"],
  ["Airing Today", "/tv/airing_today"],
  ["Action & Adventure Series", "/discover/tv?with_genres=10759"],
  ["Comedy Series", "/discover/tv?with_genres=35"],
  ["Crime Series", "/discover/tv?with_genres=80"],
  ["Drama Series", "/discover/tv?with_genres=18"],
  ["Sci-Fi & Fantasy Series", "/discover/tv?with_genres=10765"],
  ["Mystery Series", "/discover/tv?with_genres=9648"],
  ["Anime Series", "/discover/tv?with_genres=16&with_original_language=ja"],
  ["Kids & Family Shows", "/discover/tv?with_genres=10762%7C10751"],
  ["Reality TV", "/discover/tv?with_genres=10764"],
  ["Documentary Series", "/discover/tv?with_genres=99"],
];

async function buildRows(defs: [string, string][], type: Kind) {
  const rows = await Promise.all(
    defs.map(async ([title, path]) => ({
      title,
      items: await list(path, title, 2, type),
    }))
  );
  return rows.filter((r) => r.items.length > 0);
}

export const getMovieRows = () => buildRows(MOVIE_ROWS, "movie");
export const getShowRows = () => buildRows(SHOW_ROWS, "tv");

export async function searchAll(query: string): Promise<Movie[]> {
  const res = await fetch(
    `${BASE}/search/multi?query=${encodeURIComponent(query)}&include_adult=false`,
    { headers }
  );
  if (!res.ok) return [];
  const data = await res.json();
  return (data.results ?? [])
    .filter((m: TmdbItem) => m.media_type === "movie" || m.media_type === "tv")
    .map((m: TmdbItem) => toMovie(m, "Search", m.media_type as Kind));
}

export async function getRelated(id: number, type: Kind): Promise<Movie[]> {
  const [recommended, similar] = await Promise.all([
    list(`/${type}/${id}/recommendations`, "Related", 1, type),
    list(`/${type}/${id}/similar`, "Related", 1, type),
  ]);
  return [...recommended, ...similar];
}

export async function getMovie(id: string): Promise<Movie | null> {
  const res = await fetch(`${BASE}/movie/${id}`, { headers });
  if (!res.ok) return null;
  return toMovie(await res.json(), "Movie", "movie");
}

export async function getShow(
  id: string
): Promise<(Movie & { seasonNumbers: number[] }) | null> {
  const res = await fetch(`${BASE}/tv/${id}`, { headers });
  if (!res.ok) return null;
  const data = await res.json();
  const seasonNumbers: number[] = (data.seasons ?? [])
    .map((s: { season_number: number }) => s.season_number)
    .filter((n: number) => n > 0);
  return { ...toMovie(data, "Show", "tv"), seasonNumbers };
}

export type Episode = {
  number: number;
  name: string;
  overview: string;
  still?: string;
  runtime?: number;
};

export async function getSeason(id: string, season: number): Promise<Episode[]> {
  const res = await fetch(`${BASE}/tv/${id}/season/${season}`, { headers });
  if (!res.ok) return [];
  const data = await res.json();
  return (data.episodes ?? []).map(
    (e: {
      episode_number: number;
      name: string;
      overview: string;
      still_path: string | null;
      runtime: number | null;
    }) => ({
      number: e.episode_number,
      name: e.name,
      overview: e.overview,
      still: e.still_path ? `${IMG}/w300${e.still_path}` : undefined,
      runtime: e.runtime ?? undefined,
    })
  );
}