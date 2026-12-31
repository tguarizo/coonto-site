import { dominioCorporate, dominioPrincipal } from "@/lib/seo";

// Quem pode ser indexado, e o que entra no sitemap e no llms.txt, depende do endereço que recebeu o pedido.
export type Destino = "principal" | "corporate" | "fechado";

export function destinoDoHost(host: string): Destino {
  const h = host.split(":")[0].toLowerCase();
  const crm = (process.env.CRM_DOMAIN || "").toLowerCase();
  if (!h || h === "localhost" || /(^|[.-])dev([.-]|$)/.test(h) || (crm && h === crm) || h.startsWith("crm.")) return "fechado";
  if (dominioCorporate() && h === dominioCorporate()) return "corporate";
  return "principal";
}

/** Áreas privadas ou de uso interno: nunca vão para buscadores. */
export const privados = ["/backoffice", "/login", "/minha-biblioteca", "/ambientes", "/professor", "/gestao-escolar", "/gestao-rede", "/curadoria", "/checkout", "/pagamento", "/parceiro-comercial", "/api/", "/rc2-preview", "/pesquisa", "/atividades", "/offline", "/turma", "/convite", "/meu-ciclo", "/entrar"];

/** Robôs de busca e de IA que convidamos explicitamente. */
export const robosIA = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "DuckAssistBot", "meta-externalagent", "Amazonbot", "CCBot"];

export const paginasPrincipal: { caminho: string; prioridade: number }[] = [
  { caminho: "/", prioridade: 1 }, { caminho: "/como-funciona", prioridade: 0.8 }, { caminho: "/escolas", prioridade: 0.9 },
  { caminho: "/alunos", prioridade: 0.8 }, { caminho: "/obras", prioridade: 0.8 }, { caminho: "/obras/o-alienista", prioridade: 0.8 },
  { caminho: "/licencas", prioridade: 0.7 }, { caminho: "/parceiros", prioridade: 0.6 }, { caminho: "/proposta", prioridade: 0.6 }, { caminho: "/ajuda", prioridade: 0.5 },
  { caminho: "/pt-pt", prioridade: 0.7 }, { caminho: "/en", prioridade: 0.7 }, { caminho: "/es", prioridade: 0.7 },
];
export const paginasCorporate: { caminho: string; prioridade: number }[] = [
  { caminho: "/", prioridade: 1 }, { caminho: "/nr-1", prioridade: 0.9 }, { caminho: "/experimentar", prioridade: 0.7 }, { caminho: "/corporate/coonto-nr1.pdf", prioridade: 0.6 },
  { caminho: "/pt-pt", prioridade: 0.8 }, { caminho: "/en", prioridade: 0.8 }, { caminho: "/es", prioridade: 0.8 },
];

export const hostDoPedido = (h: Headers) => (h.get("x-forwarded-host") || h.get("host") || "").split(",")[0].trim();
export const baseDoHost = (host: string, d: Destino) => d === "corporate" ? `https://${dominioCorporate()}` : `https://${host.split(":")[0] || dominioPrincipal()}`;
