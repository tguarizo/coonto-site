import { baseDoHost, destinoDoHost, hostDoPedido, privados, robosIA } from "@/lib/seo-rotas";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const host = hostDoPedido(request.headers);
  const destino = destinoDoHost(host);
  if (destino === "fechado") return new Response("# Ambiente de teste ou área interna: fora dos buscadores.\nUser-agent: *\nDisallow: /\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
  const regras = ["Allow: /", ...privados.map(p => `Disallow: ${p}`)].join("\n");
  const grupos = [...robosIA, "*"].map(ua => `User-agent: ${ua}\n${regras}`).join("\n\n");
  const base = baseDoHost(host, destino);
  const corpo = `# Coonto: buscadores e assistentes de IA são bem-vindos nas páginas públicas.\n# Resumo para IAs: ${base}/llms.txt\n\n${grupos}\n\nSitemap: ${base}/sitemap.xml\n`;
  return new Response(corpo, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
