import { CvHeader } from "@/components/cv-header";
import { CvFooter } from "@/components/cv-footer";
import { obras, lerHref } from "@/lib/site";

export const metadata = { title: "O Alienista, de Machado de Assis — Coonto" };

export default function Alienista() {
  const o = obras[0];
  const img = (f: string) => `/ler/img/alienista/${f}`;
  return <main className="cv cv-claro">
    <CvHeader atual="/obras" />
    <section className="cv-hero cv-dark"><div className="cv-wrap cv-hero-in">
      <div><p className="cv-kicker">{o.autor} · {o.ano}</p><h1>{o.titulo}</h1>
        <p className="cv-lead" style={{ marginTop: 22 }}>Simão Bacamarte volta da Europa e abre em Itaguaí a Casa Verde, um hospício para estudar a loucura. Aos poucos, a vila inteira vai parar lá dentro. Quem decide o que é normal?</p>
        <div className="cv-facts"><span>{o.capitulos} capítulos</span><span>cerca de {o.minutos} min</span><span>5 finais possíveis</span><span>trechos originais</span></div>
        <div className="cv-actions"><a className="cv-btn cv-btn-main" href={lerHref(o.chave)}>Ler agora</a><a className="cv-btn cv-btn-line" href="/licencas">Licenças</a></div></div>
      <figure className="cv-hero-art"><img src={o.imagem} alt="A Casa Verde ao entardecer" /><figcaption><strong>A Casa Verde</strong><span>Itaguaí, nos tempos do vice-rei</span></figcaption></figure>
    </div></section>
    <section className="cv-sec"><div className="cv-wrap cv-split">
      <div><p className="cv-kicker">O que você vai viver</p><h2>Confiar, questionar ou proteger?</h2>
        <ul className="cv-list"><li>Você acompanha a vila pelos olhos de Tomé, o tipógrafo.</li><li>Em cada decisão, sua postura muda o poder do médico, a liberdade da vila e o senso crítico do povo.</li><li>No fim, um de cinco finais, e a comparação com o final que Machado escreveu.</li><li>{o.provas}</li></ul></div>
      <figure className="cv-hero-art" style={{ aspectRatio: "16/10" }}><img src={img("Navio à vela se aproxima do porto.jpg")} alt="Navio chegando ao porto" /><figcaption><strong>O doutor chega de navio</strong><span>A primeira cena</span></figcaption></figure>
    </div></section>
    <CvFooter />
  </main>;
}
