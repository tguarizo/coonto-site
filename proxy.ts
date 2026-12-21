import { NextResponse, type NextRequest } from "next/server";

// Dois endereços, um só sistema:
// - corporate.coonto.com mostra a página do Coonto Corporate na raiz e só serve o que ela usa
//   (player, imagens, vídeos, API). Qualquer outra página volta para o site principal.
// - no site principal, /corporate leva ao endereço do Corporate (quando ele estiver configurado).
const corporateDomain = () => (process.env.CORPORATE_DOMAIN || "").toLowerCase();
const mainDomain = () => (process.env.DOMAIN || "").toLowerCase();
const doCorporate = ["/corporate", "/ler", "/images", "/videos", "/api/propostas", "/api/leitura", "/_next", "/favicon"];

export function proxy(request: NextRequest) {
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(":")[0].toLowerCase();
  const path = request.nextUrl.pathname;
  const corp = corporateDomain(), main = mainDomain();
  if (corp && host === corp) {
    if (path === "/") { const url = request.nextUrl.clone(); url.pathname = "/corporate"; return NextResponse.rewrite(url); }
    if (path === "/experimentar") { const url = request.nextUrl.clone(); url.pathname = "/corporate/experimentar"; return NextResponse.rewrite(url); }
    if (path === "/nr-1") { const url = request.nextUrl.clone(); url.pathname = "/corporate/nr-1"; return NextResponse.rewrite(url); }
    if (doCorporate.some(p => path === p || path.startsWith(p + "/") || path.startsWith(p + "."))) return NextResponse.next();
    if (main) return NextResponse.redirect(`https://${main}${path}${request.nextUrl.search}`, 307);
  }
  if (corp && main && host === main && path === "/corporate") return NextResponse.redirect(`https://${corp}/`, 307);
  if (corp && main && host === main && path === "/corporate/experimentar") return NextResponse.redirect(`https://${corp}/experimentar`, 307);
  if (corp && main && host === main && path === "/corporate/nr-1") return NextResponse.redirect(`https://${corp}/nr-1`, 307);
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
