import type { Idioma } from "@/lib/i18n";

// Textos da landing do Coonto Educacional (linha "literatura").
// Em português do Brasil a página leva às páginas de alunos, escolas e licenças;
// nos outros idiomas essas páginas ainda não existem, então as portas levam ao contato na própria página.
export type TextosLiteratura = {
  meta: { titulo: string; descricao: string };
  hero: { kicker: string; h1a: string; h1b: string; lead: string; comecar: string; como: string; nota: string; alt: string; aviso?: string };
  obraAlienista: { titulo: string; linha: string; meta: (cap: number, min: number) => string };
  como: { kicker: string; h2: string; passos: { t: string; p: string }[] };
  portas: { kicker: string; h2: string; itens: { t: string; p: string; b: string }[] };
  obras: { kicker: string; h2: string; ler: string; sobre: string; emProducao: string; producao: { titulo: string; autor: string; ano: number; selo: string; linha: string }[] };
  parceiro?: { h2: string; p: string; botao: string };
  cta?: { h2: string; p: string; licencas: string; proposta: string };
  contato?: { kicker: string; h2: string; lead: string; itens: string[] };
};

const ptBR: TextosLiteratura = {
  meta: { titulo: "Coonto — clássicos da literatura em forma de história interativa", descricao: "Você entra na trama, decide no lugar dos personagens e entende a obra. Clássicos como O Alienista, para alunos, professores e escolas." },
  hero: {
    kicker: "Literatura interativa", h1a: "Você decide, ", h1b: "a história responde.",
    lead: "O Coonto transforma obras literárias em histórias interativas: você entra na trama, decide e vê as consequências. Assim o livro faz sentido, fica na memória e chega com você no dia da prova.",
    comecar: "Começar O Alienista", como: "Como funciona", nota: "Sem cadastro para experimentar · celular, tablet ou computador",
    alt: "A Casa Verde, em Itaguaí, ao entardecer",
  },
  obraAlienista: { titulo: "O Alienista", linha: "Um médico, uma vila e uma pergunta: quem decide o que é normal?", meta: (c, m) => `${c} capítulos · cerca de ${m} minutos` },
  como: {
    kicker: "Como funciona", h2: "Ler, decidir e entender.",
    passos: [
      { t: "Entre na história", p: "A obra vira cenas com imagem, narração e as falas dos personagens. Os trechos originais do autor aparecem na hora certa." },
      { t: "Decida", p: "Nos momentos-chave, você escolhe: confiar, questionar ou proteger. Cada escolha muda o rumo da sua leitura." },
      { t: "Entenda a obra", p: "No fim, você vê onde suas decisões levaram e compara com o que o autor escreveu. É isso que fica na memória para a prova." },
    ],
  },
  portas: {
    kicker: "Para quem", h2: "Escolha sua porta.",
    itens: [
      { t: "Alunos e famílias", p: "Prepare-se para o vestibular lendo os clássicos de um jeito que fica na cabeça.", b: "Para alunos →" },
      { t: "Escolas e professores", p: "Turmas lendo de verdade, com painel do professor e atividades para a aula.", b: "Para escolas →" },
      { t: "Redes e governo", p: "Uma licença para todas as escolas da rede ou da secretaria, com visão do conjunto.", b: "Redes e governo →" },
      { t: "Empresas", p: "O mesmo método aplicado a treinamento, cultura e liderança: o Coonto Corporate.", b: "Coonto Corporate →" },
    ],
  },
  obras: {
    kicker: "Obras", h2: "Comece por um clássico.", ler: "Ler agora", sobre: "Sobre a obra", emProducao: "Em produção",
    producao: [
      { titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, selo: "Clássico de Machado", linha: "Bentinho, Capitu e a dúvida que atravessa o livro inteiro: traiu ou não traiu?" },
      { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", ano: 1899, selo: "Fuvest 2027 e 2028", linha: "Uma menina pobre no Rio do fim do século XIX e a educação como saída." },
    ],
  },
  parceiro: { h2: "Você fala com quem vai prestar vestibular?", p: "Criadores de conteúdo, professores com audiência e representantes podem ser parceiros do Coonto.", botao: "Ser parceiro" },
  cta: { h2: "Licença Anual ou Passe Vestibular.", p: "Acesso a todas as obras do site. Escolas, redes e governo recebem proposta sob medida.", licencas: "Ver licenças", proposta: "Solicitar proposta" },
};

const ptPT: TextosLiteratura = {
  meta: { titulo: "Coonto — clássicos da literatura em forma de história interativa", descricao: "O leitor entra na trama, decide no lugar das personagens e compreende a obra. Clássicos como O Alienista, para alunos, professores e escolas." },
  hero: {
    kicker: "Literatura interativa", h1a: "Tu decides, ", h1b: "a história responde.",
    lead: "O Coonto transforma obras literárias em histórias interativas: o leitor entra na trama, decide e vê as consequências. Assim, o livro ganha sentido, fica na memória e acompanha o aluno até ao dia do exame.",
    comecar: "Começar O Alienista", como: "Como funciona", nota: "Sem registo para experimentar · telemóvel, tablet ou computador",
    alt: "A Casa Verde, em Itaguaí, ao entardecer",
    aviso: "As obras estão em português do Brasil, com narração brasileira.",
  },
  obraAlienista: { titulo: "O Alienista", linha: "Um médico, uma vila e uma pergunta: quem decide o que é normal?", meta: (c, m) => `${c} capítulos · cerca de ${m} minutos` },
  como: {
    kicker: "Como funciona", h2: "Ler, decidir e compreender.",
    passos: [
      { t: "Entrar na história", p: "A obra transforma-se em cenas com imagem, narração e as falas das personagens. Os excertos originais do autor aparecem no momento certo." },
      { t: "Decidir", p: "Nos momentos-chave, o leitor escolhe: confiar, questionar ou proteger. Cada escolha muda o rumo da leitura." },
      { t: "Compreender a obra", p: "No fim, vê onde as suas decisões o levaram e compara com o que o autor escreveu. É isso que fica na memória para o exame." },
    ],
  },
  portas: {
    kicker: "Para quem", h2: "Escolha a sua porta.",
    itens: [
      { t: "Alunos e famílias", p: "Preparar os exames lendo os clássicos de uma forma que fica na cabeça.", b: "Falar connosco →" },
      { t: "Escolas e professores", p: "Turmas a ler a sério, com painel do professor e atividades para a aula.", b: "Pedir proposta →" },
      { t: "Agrupamentos e autarquias", p: "Uma licença para todas as escolas do agrupamento ou do município, com uma visão de conjunto.", b: "Pedir proposta →" },
      { t: "Empresas", p: "O mesmo método aplicado à formação, à cultura e à liderança: o Coonto Corporate.", b: "Coonto Corporate →" },
    ],
  },
  obras: {
    kicker: "Obras", h2: "Comece por um clássico.", ler: "Ler agora", sobre: "Sobre a obra", emProducao: "Em produção",
    producao: [
      { titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, selo: "Clássico de Machado", linha: "Bentinho, Capitu e a dúvida que atravessa o livro inteiro: traiu ou não traiu?" },
      { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", ano: 1899, selo: "Leitura obrigatória no Brasil", linha: "Uma menina pobre no Rio de Janeiro do fim do século XIX e a educação como saída." },
    ],
  },
  contato: {
    kicker: "Contacto", h2: "Leve o Coonto para a sua escola.", lead: "Diga-nos quem é e quantos alunos tem. Preparamos uma proposta e respondemos por e-mail.",
    itens: ["Uma turma, uma escola ou um agrupamento inteiro", "Tudo online, no telemóvel, no tablet ou no computador", "Painel do professor para acompanhar a turma"],
  },
};

const en: TextosLiteratura = {
  meta: { titulo: "Coonto — literary classics as interactive stories", descricao: "Step into the plot, decide in the characters' place and understand the book. Classics such as The Alienist, for students, teachers and schools." },
  hero: {
    kicker: "Interactive literature", h1a: "You decide, ", h1b: "the story responds.",
    lead: "Coonto turns literary works into interactive stories: you step into the plot, make decisions and see the consequences. That way the book makes sense, stays in your memory and is still with you on exam day.",
    comecar: "Start The Alienist", como: "How it works", nota: "No sign-up needed to try · phone, tablet or computer",
    alt: "The Casa Verde asylum in Itaguaí at dusk",
    aviso: "The stories are currently in Brazilian Portuguese, with Brazilian narration.",
  },
  obraAlienista: { titulo: "The Alienist (O Alienista)", linha: "A doctor, a town and one question: who decides what is normal?", meta: (c, m) => `${c} chapters · about ${m} minutes` },
  como: {
    kicker: "How it works", h2: "Read, decide, understand.",
    passos: [
      { t: "Step into the story", p: "The book becomes scenes with images, narration and the characters' lines. The author's original passages appear at just the right moment." },
      { t: "Decide", p: "At key moments, you choose: trust, question or protect. Every choice changes the course of your reading." },
      { t: "Understand the book", p: "At the end, you see where your decisions led and compare them with what the author wrote. That is what sticks for the exam." },
    ],
  },
  portas: {
    kicker: "Who it is for", h2: "Choose your door.",
    itens: [
      { t: "Students and families", p: "Prepare for exams by reading the classics in a way that sticks.", b: "Contact us →" },
      { t: "Schools and teachers", p: "Classes that really read, with a teacher dashboard and classroom activities.", b: "Request a proposal →" },
      { t: "School networks and governments", p: "One license for every school in the network or the education department, with an overall view.", b: "Request a proposal →" },
      { t: "Companies", p: "The same method applied to training, culture and leadership: Coonto Corporate.", b: "Coonto Corporate →" },
    ],
  },
  obras: {
    kicker: "Stories", h2: "Start with a classic.", ler: "Read now", sobre: "About the book", emProducao: "In production",
    producao: [
      { titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, selo: "A Machado classic", linha: "Bentinho, Capitu and the doubt that runs through the whole book: did she betray him or not?" },
      { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", ano: 1899, selo: "Required reading in Brazil", linha: "A poor girl in late 19th-century Rio de Janeiro, and education as a way out." },
    ],
  },
  contato: {
    kicker: "Contact", h2: "Bring Coonto to your school.", lead: "Tell us who you are and how many students you have. We will prepare a proposal and reply by email.",
    itens: ["One class, one school or a whole network", "Fully online, on a phone, tablet or computer", "Teacher dashboard to follow the class"],
  },
};

const es: TextosLiteratura = {
  meta: { titulo: "Coonto — clásicos de la literatura en forma de historia interactiva", descricao: "Entras en la trama, decides en el lugar de los personajes y entiendes la obra. Clásicos como El alienista, para alumnos, profesores y escuelas." },
  hero: {
    kicker: "Literatura interactiva", h1a: "Tú decides, ", h1b: "la historia responde.",
    lead: "Coonto transforma obras literarias en historias interactivas: entras en la trama, decides y ves las consecuencias. Así el libro cobra sentido, se queda en la memoria y te acompaña el día del examen.",
    comecar: "Empezar El alienista", como: "Cómo funciona", nota: "Sin registro para probar · celular, tableta o computadora",
    alt: "La Casa Verde, en Itaguaí, al atardecer",
    aviso: "Por ahora, las obras están en portugués de Brasil, con narración brasileña.",
  },
  obraAlienista: { titulo: "El alienista (O Alienista)", linha: "Un médico, un pueblo y una pregunta: ¿quién decide qué es normal?", meta: (c, m) => `${c} capítulos · unos ${m} minutos` },
  como: {
    kicker: "Cómo funciona", h2: "Leer, decidir y entender.",
    passos: [
      { t: "Entra en la historia", p: "La obra se convierte en escenas con imagen, narración y los diálogos de los personajes. Los fragmentos originales del autor aparecen en el momento justo." },
      { t: "Decide", p: "En los momentos clave, eliges: confiar, cuestionar o proteger. Cada elección cambia el rumbo de tu lectura." },
      { t: "Entiende la obra", p: "Al final, ves adónde te llevaron tus decisiones y lo comparas con lo que escribió el autor. Eso es lo que se queda en la memoria para el examen." },
    ],
  },
  portas: {
    kicker: "Para quién", h2: "Elige tu puerta.",
    itens: [
      { t: "Alumnos y familias", p: "Prepárate para los exámenes leyendo los clásicos de una forma que se queda en la cabeza.", b: "Contáctanos →" },
      { t: "Escuelas y profesores", p: "Grupos que leen de verdad, con panel del profesor y actividades para la clase.", b: "Solicitar propuesta →" },
      { t: "Redes y gobierno", p: "Una licencia para todas las escuelas de la red o de la secretaría, con una visión de conjunto.", b: "Solicitar propuesta →" },
      { t: "Empresas", p: "El mismo método aplicado a la capacitación, la cultura y el liderazgo: Coonto Corporate.", b: "Coonto Corporate →" },
    ],
  },
  obras: {
    kicker: "Obras", h2: "Empieza por un clásico.", ler: "Leer ahora", sobre: "Sobre la obra", emProducao: "En producción",
    producao: [
      { titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899, selo: "Un clásico de Machado", linha: "Bentinho, Capitu y la duda que atraviesa todo el libro: ¿lo traicionó o no?" },
      { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", ano: 1899, selo: "Lectura obligatoria en Brasil", linha: "Una niña pobre en el Río de Janeiro de finales del siglo XIX y la educación como salida." },
    ],
  },
  contato: {
    kicker: "Contacto", h2: "Lleve Coonto a su escuela.", lead: "Cuéntenos quién es y cuántos alumnos tiene. Preparamos una propuesta y respondemos por correo electrónico.",
    itens: ["Un grupo, una escuela o una red completa", "Todo en línea, en el celular, la tableta o la computadora", "Panel del profesor para seguir al grupo"],
  },
};

export const TEXTOS_LITERATURA: Record<Idioma, TextosLiteratura> = { "pt-BR": ptBR, "pt-PT": ptPT, en, es };
