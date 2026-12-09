// Textos e regras comerciais do site novo. Preços e a data do Passe vêm do ambiente,
// para mudar sem nova versão. Sem preço definido, o site mostra "gratuito nesta fase".
export const site = {
  frase: "Você decide, a história responde.",
  definicao: "O Coonto transforma obras literárias em histórias interativas: você entra na trama, decide e vê as consequências. Assim o livro faz sentido, fica na memória e chega com você no dia da prova.",
};

export const licencas = {
  anualPreco: process.env.LICENCA_ANUAL_PRECO || "",
  passePreco: process.env.LICENCA_PASSE_PRECO || "",
  // data da última prova da temporada (AAAA-MM-DD)
  passeFim: process.env.LICENCA_PASSE_FIM || "",
};

export function passeFimTexto() {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(licencas.passeFim)) return "até a data da última prova da temporada";
  const [y, m, d] = licencas.passeFim.split("-");
  return `até ${d}/${m}/${y}, data da última prova da temporada`;
}

export const obras = [
  {
    slug: "o-alienista", chave: "alienista", titulo: "O Alienista", autor: "Machado de Assis", ano: 1882,
    linha: "Um médico, uma vila e uma pergunta: quem decide o que é normal?",
    imagem: "/ler/img/alienista/Casa Verde ao entardecer.jpg", minutos: 37, capitulos: 13,
    provas: "Presente em listas de leitura de vestibulares e muito usado no ensino médio.",
  },
] as const;

// Obras em produção: aparecem no catálogo, ainda sem botão de leitura.
export const emProducao = [
  { titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, selo: "Clássico de Machado",
    linha: "Bentinho, Capitu e a dúvida que atravessa o livro inteiro: traiu ou não traiu?" },
  { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", ano: 1899, selo: "Fuvest 2027 e 2028",
    linha: "Uma menina pobre no Rio do fim do século XIX e a educação como saída." },
] as const;

export const lerHref = (chave: string) => chave === "lideranca" ? `/ler/corporate.html?obra=${chave}` : `/ler/index.html?obra=${chave}&linha=literatura`;
