import { NextResponse, type NextRequest } from "next/server";

// corporate.coonto.com mostra a página do Coonto Corporate na raiz; o resto do site é o mesmo.
const corporateDomain = () => (process.env.CORPORATE_DOMAIN || "corporate.coonto.com").toLowerCase();

export function proxy(request: NextRequest) {
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(":")[0].toLowerCase();
  if (host === corporateDomain() && request.nextUrl.pathname === "/") {
    const url = request.nextUrl.clone(); url.pathname = "/corporate";
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/"] };
