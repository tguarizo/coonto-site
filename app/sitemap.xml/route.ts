import { baseDoHost, destinoDoHost, hostDoPedido, paginasCorporate, paginasPrincipal } from "@/lib/seo-rotas";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const host = hostDoPedido(request.headers);
  const destino = destinoDoHost(host);
  const base = baseDoHost(host, destino);
  const paginas = destino === "fechado" ? [] : destino === "corporate" ? paginasCorporate : paginasPrincipal;
  const hoje = new Date().toISOString().slice(0, 10);
  const urls = paginas.map(p => `  <url><loc>${base}${p.caminho === "/" ? "/" : p.caminho}</loc><lastmod>${hoje}</lastmod><priority>${p.prioridade.toFixed(1)}</priority></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
