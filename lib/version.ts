import packageInfo from "@/package.json";

/** Versão do sistema (site + CRM), a mesma do package.json. */
export const COONTO_VERSION = packageInfo.version;

/** Versão de cada landing page. Suba a cada mudança publicada: 1.0.1 correção, 1.1.0 novidade, 2.0.0 mudança grande.
 *  As versões dos players ficam no coonto-builder (player/versoes.json) e aparecem no próprio player. */
export const LANDING_VERSIONS = {
  literatura: "1.0.0",
  corporate: "1.2.0",
} as const;

export const isTestEnvironment = () => /^dev\.|\.dev\.|-dev\./.test(process.env.DOMAIN || "");
