import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type") === "tv" ? "tv" : "movie";
  const id = Number(req.nextUrl.searchParams.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ logo: null }, { status: 400 });
  }

  const res = await fetch(
    `https://api.themoviedb.org/3/${type}/${id}/images?include_image_language=en,null`,
    {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
        accept: "application/json",
      },
      next: { revalidate: 86400 },
    }
  );

  let logo: string | null = null;

  if (res.ok) {
    const data = await res.json();
    const logos = (data.logos ?? []) as {
      file_path: string;
      iso_639_1: string | null;
      vote_average: number;
    }[];

    // English logos first, then the highest rated
    const best = [...logos].sort(
      (a, b) =>
        (b.iso_639_1 === "en" ? 1 : 0) - (a.iso_639_1 === "en" ? 1 : 0) ||
        b.vote_average - a.vote_average
    )[0];

    if (best) {
      const size = best.file_path.endsWith(".svg") ? "original" : "w300";
      logo = `https://image.tmdb.org/t/p/${size}${best.file_path}`;
    }
  }

  return NextResponse.json(
    { logo },
    {
      headers: {
        "Cache-Control":
          "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}