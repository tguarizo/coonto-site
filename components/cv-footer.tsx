import { COONTO_VERSION, LANDING_VERSIONS, isTestEnvironment } from "@/lib/version";

export function CvFooter({ linha = "literatura" }: { linha?: "literatura" | "corporate" }) {
  const m = process.env.CORPORATE_DOMAIN && process.env.DOMAIN ? `https://${process.env.DOMAIN}` : "";
  const c = process.env.CORPORATE_DOMAIN ? `https://${process.env.CORPORATE_DOMAIN}/` : "/corporate";
  return <footer className="cv-foot"><div className="cv-wrap">
    <div className="cv-foot-in">
      <div><img src="/images/coonto-logo.png" alt="Coonto" /><p>Clássicos da literatura em forma de história interativa: você decide, a história responde.</p></div>
      <div><strong>Ler</strong><a href={`${m}/obras`}>Obras</a><a href={`${m}/ler/index.html?obra=alienista&linha=literatura`}>Começar O Alienista</a><a href={`${m}/como-funciona`}>Como funciona</a></div>
      <div><strong>Licenças</strong><a href={`${m}/alunos`}>Para alunos</a><a href={`${m}/escolas`}>Para escolas e redes</a><a href={`${m}/licencas`}>Anual e Passe Vestibular</a><a href={`${m}/proposta`}>Solicitar proposta</a></div>
      <div><strong>Coonto</strong><a href={`${m}/parceiros`}>Parceiros e criadores</a><a href={c}>Coonto Corporate</a><a href={`${m}/ajuda`}>Ajuda</a><a href={`${m}/login?return_to=%2Fambientes`}>Entrar</a></div>
    </div>
    <small>© 2026 Coonto · Os textos das obras em domínio público são reproduzidos sem alteração, com os créditos.</small>
    <small className="cv-ver">{linha === "corporate" ? "Coonto Corporate" : "Coonto Literatura"} · página v{LANDING_VERSIONS[linha]} · sistema v{COONTO_VERSION}{isTestEnvironment() ? " · ambiente de testes" : ""}</small>
  </div></footer>;
}
