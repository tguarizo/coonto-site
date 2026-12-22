import { seo } from "@/lib/seo";
import {SiteHeader} from '@/components/site-header';
import {SiteFooter} from '@/components/site-footer';
import {CoontoHelp} from '@/components/coonto-help';

export const metadata = seo({ linha: "literatura", caminho: "/ajuda", titulo: "Ajuda — Coonto", descricao: "Perguntas frequentes e orientações para usar o Coonto: acesso, leitura, licenças e escolas." });
export default function Ajuda(){return <main className="page"><SiteHeader/><div className="content explain-coonto"><h1>Ajuda Coonto</h1><p>Escolha uma orientação para usar a plataforma, preparar uma aula ou continuar sua leitura.</p><CoontoHelp/></div><SiteFooter/></main>;}
