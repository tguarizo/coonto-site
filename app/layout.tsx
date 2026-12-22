import type { Metadata } from "next";
import "./globals.css";
import "./site.css";
import { COONTO_VERSION } from "@/lib/version";
import { WebMcpTools } from "@/components/webmcp-tools";
import { PwaRegistrar } from "@/components/pwa-registrar";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${process.env.DOMAIN || "coonto.com"}`),
  openGraph: { type: "website", locale: "pt_BR", siteName: "Coonto" },
  title: "Coonto — Você decide, a história responde.",
  description: "Clássicos da literatura em forma de história interativa: você entra na trama, decide e entende a obra para a prova.",
  icons: { icon: "/favicon.png", shortcut: "/favicon.png" },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><WebMcpTools /><PwaRegistrar />{children}<div className="coonto-version" aria-label={`Versão do Coonto: ${COONTO_VERSION}`}>Coonto v{COONTO_VERSION}</div></body></html>;
}
