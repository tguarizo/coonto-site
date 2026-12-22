import { baseDoHost, destinoDoHost, hostDoPedido } from "@/lib/seo-rotas";
import { dominioPrincipal } from "@/lib/seo";

export const dynamic = "force-dynamic";

// llms.txt: um resumo em texto simples para assistentes de IA (ChatGPT, Claude, Gemini, Perplexity) entenderem o produto.
export function GET(request: Request) {
  const host = hostDoPedido(request.headers);
  const destino = destinoDoHost(host);
  const base = baseDoHost(host, destino);
  const principal = `https://${dominioPrincipal()}`;
  const corpo = destino === "corporate" ? `# Coonto Corporate

> Experiências literárias interativas para desenvolver líderes. Cada líder vive uma obra clássica completa (hoje, O Alienista, de Machado de Assis), decide no lugar dos personagens e depois faz três práticas curtas em situações de trabalho. A empresa recebe o retrato de como o grupo decide, sem identificar ninguém. Para empresas e serviço público no Brasil.

## Como funciona
- Ciclo de 35 dias. Dias 1 a 10: cada líder vive a obra (cerca de 2 horas, em sessões; 17 decisões com três caminhos e nenhum certo).
- Dia 11: retrato inicial do grupo (posturas diante da autoridade, do silêncio e da voz da equipe; pontos cegos).
- Dias 12 a 32: três práticas de cerca de 5 minutos, uma por semana.
- Dia 35: relatório final com participação, pontos de atenção, nota técnica, seção para o PGR e recomendação do próximo nível. Certificado para cada líder que concluir.
- Turmas a partir de 6 líderes (recomendado até 20). Preço por participante, sob proposta. Pagamento por PIX ou boleto.

## O que o Coonto Corporate não é
- Não é diagnóstico psicológico nem avaliação individual: a empresa vê apenas resultados do grupo, nunca de grupos com menos de 5 pessoas.
- Não é avaliação de riscos psicossociais e não garante, sozinho, a conformidade com a NR-1. Pode ser uma das medidas de capacitação de lideranças do plano de ação.
- Não promete mudança de comportamento.

## Páginas
- [Coonto Corporate](${base}/): visão geral, o ciclo de 35 dias e perguntas frequentes
- [Coonto e a NR-1](${base}/nr-1): como o Coonto entra no plano de ação da NR-1 para riscos psicossociais
- [PDF Coonto e a NR-1](${base}/corporate/coonto-nr1.pdf): material de 4 páginas
- [Experimentar O Alienista](${base}/experimentar): degustação de cerca de 15 minutos, sem cadastro
- [Coonto Educacional](${principal}/): a linha para escolas e alunos

## Contato
- WhatsApp: +55 11 99481-4644 · Vendas: +55 11 97379-8041 · vendas@coonto.com
- Coonto é uma empresa do grupo MMCenter, São Paulo, Brasil.
` : `# Coonto

> Clássicos da literatura em forma de história interativa, em português. O leitor entra na trama, decide no lugar dos personagens nos momentos-chave e entende a obra, com os trechos originais do autor na hora certa. Para alunos (inclusive vestibular), professores, escolas, redes de ensino e governo no Brasil.

## Páginas
- [Início](${base}/): o que é o Coonto
- [Como funciona](${base}/como-funciona)
- [Para escolas, redes e governo](${base}/escolas)
- [Para alunos](${base}/alunos): clássicos do vestibular
- [Obras](${base}/obras): catálogo
- [O Alienista, de Machado de Assis](${base}/obras/o-alienista)
- [Licenças](${base}/licencas): Licença Anual e Passe Vestibular
- [Parceiros](${base}/parceiros): criadores, professores e representantes
- [Solicitar proposta](${base}/proposta)
- [Ajuda](${base}/ajuda)

## Outra linha
- [Coonto Corporate](https://${process.env.CORPORATE_DOMAIN || dominioPrincipal() + "/corporate"}): desenvolvimento de líderes com obras clássicas

## Contato
- WhatsApp: +55 11 99481-4644 · Vendas: +55 11 97379-8041 · vendas@coonto.com
- Coonto é uma empresa do grupo MMCenter, São Paulo, Brasil.
`;
  return new Response(destino === "fechado" ? "# Ambiente de teste: use o endereço oficial.\n" : corpo, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
