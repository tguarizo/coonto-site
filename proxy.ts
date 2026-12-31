import { NextResponse, type NextRequest } from "next/server";
import { destinoDoHost, privados } from "@/lib/seo-rotas";

// Dois endereços, um só sistema:
// - corporate.coonto.com mostra a página do Coonto Corporate na raiz e só serve o que ela usa
//   (player, imagens, vídeos, API). Qualquer outra página volta para o site principal.
// - no site principal, /corporate leva ao endereço do Corporate (quando ele estiver configurado).
const corporateDomain = () => (process.env.CORPORATE_DOMAIN || "").toLowerCase();
const mainDomain = () => (process.env.DOMAIN || "").toLowerCase();
const doCorporate = ["/robots.txt", "/sitemap.xml", "/llms.txt", "/corporate", "/ler", "/images", "/videos", "/api/propostas", "/api/leitura", "/api/auth", "/api/corporate", "/turma", "/convite", "/meu-ciclo", "/entrar", "/_next", "/favicon"];

// Landings em outros idiomas (o português do Brasil fica na raiz).
const idiomasLanding = ["/en", "/es", "/pt-pt"];

// Fora dos buscadores: ambientes de teste, áreas internas, o player (aplicativo) e as áreas privadas.
function semIndice(res: NextResponse, host: string, path: string) {
  const fora = destinoDoHost(host) === "fechado" || privados.some(p => path === p.replace(/\/$/, "") || path.startsWith(p.endsWith("/") ? p : p + "/")) || (path.startsWith("/ler/") && path.endsWith(".html"));
  if (fora) res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export function proxy(request: NextRequest) {
  const host0 = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(":")[0].toLowerCase();
  return semIndice(rota(request), host0, request.nextUrl.pathname);
}

function rota(request: NextRequest): NextResponse {
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(":")[0].toLowerCase();
  const path = request.nextUrl.pathname;
  const corp = corporateDomain(), main = mainDomain();
  if (corp && host === corp) {
    if (path === "/") { const url = request.nextUrl.clone(); url.pathname = "/corporate"; return NextResponse.rewrite(url); }
    if (path === "/experimentar") { const url = request.nextUrl.clone(); url.pathname = "/corporate/experimentar"; return NextResponse.rewrite(url); }
    if (path === "/nr-1") { const url = request.nextUrl.clone(); url.pathname = "/corporate/nr-1"; return NextResponse.rewrite(url); }
    if (idiomasLanding.includes(path)) { const url = request.nextUrl.clone(); url.pathname = `/corporate${path}`; return NextResponse.rewrite(url); }
    if (doCorporate.some(p => path === p || path.startsWith(p + "/") || path.startsWith(p + "."))) return NextResponse.next();
    if (main) return NextResponse.redirect(`https://${main}${path}${request.nextUrl.search}`, 308);
  }
  if (corp && main && host === main && path === "/corporate") return NextResponse.redirect(`https://${corp}/`, 308);
  if (corp && main && host === main && path === "/corporate/experimentar") return NextResponse.redirect(`https://${corp}/experimentar`, 308);
  if (corp && main && host === main && path === "/corporate/nr-1") return NextResponse.redirect(`https://${corp}/nr-1`, 308);
  if (corp && main && host === main && idiomasLanding.some(p => path === `/corporate${p}`)) return NextResponse.redirect(`https://${corp}${path.slice("/corporate".length)}`, 308);
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
