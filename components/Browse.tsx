import Hero from "@/components/Hero";
import Row from "@/components/Row";
import { Movie } from "@/data/movies";

export default function Browse({
  rows,
}: {
  rows: { title: string; items: Movie[] }[];
}) {
  const heroes = (rows[0]?.items ?? []).filter((m) => m.backdrop).slice(0, 5);

  if (heroes.length === 0) {
    return (
      <p className="p-12 pt-32">
        Couldn&apos;t load titles. Check TMDB_TOKEN in .env.local and restart the server.
      </p>
    );
  }

  return (
    <>
      <Hero movies={heroes} />
      <div className="relative z-10 -mt-32">
        {rows.map((r) => (
          <Row key={r.title} title={r.title} items={r.items} />
        ))}
      </div>
    </>
  );
}