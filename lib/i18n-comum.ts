import type { Idioma } from "@/lib/i18n";

// Textos do cabeçalho, do rodapé e do formulário de proposta nas landings.
export type TextosComuns = {
  seletor: string; // rótulo acessível do seletor de idioma
  menu: string; abrirMenu: string; navPrincipal: string; inicio: string;
  corp: { como: string; relatorio: string; obras: string; ciclo: string; faq: string; educacional: string; proposta: string };
  edu: { como: string; obras: string; contato: string; empresas: string; proposta: string };
  rodape: {
    corpSobre: string; eduSobre: string; contato: string; whatsapp: string; vendas: string;
    corpLinks: { titulo: string; como: string; recebe: string; obras: string; ciclo: string; faq: string };
    comecar: string; experimentar: string; proposta: string; educacional: string;
    eduLer: string; eduComecar: string; eduComo: string; eduCoonto: string; eduCorporate: string;
    direitos: string; pagina: string; sistema: string; testes: string;
  };
  form: {
    ok: string; okP: string; voceE: string; empresa: string; publico: string; quem: string; escolaK: { sala: string; escola: string; rede: string; governo: string };
    nome: string; email: string; orgEmpresa: string; orgPublico: string; orgEscola: string; orgRede: string; orgGoverno: string;
    cargo: string; cargoCorp: string; cargoEdu: string; pessoasCorp: string; pessoasEdu: string; telefone: string; cidade: string;
    temaCorp: string; obrasEdu: string; enviando: string; enviar: string; erro: string;
  };
};

const en: TextosComuns = {
  seletor: "Language", menu: "Menu", abrirMenu: "Open menu", navPrincipal: "Main navigation", inicio: "Coonto · home",
  corp: { como: "How it works", relatorio: "Report", obras: "Stories", ciclo: "The cycle", faq: "FAQ", educacional: "Coonto Education", proposta: "Request a proposal" },
  edu: { como: "How it works", obras: "Stories", contato: "Contact", empresas: "For companies", proposta: "Request a proposal" },
  rodape: {
    corpSobre: "Coonto Corporate: literary classics to develop leaders. Read, decide and talk.", eduSobre: "Literary classics as interactive stories: you decide, the story responds.",
    contato: "Contact", whatsapp: "WhatsApp +55 11 99481-4644", vendas: "Sales +55 11 97379-8041",
    corpLinks: { titulo: "Corporate", como: "How it works", recebe: "What your organization receives", obras: "The stories", ciclo: "The 35-day cycle", faq: "FAQ" },
    comecar: "Get started", experimentar: "Try the short experience", proposta: "Request a proposal", educacional: "Coonto Education",
    eduLer: "Read", eduComecar: "Start The Alienist", eduComo: "How it works", eduCoonto: "Coonto", eduCorporate: "Coonto Corporate",
    direitos: "© 2026 Coonto, a company of the MMCenter group · Public-domain texts are reproduced unaltered, with credits.", pagina: "page", sistema: "system", testes: "test environment",
  },
  form: {
    ok: "Request received.", okP: "We will prepare the proposal and get in touch at the email you provided.", voceE: "You are from", empresa: "A company", publico: "A public body", quem: "Who is the license for?",
    escolaK: { sala: "One class (pilot)", escola: "A school", rede: "A school network", governo: "An education department" },
    nome: "Your name", email: "Email", orgEmpresa: "Company", orgPublico: "Public body or city hall", orgEscola: "School", orgRede: "Network or school group", orgGoverno: "Department or public body",
    cargo: "Your role", cargoCorp: "HR, people development, executive team…", cargoEdu: "Coordinator, principal, teacher…",
    pessoasCorp: "How many people will take part?", pessoasEdu: "About how many students?", telefone: "Phone or WhatsApp", cidade: "City and country",
    temaCorp: "What theme or situation would you like to work on?", obrasEdu: "Which stories interest you? (optional)", enviando: "Sending…", enviar: "Request a proposal", erro: "We could not send it. Check your connection and try again.",
  },
};

const es: TextosComuns = {
  seletor: "Idioma", menu: "Menú", abrirMenu: "Abrir menú", navPrincipal: "Navegación principal", inicio: "Coonto · inicio",
  corp: { como: "Cómo funciona", relatorio: "Informe", obras: "Obras", ciclo: "El ciclo", faq: "Preguntas", educacional: "Coonto Educación", proposta: "Pedir propuesta" },
  edu: { como: "Cómo funciona", obras: "Obras", contato: "Contacto", empresas: "Para empresas", proposta: "Pedir propuesta" },
  rodape: {
    corpSobre: "Coonto Corporate: clásicos de la literatura para desarrollar líderes. Leer, decidir y conversar.", eduSobre: "Clásicos de la literatura en forma de historia interactiva: tú decides, la historia responde.",
    contato: "Contacto", whatsapp: "WhatsApp +55 11 99481-4644", vendas: "Ventas +55 11 97379-8041",
    corpLinks: { titulo: "Corporate", como: "Cómo funciona", recebe: "Lo que recibe la organización", obras: "Las obras", ciclo: "El ciclo de 35 días", faq: "Preguntas frecuentes" },
    comecar: "Empezar", experimentar: "Probar la experiencia corta", proposta: "Solicitar propuesta", educacional: "Coonto Educación",
    eduLer: "Leer", eduComecar: "Empezar El alienista", eduComo: "Cómo funciona", eduCoonto: "Coonto", eduCorporate: "Coonto Corporate",
    direitos: "© 2026 Coonto, una empresa del grupo MMCenter · Los textos de las obras de dominio público se reproducen sin cambios, con sus créditos.", pagina: "página", sistema: "sistema", testes: "entorno de pruebas",
  },
  form: {
    ok: "Solicitud recibida.", okP: "Prepararemos la propuesta y nos pondremos en contacto al correo indicado.", voceE: "Usted es de", empresa: "Una empresa", publico: "Un organismo público", quem: "¿Para quién es la licencia?",
    escolaK: { sala: "Un grupo (piloto)", escola: "Una escuela", rede: "Una red de escuelas", governo: "Una secretaría de educación" },
    nome: "Su nombre", email: "Correo electrónico", orgEmpresa: "Empresa", orgPublico: "Organismo o municipio", orgEscola: "Escuela", orgRede: "Red o grupo escolar", orgGoverno: "Secretaría u organismo",
    cargo: "Su cargo", cargoCorp: "RR. HH., desarrollo de personas, dirección…", cargoEdu: "Coordinación, dirección, profesor…",
    pessoasCorp: "¿Cuántas personas participarán?", pessoasEdu: "¿Cuántos alumnos, aproximadamente?", telefone: "Teléfono o WhatsApp", cidade: "Ciudad y país",
    temaCorp: "¿Qué tema o situación quiere trabajar?", obrasEdu: "¿Qué obras le interesan? (opcional)", enviando: "Enviando…", enviar: "Solicitar propuesta", erro: "No se pudo enviar. Revise su conexión e intente de nuevo.",
  },
};

const ptPT: TextosComuns = {
  seletor: "Idioma", menu: "Menu", abrirMenu: "Abrir menu", navPrincipal: "Navegação principal", inicio: "Coonto · início",
  corp: { como: "Como funciona", relatorio: "Relatório", obras: "Obras", ciclo: "O ciclo", faq: "FAQ", educacional: "Coonto Educação", proposta: "Pedir proposta" },
  edu: { como: "Como funciona", obras: "Obras", contato: "Contacto", empresas: "Para empresas", proposta: "Pedir proposta" },
  rodape: {
    corpSobre: "Coonto Corporate: clássicos da literatura para desenvolver líderes. Ler, decidir e conversar.", eduSobre: "Clássicos da literatura em forma de história interativa: tu decides, a história responde.",
    contato: "Contacto", whatsapp: "WhatsApp +55 11 99481-4644", vendas: "Vendas +55 11 97379-8041",
    corpLinks: { titulo: "Corporate", como: "Como funciona", recebe: "O que a organização recebe", obras: "As obras", ciclo: "O ciclo de 35 dias", faq: "Perguntas frequentes" },
    comecar: "Começar", experimentar: "Fazer a experiência curta", proposta: "Pedir proposta", educacional: "Coonto Educação",
    eduLer: "Ler", eduComecar: "Começar O Alienista", eduComo: "Como funciona", eduCoonto: "Coonto", eduCorporate: "Coonto Corporate",
    direitos: "© 2026 Coonto, uma empresa do grupo MMCenter · Os textos das obras em domínio público são reproduzidos sem alterações, com os créditos.", pagina: "página", sistema: "sistema", testes: "ambiente de testes",
  },
  form: {
    ok: "Pedido recebido.", okP: "Vamos preparar a proposta e entrar em contacto através do e-mail indicado.", voceE: "Representa", empresa: "Uma empresa", publico: "Um organismo público", quem: "Para quem é a licença?",
    escolaK: { sala: "Uma turma (piloto)", escola: "Uma escola", rede: "Um agrupamento de escolas", governo: "Uma autarquia ou entidade pública" },
    nome: "O seu nome", email: "E-mail", orgEmpresa: "Empresa", orgPublico: "Organismo ou câmara municipal", orgEscola: "Escola", orgRede: "Agrupamento ou entidade", orgGoverno: "Autarquia ou entidade",
    cargo: "O seu cargo", cargoCorp: "RH, desenvolvimento de pessoas, administração…", cargoEdu: "Coordenação, direção, professor…",
    pessoasCorp: "Quantas pessoas vão participar?", pessoasEdu: "Quantos alunos, aproximadamente?", telefone: "Telefone ou WhatsApp", cidade: "Cidade e país",
    temaCorp: "Que tema ou situação quer trabalhar?", obrasEdu: "Que obras lhe interessam? (opcional)", enviando: "A enviar…", enviar: "Pedir proposta", erro: "Não foi possível enviar. Verifique a ligação e tente novamente.",
  },
};

// Português do Brasil não usa este arquivo: o cabeçalho, o rodapé e o formulário mantêm os textos originais.
export const TEXTOS_COMUNS: Record<Exclude<Idioma, "pt-BR">, TextosComuns> = { "pt-PT": ptPT, en, es };
