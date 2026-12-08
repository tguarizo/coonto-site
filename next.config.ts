import type { NextConfig } from "next";

// Endereços antigos do site levam às páginas novas (o banco e as áreas logadas não mudam).
const redirects = [
  ["/catalogo", "/obras"],
  ["/obra/o-alienista", "/obras/o-alienista"],
  ["/leitura/o-alienista", "/ler/index.html?obra=alienista&linha=literatura"],
  ["/texto/o-alienista", "/obras/o-alienista"],
  ["/experiencia-viva/:path*", "/obras/o-alienista"],
  ["/para-leitores", "/alunos"],
  ["/para-educadores/:path*", "/escolas"],
  ["/para-educadores", "/escolas"],
  ["/licencas-institucionais", "/licencas"],
  ["/ler", "/ler/index.html"],
] as const;

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: { useTypeScriptCli: false },
  outputFileTracingIncludes: { "/api/works/o-alienista": ["./content/Coonto_O_Alienista.html"], "/api/login-art/*": ["./content/Coonto_O_Alienista.html"] },
  async redirects() {
    return redirects.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
