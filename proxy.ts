import { NextResponse, type NextRequest } from "next/server";
import { istGeloeschterTestanbieter, zielFuerAlteUrl } from "@/lib/weiterleitungen";

// Alte Adressen aus der Google Search Console, Regeln in lib/weiterleitungen.ts:
// 410 für die gelöschten Testanbieter, sonst 301 in einem Schritt auf ein Ziel mit Status 200.

const GONE_HTML = `<!doctype html>
<html lang="de">
<head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Seite entfernt | Baumarkt Niederrhein</title></head>
<body><h1>Diese Seite gibt es nicht mehr</h1><p><a href="/">Zur Startseite von Baumarkt Niederrhein</a></p></body>
</html>`;

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (istGeloeschterTestanbieter(pathname)) {
    return new Response(GONE_HTML, {
      status: 410,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }

  const ziel = zielFuerAlteUrl(pathname, searchParams);
  if (!ziel) return;
  return NextResponse.redirect(new URL(ziel, request.nextUrl.origin), 301);
}

export const config = {
  matcher: [
    "/team",
    "/team/:path*",
    "/anbieter/:slug",
    "/agb",
    { source: "/:path*", has: [{ type: "query", key: "kategorie" }] },
  ],
};
