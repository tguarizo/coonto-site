import { COONTO_VERSION, LANDING_VERSIONS, isTestEnvironment } from "@/lib/version";

export function CvFooter({ linha = "literatura", foraDaLanding = false }: { linha?: "literatura" | "corporate"; foraDaLanding?: boolean }) {
  const m = process.env.CORPORATE_DOMAIN && process.env.DOMAIN ? `https://${process.env.DOMAIN}` : "";
  const c = process.env.CORPORATE_DOMAIN ? `https://${process.env.CORPORATE_DOMAIN}/` : "/corporate";
  const corp = linha === "corporate";
  const a = (h: string) => foraDaLanding ? `${process.env.CORPORATE_DOMAIN ? "/" : "/corporate"}${h}` : h;
  const nr1 = process.env.CORPORATE_DOMAIN ? "/nr-1" : "/corporate/nr-1";
  const contato = <div><strong>Contato</strong><a href="https://wa.me/5511994814644" target="_blank" rel="noopener">WhatsApp (11) 99481-4644</a><a href="tel:+5511973798041">Vendas (11) 97379-8041</a><a href="mailto:vendas@coonto.com">vendas@coonto.com</a><a href="mailto:parceiros@coonto.com">parceiros@coonto.com</a><a href="mailto:financeiro@coonto.com">financeiro@coonto.com</a></div>;
  return <footer className="cv-foot"><div className="cv-wrap">
    {corp ? <div className="cv-foot-in">
      <div><img src="/images/coonto-logo.png" alt="Coonto" /><p>Coonto Corporate: clássicos da literatura para desenvolver líderes. Ler, decidir e conversar.</p></div>
      <div><strong>Corporate</strong><a href={a("#como")}>Como funciona</a><a href={a("#relatorio")}>O que a organização recebe</a><a href={a("#exemplo")}>As obras</a><a href={a("#formatos")}>O ciclo de 35 dias</a><a href={a("#faq")}>Perguntas frequentes</a><a href={nr1}>Coonto e a NR-1</a></div>
      <div><strong>Começar</strong><a href={process.env.CORPORATE_DOMAIN ? "/experimentar" : "/corporate/experimentar"}>Experimentar O Alienista</a><a href={a("#proposta")}>Solicitar proposta</a><a href={`${m}/`}>Coonto Educacional</a></div>
      {contato}
    </div> : <div className="cv-foot-in">
      <div><img src="/images/coonto-logo.png" alt="Coonto" /><p>Clássicos da literatura em forma de história interativa: você decide, a história responde.</p></div>
      <div><strong>Ler</strong><a href={`${m}/obras`}>Obras</a><a href={`${m}/ler/index.html?obra=alienista&linha=literatura`}>Começar O Alienista</a><a href={`${m}/como-funciona`}>Como funciona</a></div>
      <div><strong>Licenças</strong><a href={`${m}/alunos`}>Para alunos</a><a href={`${m}/escolas`}>Para escolas e redes</a><a href={`${m}/licencas`}>Anual e Passe Vestibular</a><a href={`${m}/proposta`}>Solicitar proposta</a></div>
      <div><strong>Coonto</strong><a href={`${m}/parceiros`}>Parceiros e criadores</a><a href={c}>Coonto Corporate</a><a href={`${m}/ajuda`}>Ajuda</a><a href={`${m}/login?return_to=%2Fambientes`}>Entrar</a></div>
      {contato}
    </div>}
    <small>© 2026 Coonto, uma empresa do grupo MMCenter · Os textos das obras em domínio público são reproduzidos sem alteração, com os créditos.</small>
    <small className="cv-ver">{linha === "corporate" ? "Coonto Corporate" : "Coonto Literatura"} · página v{LANDING_VERSIONS[linha]} · sistema v{COONTO_VERSION}{isTestEnvironment() ? " · ambiente de testes" : ""}</small>
  </div></footer>;
}
