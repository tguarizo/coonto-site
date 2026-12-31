import type { Idioma } from "@/lib/i18n";

// Textos da landing do Coonto Corporate. **negrito** vira <strong>; [[texto]] vira o link da página da NR-1.
// A NR-1 é uma norma brasileira: só aparece em português do Brasil.
export type TextosCorporate = {
  meta: { titulo: string; descricao: string; servico: string; tipoServico: string; descServico: string };
  hero: { kicker: string; h1a: string; h1b: string; lead: string; para: string; ganhos: string[]; proposta: string; experimentar: string; nota1: string; nota2: string; alt: string; figT: string; figS: string; aviso?: string };
  refs: { kicker: string; h2: string; lead: string; itens: { nome: string; pais: string; texto: string }[]; fine: string };
  como: { kicker: string; h2: string; lead: string; passos: { t: string; p: string }[] };
  porque: { kicker: string; h2: string; lead: string; nums: { b: string; s: string }[]; fine: string };
  obras: { kicker: string; h2: string; itens: { titulo: string; autor: string; tema: string; status: string }[]; botao: string };
  rel: {
    kicker: string; h2: string; lead: string;
    silencio: { t: string; p: string }; grupo: { t: string; leg: [string, string, string] };
    cego: { t: string; barras: [string, string, string]; de: string }; part: { t: string; big: string; p: string; obra: string; praticas: string };
    fine: string; botao: string;
  };
  uniq: { kicker: string; h2: string; itens: { b: string; s: string }[]; cab: [string, string]; linhas: [string, string, string][]; fine: string };
  quem: { kicker: string; h2: string; empresas: { t: string; itens: string[] }; publico: { t: string; itens: string[] } };
  ciclo: { kicker: string; h2: string; lead: string; etapas: { quando: string; t: string; p: string; dl: [string, string, string, string] }[]; tempos: { b: string; s: string }[]; fine: string };
  sob: { h2: string; p: string; botao: string };
  faq: { kicker: string; h2: string; itens: [string, string][]; fine: string };
  proposta: { kicker: string; h2: string; lead: string; itens: string[] };
};

const ptBR: TextosCorporate = {
  meta: {
    titulo: "Coonto Corporate — simulador de decisões para líderes",
    descricao: "Capacitação de líderes em forma de simulação: cada líder decide dentro de uma obra clássica, leva três práticas para o dia a dia e a empresa recebe o retrato do grupo e evidência para o PGR da NR-1.",
    servico: "Coonto Corporate — ciclo de 35 dias", tipoServico: "Desenvolvimento de lideranças",
    descServico: "Cada líder vive uma obra clássica completa, decide no lugar dos personagens e faz três práticas em situações de trabalho. A empresa recebe o retrato do grupo no dia 11 e o relatório final no dia 35.",
  },
  hero: {
    kicker: "Coonto Corporate · capacitação de líderes", h1a: "Um simulador de decisões ", h1b: "para os seus líderes.",
    lead: "Seus líderes decidem no lugar dos personagens de um clássico, diante de dilemas que toda empresa conhece: **pressão por resultado, uso do poder, discordar ou ficar calado**. Depois, enfrentam **três situações** de trabalho no mesmo formato, **uma por semana**, escolhidas pelo jeito como cada um decidiu na obra.",
    para: "A empresa recebe:",
    ganhos: [
      "**O retrato de como o grupo decide**, no dia 11, sem identificar ninguém",
      "**O relatório final**, no dia 35: as posturas do grupo na obra e no trabalho e os pontos de atenção",
      "**Evidência de capacitação** de lideranças para o PGR da NR-1, com certificado para cada líder",
    ],
    proposta: "Solicitar proposta", experimentar: "Experimentar 15 minutos",
    nota1: "Cerca de 2 horas por líder na obra, on-line e em sessões, e 15 minutos nas três situações. Ninguém sai do trabalho.",
    nota2: "Por que um clássico? Ninguém se defende de um personagem: diante do doutor Bacamarte, o líder responde o que faria de verdade, não o que o chefe quer ouvir.",
    alt: "O doutor Bacamarte diante da vila de Itaguaí", figT: "Quem decide o que é normal?", figS: "O Alienista, de Machado de Assis",
  },
  refs: {
    kicker: "O que o mundo já faz", h2: "As melhores escolas de liderança usam literatura e decisões.",
    lead: "Não é moda. É assim que algumas das instituições mais respeitadas do mundo formam líderes.",
    itens: [
      { nome: "Harvard Business School", pais: "EUA", texto: "Uma disciplina de MBA usa romances e contos, de Sófocles a Conrad, no lugar de estudos de caso para discutir o caráter do líder." },
      { nome: "Aspen Institute", pais: "EUA", texto: "Executivos passam uma semana discutindo textos clássicos com um moderador. O seminário custa US$ 14.450 por pessoa." },
      { nome: "INSEAD", pais: "França", texto: "Lançou cenários interativos para executivos que mudam conforme as decisões de cada participante." },
      { nome: "Wharton", pais: "EUA", texto: "Um laboratório inteiro dedicado a ensinar com narrativa, jogo e simulação." },
    ],
    fine: "Exemplos públicos de cada instituição. O Coonto não tem vínculo com elas.",
  },
  como: {
    kicker: "Como funciona", h2: "Viver, decidir e praticar.",
    lead: "Ninguém é apontado. A história põe o líder diante de poder, regras e coragem sem falar de ninguém da sala.",
    passos: [
      { t: "Cada líder vive a obra", p: "A edição completa, em cenas curtas com narração e vozes, no celular ou no computador. São 17 decisões, cada uma com três caminhos e nenhum certo. Cerca de 2 horas, em várias sessões." },
      { t: "O retrato do grupo", p: "No dia 11, as escolhas viram um retrato de como o grupo decide: quantos confiaram, quantos questionaram, onde estão os pontos cegos. Nunca o caminho de uma pessoa." },
      { t: "As práticas", p: "Cada líder recebe três situações de trabalho, uma por semana, de cerca de 5 minutos, escolhidas pela postura que mais apareceu nas suas decisões. No dia 35, o relatório final fecha o ciclo." },
    ],
  },
  porque: {
    kicker: "Por que funciona", h2: "Quem decide, aprende.",
    lead: "Uma revisão de 65 estudos com mais de 6 mil adultos comparou quem aprendeu decidindo em simulações com quem aprendeu de outro jeito.",
    nums: [{ b: "+20%", s: "de confiança para agir" }, { b: "+14%", s: "de saber fazer na prática" }, { b: "+9%", s: "de lembrança depois" }],
    fine: "Sitzmann (2011), Personnel Psychology. O mesmo estudo mostra que o ganho é maior quando a pessoa decide de verdade e a simulação vem junto com outras formas de aprender. Por isso o Coonto combina a obra com as práticas.",
  },
  obras: {
    kicker: "As obras", h2: "Cada clássico, um dilema de liderança.",
    itens: [
      { titulo: "O Alienista", autor: "Machado de Assis", tema: "Poder, métricas e quem tem coragem de questionar", status: "Disponível" },
      { titulo: "Dom Casmurro", autor: "Machado de Assis", tema: "Certeza sem prova: decidir pelo que parece", status: "Em produção" },
      { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", tema: "Mérito, oportunidade e quem fica para trás", status: "Em produção" },
    ],
    botao: "Experimentar",
  },
  rel: {
    kicker: "O que a organização recebe", h2: "Um retrato de como o seu grupo decide.",
    lead: "As decisões de cada pessoa viram um retrato do grupo, sem identificar ninguém. O retrato chega no dia 11; o relatório final, no dia 35.",
    silencio: { t: "Índice de silêncio", p: "das decisões em que os líderes não questionaram a autoridade técnica." },
    grupo: { t: "Como o grupo decide", leg: ["confiou na autoridade", "questionou", "protegeu-se"] },
    cego: { t: "Onde está o ponto cego", barras: ["deixariam uma decisão técnica sem ninguém acompanhando", "aceitariam calados um critério novo imposto por um especialista", "trocariam de lado quando o poder muda de mão"], de: "de" },
    part: { t: "Participação", big: "9 de 9", p: "concluíram a obra; 8 de 9 fizeram as três práticas.", obra: "obra", praticas: "práticas" },
    fine: "Exemplo com dados ilustrativos de um grupo de 9 líderes. Cada organização recebe o retrato e o relatório final, com nota técnica e referências, em PDF. Não é diagnóstico nem avaliação individual.",
    botao: "Experimentar e ver o relatório",
  },
  uniq: {
    kicker: "Só o Coonto", h2: "O método das grandes escolas, em português, para todos os níveis.",
    itens: [
      { b: "Clássicos brasileiros", s: "Machado de Assis, Júlia Lopes de Almeida e outros, em cenas com narração e vozes. Um catálogo que os fornecedores estrangeiros não têm." },
      { b: "O retrato do grupo", s: "As decisões viram um retrato de como o seu grupo decide. Sem expor ninguém: só o desenho do grupo." },
      { b: "Para qualquer pessoa", s: "Funciona para a diretoria e para a equipe da ponta: cenas curtas, voz e celular, sem exigir hábito de leitura." },
      { b: "Sem viagem, sem semana parada", s: "Cerca de 2 horas de obra, em sessões, e três práticas de 5 minutos. O grupo não sai do trabalho." },
    ],
    cab: ["Seminário de clássicos tradicional", "Coonto Corporate"],
    linhas: [
      ["Formato", "Presencial, uma semana", "On-line, cerca de 2 horas por pessoa, em sessões, + 3 práticas"],
      ["Grupo", "15 a 20 executivos", "Turmas a partir de 6 líderes"],
      ["Idioma e obras", "Inglês, textos clássicos ocidentais", "Português, clássicos brasileiros"],
      ["O que fica", "A experiência de quem foi", "O retrato do grupo, o relatório final e o certificado de cada líder"],
      ["Investimento", "US$ 14.450 por pessoa", "Uma fração disso, por grupo"],
    ],
    fine: "Referência: Aspen Executive Seminar 2027.",
  },
  quem: {
    kicker: "Para quem", h2: "Empresas e serviço público.",
    empresas: { t: "Empresas", itens: ["Desenvolvimento de líderes e gestores novos", "Encontros de liderança e convenções", "Cultura, valores e a forma como a empresa decide", "Capacitação de lideranças no plano de ação da [[NR-1]]"] },
    publico: { t: "Serviço público", itens: ["Ética, uso do poder e respeito à regra", "Atendimento ao cidadão", "Chefias e equipes de prefeituras, secretarias e órgãos"] },
  },
  ciclo: {
    kicker: "O ciclo", h2: "35 dias, do convite ao relatório final.",
    lead: "Cada etapa tem um prazo e uma entrega. O responsável acompanha tudo por um painel, sem precisar enviar nada aos participantes.",
    etapas: [
      { quando: "Antes de começar", t: "Proposta e lista", p: "A empresa define os responsáveis, quem participa e a data de início. O responsável escolhe se vive a obra antes da turma, num link próprio, ou junto com os líderes.", dl: ["Quem", "Responsável e Coonto", "Entrega", "Turma pronta para começar"] },
      { quando: "Dias 1 a 10", t: "A obra", p: "Cada líder recebe o link pessoal e vive O Alienista no próprio ritmo, em sessões. No dia 8, o responsável recebe a lista de quem ainda não terminou.", dl: ["Quem e quanto tempo", "Líderes · cerca de 2 horas", "Entrega", "Lembretes e lista de atrasados"] },
      { quando: "Dia 11", t: "Retrato inicial", p: "Como o grupo decide diante da autoridade, do silêncio e da voz da equipe, com os pontos cegos e práticas sugeridas para a empresa.", dl: ["Quem", "Responsável", "Entrega", "Retrato do grupo em PDF"] },
      { quando: "Dias 12 a 32", t: "As práticas", p: "Três situações de trabalho, uma por semana, no mesmo formato da obra: cena, decisão, consequência e dica.", dl: ["Quem e quanto tempo", "Líderes · cerca de 5 min cada", "Entrega", "Andamento no painel"] },
      { quando: "Dia 35", t: "Relatório final", p: "Participação, as posturas na obra e nas práticas, pontos de atenção, nota técnica e a seção para o PGR. Cada líder que concluir recebe o certificado.", dl: ["Quem", "Responsável e líderes", "Entrega", "Relatório final e certificados"] },
      { quando: "Depois", t: "Próximo nível", p: "O relatório recomenda a próxima obra para o ponto cego do grupo. Ela começa pelo menos um mês depois, com proposta própria e sem renovação automática.", dl: ["Quem", "A empresa decide", "Entrega", "Recomendação com o porquê"] },
    ],
    tempos: [
      { b: "cerca de 2 horas", s: "de cada líder na obra, em várias sessões" }, { b: "15 minutos", s: "de cada líder nas três práticas, em três semanas" },
      { b: "2 relatórios", s: "o retrato inicial (dia 11) e o relatório final (dia 35)" }, { b: "1 certificado", s: "para cada líder que concluir o ciclo" },
    ],
    fine: "Nenhuma resposta individual é mostrada à empresa: só o desenho do grupo, e nunca de grupos com menos de 5 pessoas.",
  },
  sob: { h2: "Sob medida para a sua organização.", p: "Tem um tema próprio, como uma mudança, uma meta nova ou um valor da casa? Criamos uma experiência personalizada com o mesmo método: história, decisões, retrato do grupo e práticas.", botao: "Conversar sobre um projeto" },
  faq: {
    kicker: "Perguntas frequentes", h2: "O que as empresas perguntam antes de contratar.",
    itens: [
      ["Vocês entregam um diagnóstico?", "Não. Entregamos o retrato do grupo, no dia 11, e o relatório final, no dia 35. Eles mostram como os seus líderes decidem diante da autoridade, do silêncio e da voz da equipe, numa situação simulada. Não é diagnóstico psicológico nem avaliação individual."],
      ["O que a empresa recebe no fim do ciclo?", "O relatório final, em PDF: participação, as posturas do grupo na obra e nas práticas, pontos de atenção, uma nota técnica com o método e as referências, uma seção para o PGR e a recomendação do próximo nível. Cada líder que concluir recebe um certificado com carga horária."],
      ["Consigo ver o resultado de cada líder?", "Não. Você vê em que etapa cada um está e quem está atrasado, mas nunca o que cada pessoa respondeu. Os resultados são sempre do grupo, e nenhum dado aparece para grupos com menos de 5 pessoas. Cada líder vê o próprio perfil."],
      ["O que os líderes fazem depois da obra?", "Três práticas, uma por semana, de cerca de 5 minutos cada. São situações de trabalho no mesmo formato da obra, escolhidas pela postura que mais apareceu nas decisões de cada um: custo do silêncio, confiança com acompanhamento ou questionar sem travar."],
      ["Quanto tempo meus líderes vão gastar?", "Cerca de 2 horas na obra, em várias sessões ao longo de dez dias, e cerca de 15 minutos nas três práticas. Ninguém sai do trabalho."],
      ["Isso atende a NR-1?", "O Coonto pode ser uma das medidas de capacitação de lideranças do seu plano de ação, e o relatório final traz uma seção pronta para o PGR. Ele não é uma avaliação de riscos psicossociais, não substitui o profissional de SST e, sozinho, não garante a conformidade."],
      ["Vocês garantem mudança de comportamento?", "Não prometemos isso. O relatório final mostra o que se manteve e o que mudou entre a obra e as práticas, com o aviso de que não é garantia de mudança de comportamento."],
      ["Quantas pessoas cabem numa turma?", "A partir de 6 líderes, com até 20 por turma recomendados. Acima disso, dividimos em turmas de 10 a 15."],
      ["Quanto custa?", "O valor é por participante, com mínimo de 6, e a vaga da pessoa responsável não é cobrada. Enviamos a proposta com o valor para o tamanho da sua turma. O pagamento é por PIX ou boleto."],
      ["Eu, responsável, preciso viver a obra?", "Não é obrigatório, mas recomendamos. Na proposta você escolhe: viver antes da turma, num link próprio que não entra no retrato, ou junto com os líderes."],
      ["Qual a diferença para um treinamento ou uma palestra?", "Na palestra o líder ouve. No Coonto ele decide, vê a consequência e depois pratica em situações de trabalho. E a empresa recebe o retrato de como o grupo decide, o que uma palestra não entrega."],
      ["Precisa instalar alguma coisa?", "Não. Cada líder recebe um link pessoal e usa no celular ou no computador."],
      ["E a LGPD?", "Os dados ficam no Brasil e seguem a LGPD. Os participantes são informados no primeiro acesso de que a empresa vê só os resultados do grupo."],
      ["E depois dos 35 dias?", "O relatório final recomenda a próxima obra para o ponto cego do grupo. Ela começa pelo menos um mês depois, com proposta própria e sem renovação automática."],
    ],
    fine: "Mais sobre a NR-1 em [[Coonto e a NR-1]]. Outra pergunta? WhatsApp (11) 99481-4644.",
  },
  proposta: {
    kicker: "Proposta", h2: "Conte o tamanho do grupo e o tema.", lead: "Cada proposta é montada para a sua organização. Respondemos por e-mail.",
    itens: ["Turmas a partir de 6 líderes", "Tudo on-line, no celular ou no computador", "A pessoa responsável pode viver a obra antes, sem custo"],
  },
};

const ptPT: TextosCorporate = {
  meta: {
    titulo: "Coonto Corporate — simulador de decisões para líderes",
    descricao: "Formação de líderes em forma de simulação: cada líder decide dentro de uma obra clássica, leva três práticas para o dia a dia e a empresa recebe o retrato do grupo e evidência da formação.",
    servico: "Coonto Corporate — ciclo de 35 dias", tipoServico: "Desenvolvimento de lideranças",
    descServico: "Cada líder vive uma obra clássica completa, decide no lugar das personagens e faz três práticas em situações de trabalho. A empresa recebe o retrato do grupo no dia 11 e o relatório final no dia 35.",
  },
  hero: {
    kicker: "Coonto Corporate · formação de líderes", h1a: "Um simulador de decisões ", h1b: "para os seus líderes.",
    lead: "Os seus líderes decidem no lugar das personagens de um clássico, perante dilemas que qualquer empresa conhece: **pressão por resultados, uso do poder, discordar ou ficar calado**. Depois, enfrentam **três situações** de trabalho no mesmo formato, **uma por semana**, escolhidas pela forma como cada um decidiu na obra.",
    para: "A empresa recebe:",
    ganhos: [
      "**O retrato de como o grupo decide**, no dia 11, sem identificar ninguém",
      "**O relatório final**, no dia 35: as posturas do grupo na obra e no trabalho e os pontos de atenção",
      "**Evidência da formação** de lideranças, com certificado para cada líder",
    ],
    proposta: "Pedir proposta", experimentar: "Experimentar 15 minutos",
    nota1: "Cerca de 2 horas por líder na obra, online e em várias sessões, e 15 minutos nas três situações. Ninguém sai do trabalho.",
    nota2: "Porquê um clássico? Ninguém se defende de uma personagem: perante o doutor Bacamarte, o líder responde o que faria de verdade, e não o que a chefia quer ouvir.",
    alt: "O doutor Bacamarte perante a vila de Itaguaí", figT: "Quem decide o que é normal?", figS: "O Alienista, de Machado de Assis",
    aviso: "Experimente já uma experiência curta em português de Portugal, com O Mandarim de Eça de Queirós. A edição completa (O Alienista) está em português do Brasil.",
  },
  refs: {
    kicker: "O que o mundo já faz", h2: "As melhores escolas de liderança usam literatura e decisões.",
    lead: "Não é moda. É assim que algumas das instituições mais respeitadas do mundo formam líderes.",
    itens: [
      { nome: "Harvard Business School", pais: "EUA", texto: "Uma cadeira de MBA usa romances e contos, de Sófocles a Conrad, em vez de estudos de caso, para discutir o carácter do líder." },
      { nome: "Aspen Institute", pais: "EUA", texto: "Executivos passam uma semana a discutir textos clássicos com um moderador. O seminário custa 14 450 dólares por pessoa." },
      { nome: "INSEAD", pais: "França", texto: "Lançou cenários interativos para executivos que mudam consoante as decisões de cada participante." },
      { nome: "Wharton", pais: "EUA", texto: "Um laboratório inteiro dedicado a ensinar com narrativa, jogo e simulação." },
    ],
    fine: "Exemplos públicos de cada instituição. O Coonto não tem qualquer vínculo com elas.",
  },
  como: {
    kicker: "Como funciona", h2: "Viver, decidir e praticar.",
    lead: "Ninguém é apontado. A história coloca o líder perante o poder, as regras e a coragem sem falar de ninguém da sala.",
    passos: [
      { t: "Cada líder vive a obra", p: "A edição completa, em cenas curtas com narração e vozes, no telemóvel ou no computador. São 17 decisões, cada uma com três caminhos e nenhum certo. Cerca de 2 horas, em várias sessões." },
      { t: "O retrato do grupo", p: "No dia 11, as escolhas transformam-se num retrato de como o grupo decide: quantos confiaram, quantos questionaram, onde estão os pontos cegos. Nunca o caminho de uma pessoa." },
      { t: "As práticas", p: "Cada líder recebe três situações de trabalho, uma por semana, de cerca de 5 minutos, escolhidas pela postura que mais apareceu nas suas decisões. No dia 35, o relatório final fecha o ciclo." },
    ],
  },
  porque: {
    kicker: "Porque funciona", h2: "Quem decide, aprende.",
    lead: "Uma revisão de 65 estudos com mais de 6 mil adultos comparou quem aprendeu a decidir em simulações com quem aprendeu de outra forma.",
    nums: [{ b: "+20%", s: "de confiança para agir" }, { b: "+14%", s: "de saber fazer na prática" }, { b: "+9%", s: "de memória do que se aprendeu" }],
    fine: "Sitzmann (2011), Personnel Psychology. O mesmo estudo mostra que o ganho é maior quando a pessoa decide de verdade e a simulação é acompanhada de outras formas de aprender. Por isso, o Coonto junta a obra às práticas.",
  },
  obras: {
    kicker: "As obras", h2: "Cada clássico, um dilema de liderança.",
    itens: [
      { titulo: "O Alienista", autor: "Machado de Assis", tema: "Poder, métricas e quem tem coragem de questionar", status: "Disponível" },
      { titulo: "Dom Casmurro", autor: "Machado de Assis", tema: "Certeza sem prova: decidir pelo que parece", status: "Em produção" },
      { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", tema: "Mérito, oportunidade e quem fica para trás", status: "Em produção" },
    ],
    botao: "Experimentar",
  },
  rel: {
    kicker: "O que a organização recebe", h2: "Um retrato de como o seu grupo decide.",
    lead: "As decisões de cada pessoa transformam-se num retrato do grupo, sem identificar ninguém. O retrato chega no dia 11; o relatório final, no dia 35.",
    silencio: { t: "Índice de silêncio", p: "das decisões em que os líderes não questionaram a autoridade técnica." },
    grupo: { t: "Como o grupo decide", leg: ["confiou na autoridade", "questionou", "protegeu-se"] },
    cego: { t: "Onde está o ponto cego", barras: ["deixariam uma decisão técnica sem ninguém a acompanhar", "aceitariam calados um critério novo imposto por um especialista", "mudariam de lado quando o poder muda de mãos"], de: "em" },
    part: { t: "Participação", big: "9 em 9", p: "concluíram a obra; 8 em 9 fizeram as três práticas.", obra: "obra", praticas: "práticas" },
    fine: "Exemplo com dados ilustrativos de um grupo de 9 líderes. Cada organização recebe o retrato e o relatório final, com nota técnica e referências, em PDF. Não é um diagnóstico nem uma avaliação individual.",
    botao: "Experimentar e ver o relatório",
  },
  uniq: {
    kicker: "Só o Coonto", h2: "O método das grandes escolas, em português, para todos os níveis.",
    itens: [
      { b: "Clássicos em português", s: "Machado de Assis, Júlia Lopes de Almeida e outros, em cenas com narração e vozes. Um catálogo que os fornecedores estrangeiros não têm." },
      { b: "O retrato do grupo", s: "As decisões transformam-se num retrato de como o seu grupo decide. Sem expor ninguém: só o desenho do grupo." },
      { b: "Para qualquer pessoa", s: "Funciona para a administração e para a equipa da linha da frente: cenas curtas, voz e telemóvel, sem exigir hábitos de leitura." },
      { b: "Sem viagens, sem semanas paradas", s: "Cerca de 2 horas de obra, em sessões, e três práticas de 5 minutos. O grupo não sai do trabalho." },
    ],
    cab: ["Seminário de clássicos tradicional", "Coonto Corporate"],
    linhas: [
      ["Formato", "Presencial, uma semana", "Online, cerca de 2 horas por pessoa, em sessões, + 3 práticas"],
      ["Grupo", "15 a 20 executivos", "Turmas a partir de 6 líderes"],
      ["Língua e obras", "Inglês, textos clássicos ocidentais", "Português, clássicos brasileiros"],
      ["O que fica", "A experiência de quem foi", "O retrato do grupo, o relatório final e o certificado de cada líder"],
      ["Investimento", "14 450 dólares por pessoa", "Uma fração disso, por grupo"],
    ],
    fine: "Referência: Aspen Executive Seminar 2027.",
  },
  quem: {
    kicker: "Para quem", h2: "Empresas e serviço público.",
    empresas: { t: "Empresas", itens: ["Desenvolvimento de líderes e de novas chefias", "Encontros de liderança e convenções", "Cultura, valores e a forma como a empresa decide", "Formação de lideranças no plano de desenvolvimento das pessoas"] },
    publico: { t: "Serviço público", itens: ["Ética, uso do poder e respeito pelas regras", "Atendimento ao cidadão", "Dirigentes e equipas de câmaras municipais, ministérios e organismos públicos"] },
  },
  ciclo: {
    kicker: "O ciclo", h2: "35 dias, do convite ao relatório final.",
    lead: "Cada etapa tem um prazo e uma entrega. O responsável acompanha tudo num painel, sem ter de enviar nada aos participantes.",
    etapas: [
      { quando: "Antes de começar", t: "Proposta e lista", p: "A empresa define os responsáveis, quem participa e a data de início. O responsável escolhe se vive a obra antes da turma, num link próprio, ou juntamente com os líderes.", dl: ["Quem", "Responsável e Coonto", "Entrega", "Turma pronta para começar"] },
      { quando: "Dias 1 a 10", t: "A obra", p: "Cada líder recebe o link pessoal e vive O Alienista ao seu ritmo, em sessões. No dia 8, o responsável recebe a lista de quem ainda não terminou.", dl: ["Quem e quanto tempo", "Líderes · cerca de 2 horas", "Entrega", "Lembretes e lista de atrasados"] },
      { quando: "Dia 11", t: "Retrato inicial", p: "Como o grupo decide perante a autoridade, o silêncio e a voz da equipa, com os pontos cegos e práticas sugeridas para a empresa.", dl: ["Quem", "Responsável", "Entrega", "Retrato do grupo em PDF"] },
      { quando: "Dias 12 a 32", t: "As práticas", p: "Três situações de trabalho, uma por semana, no mesmo formato da obra: cena, decisão, consequência e dica.", dl: ["Quem e quanto tempo", "Líderes · cerca de 5 min cada", "Entrega", "Progresso no painel"] },
      { quando: "Dia 35", t: "Relatório final", p: "Participação, as posturas na obra e nas práticas, pontos de atenção e nota técnica. Cada líder que concluir recebe o certificado.", dl: ["Quem", "Responsável e líderes", "Entrega", "Relatório final e certificados"] },
      { quando: "Depois", t: "Próximo nível", p: "O relatório recomenda a obra seguinte para o ponto cego do grupo. Começa pelo menos um mês depois, com proposta própria e sem renovação automática.", dl: ["Quem", "A empresa decide", "Entrega", "Recomendação fundamentada"] },
    ],
    tempos: [
      { b: "cerca de 2 horas", s: "de cada líder na obra, em várias sessões" }, { b: "15 minutos", s: "de cada líder nas três práticas, em três semanas" },
      { b: "2 relatórios", s: "o retrato inicial (dia 11) e o relatório final (dia 35)" }, { b: "1 certificado", s: "para cada líder que concluir o ciclo" },
    ],
    fine: "Nenhuma resposta individual é mostrada à empresa: só o desenho do grupo, e nunca de grupos com menos de 5 pessoas.",
  },
  sob: { h2: "À medida da sua organização.", p: "Tem um tema próprio, como uma mudança, um objetivo novo ou um valor da casa? Criamos uma experiência personalizada com o mesmo método: história, decisões, retrato do grupo e práticas.", botao: "Falar sobre um projeto" },
  faq: {
    kicker: "Perguntas frequentes", h2: "O que as empresas perguntam antes de contratar.",
    itens: [
      ["Fazem um diagnóstico?", "Não. Entregamos o retrato do grupo, no dia 11, e o relatório final, no dia 35. Mostram como os seus líderes decidem perante a autoridade, o silêncio e a voz da equipa, numa situação simulada. Não é um diagnóstico psicológico nem uma avaliação individual."],
      ["O que recebe a empresa no fim do ciclo?", "O relatório final, em PDF: participação, as posturas do grupo na obra e nas práticas, pontos de atenção, uma nota técnica com o método e as referências e a recomendação do próximo nível. Cada líder que concluir recebe um certificado com a carga horária."],
      ["Consigo ver o resultado de cada líder?", "Não. Vê em que etapa cada um está e quem está atrasado, mas nunca o que cada pessoa respondeu. Os resultados são sempre do grupo, e nenhum dado aparece em grupos com menos de 5 pessoas. Cada líder vê o seu próprio perfil."],
      ["O que fazem os líderes depois da obra?", "Três práticas, uma por semana, de cerca de 5 minutos cada. São situações de trabalho no mesmo formato da obra, escolhidas pela postura que mais apareceu nas decisões de cada um: o custo do silêncio, confiar com acompanhamento ou questionar sem bloquear."],
      ["Quanto tempo vão gastar os meus líderes?", "Cerca de 2 horas na obra, em várias sessões ao longo de dez dias, e cerca de 15 minutos nas três práticas. Ninguém sai do trabalho."],
      ["Garantem mudança de comportamento?", "Não prometemos isso. O relatório final mostra o que se manteve e o que mudou entre a obra e as práticas, com a indicação de que não é uma garantia de mudança de comportamento."],
      ["Quantas pessoas cabem numa turma?", "A partir de 6 líderes, recomendando-se até 20 por turma. Acima disso, dividimos em turmas de 10 a 15."],
      ["Quanto custa?", "O valor é por participante, com um mínimo de 6, e a vaga da pessoa responsável não é cobrada. Enviamos a proposta com o valor para a dimensão da sua turma."],
      ["Enquanto responsável, tenho de viver a obra?", "Não é obrigatório, mas recomendamos. Na proposta escolhe: viver antes da turma, num link próprio que não entra no retrato, ou juntamente com os líderes."],
      ["Qual é a diferença em relação a uma formação ou a uma palestra?", "Na palestra, o líder ouve. No Coonto, decide, vê a consequência e depois pratica em situações de trabalho. E a empresa recebe o retrato de como o grupo decide, o que uma palestra não entrega."],
      ["É preciso instalar alguma coisa?", "Não. Cada líder recebe um link pessoal e usa-o no telemóvel ou no computador."],
      ["E a proteção de dados?", "Os dados ficam no Brasil e seguem a LGPD, a lei brasileira de proteção de dados. Os participantes são informados no primeiro acesso de que a empresa só vê os resultados do grupo."],
      ["A experiência está em português de Portugal?", "A experiência curta, com O Mandarim de Eça de Queirós, está em português de Portugal. A edição completa, com O Alienista, está por enquanto em português do Brasil, com narração e vozes brasileiras."],
      ["E depois dos 35 dias?", "O relatório final recomenda a obra seguinte para o ponto cego do grupo. Começa pelo menos um mês depois, com proposta própria e sem renovação automática."],
    ],
    fine: "Outra pergunta? WhatsApp +55 11 99481-4644 ou vendas@coonto.com.",
  },
  proposta: {
    kicker: "Proposta", h2: "Diga-nos a dimensão do grupo e o tema.", lead: "Cada proposta é preparada para a sua organização. Respondemos por e-mail.",
    itens: ["Turmas a partir de 6 líderes", "Tudo online, no telemóvel ou no computador", "A pessoa responsável pode viver a obra antes, sem custos"],
  },
};

const en: TextosCorporate = {
  meta: {
    titulo: "Coonto Corporate — a decision simulator for leaders",
    descricao: "Leadership development as a simulation: each leader makes decisions inside a literary classic, takes three short practices back to work, and the company gets a portrait of how the group decides.",
    servico: "Coonto Corporate — 35-day cycle", tipoServico: "Leadership development",
    descServico: "Each leader lives through a complete literary classic, decides in the characters' place and completes three practices based on work situations. The company receives the group portrait on day 11 and the final report on day 35.",
  },
  hero: {
    kicker: "Coonto Corporate · leadership development", h1a: "A decision simulator ", h1b: "for your leaders.",
    lead: "Your leaders make decisions in the place of a classic's characters, facing dilemmas every company knows: **pressure for results, the use of power, speaking up or staying silent**. Then they face **three work situations** in the same format, **one per week**, chosen according to how each of them decided in the story.",
    para: "Your company receives:",
    ganhos: [
      "**A portrait of how the group decides**, on day 11, with no one identified",
      "**The final report**, on day 35: the group's stances in the story and at work, and the points to watch",
      "**Evidence of leadership training**, with a certificate for each leader",
    ],
    proposta: "Request a proposal", experimentar: "Try it for 15 minutes",
    nota1: "About 2 hours per leader in the story, online and over several sessions, plus 15 minutes for the three situations. No one leaves work.",
    nota2: "Why a classic? No one gets defensive with a fictional character: facing Dr. Bacamarte, a leader says what they would really do, not what the boss wants to hear.",
    alt: "Dr. Bacamarte facing the town of Itaguaí", figT: "Who decides what is normal?", figS: "The Alienist, by Machado de Assis",
    aviso: "Try a short experience in English now, with Melville's Bartleby. The full edition (The Alienist) is in Brazilian Portuguese.",
  },
  refs: {
    kicker: "What the world already does", h2: "The best leadership schools use literature and decisions.",
    lead: "It is not a fad. This is how some of the world's most respected institutions develop leaders.",
    itens: [
      { nome: "Harvard Business School", pais: "USA", texto: "An MBA course uses novels and short stories, from Sophocles to Conrad, instead of case studies to discuss a leader's character." },
      { nome: "Aspen Institute", pais: "USA", texto: "Executives spend a week discussing classic texts with a moderator. The seminar costs US$14,450 per person." },
      { nome: "INSEAD", pais: "France", texto: "Launched interactive scenarios for executives that change according to each participant's decisions." },
      { nome: "Wharton", pais: "USA", texto: "An entire lab devoted to teaching through narrative, games and simulation." },
    ],
    fine: "Public examples from each institution. Coonto has no affiliation with them.",
  },
  como: {
    kicker: "How it works", h2: "Live it, decide, practice.",
    lead: "No one is singled out. The story puts leaders face to face with power, rules and courage without talking about anyone in the room.",
    passos: [
      { t: "Each leader lives the story", p: "The complete edition, in short scenes with narration and voices, on a phone or computer. There are 17 decisions, each with three paths and no right answer. About 2 hours, over several sessions." },
      { t: "The group portrait", p: "On day 11, the choices become a portrait of how the group decides: how many trusted, how many questioned, where the blind spots are. Never one person's path." },
      { t: "The practices", p: "Each leader receives three work situations, one per week, about 5 minutes each, chosen by the stance that showed up most in their decisions. On day 35, the final report closes the cycle." },
    ],
  },
  porque: {
    kicker: "Why it works", h2: "Those who decide, learn.",
    lead: "A review of 65 studies with more than 6,000 adults compared people who learned by making decisions in simulations with those who learned in other ways.",
    nums: [{ b: "+20%", s: "confidence to act" }, { b: "+14%", s: "practical know-how" }, { b: "+9%", s: "retention afterwards" }],
    fine: "Sitzmann (2011), Personnel Psychology. The same study shows the gain is larger when people truly decide and the simulation is combined with other ways of learning. That is why Coonto pairs the story with the practices.",
  },
  obras: {
    kicker: "The stories", h2: "Each classic, a leadership dilemma.",
    itens: [
      { titulo: "The Alienist (O Alienista)", autor: "Machado de Assis", tema: "Power, metrics and who has the courage to question", status: "Available" },
      { titulo: "Dom Casmurro", autor: "Machado de Assis", tema: "Certainty without proof: deciding by appearances", status: "In production" },
      { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", tema: "Merit, opportunity and who gets left behind", status: "In production" },
    ],
    botao: "Try it",
  },
  rel: {
    kicker: "What your organization receives", h2: "A portrait of how your group decides.",
    lead: "Each person's decisions become a portrait of the group, with no one identified. The portrait arrives on day 11; the final report, on day 35.",
    silencio: { t: "Silence index", p: "of decisions in which leaders did not question technical authority." },
    grupo: { t: "How the group decides", leg: ["trusted authority", "questioned", "protected themselves"] },
    cego: { t: "Where the blind spot is", barras: ["would leave a technical decision with no one following up", "would silently accept a new criterion imposed by an expert", "would switch sides when power changes hands"], de: "of" },
    part: { t: "Participation", big: "9 of 9", p: "finished the story; 8 of 9 completed all three practices.", obra: "story", praticas: "practices" },
    fine: "Example with illustrative data from a group of 9 leaders. Each organization receives the portrait and the final report, with a technical note and references, in PDF. It is not a diagnosis or an individual assessment.",
    botao: "Try it and see the report",
  },
  uniq: {
    kicker: "Only Coonto", h2: "The method of the great schools, for every level.",
    itens: [
      { b: "Brazilian classics", s: "Machado de Assis, Júlia Lopes de Almeida and others, in scenes with narration and voices. A catalog no foreign provider has." },
      { b: "The group portrait", s: "Decisions become a portrait of how your group decides. No one is exposed: only the shape of the group." },
      { b: "For anyone", s: "Works for the board and for frontline teams alike: short scenes, voice and mobile, no reading habit required." },
      { b: "No travel, no week away", s: "About 2 hours in the story, over several sessions, and three 5-minute practices. The group never leaves work." },
    ],
    cab: ["Traditional classics seminar", "Coonto Corporate"],
    linhas: [
      ["Format", "In person, one week", "Online, about 2 hours per person, over sessions, + 3 practices"],
      ["Group", "15 to 20 executives", "Groups starting at 6 leaders"],
      ["Language and works", "English, Western classic texts", "Portuguese, Brazilian classics"],
      ["What remains", "The experience of those who attended", "The group portrait, the final report and a certificate for each leader"],
      ["Investment", "US$14,450 per person", "A fraction of that, per group"],
    ],
    fine: "Reference: Aspen Executive Seminar 2027.",
  },
  quem: {
    kicker: "Who it is for", h2: "Companies and the public sector.",
    empresas: { t: "Companies", itens: ["Developing leaders and new managers", "Leadership meetings and conventions", "Culture, values and how the company makes decisions", "Leadership training within your people-development plan"] },
    publico: { t: "Public sector", itens: ["Ethics, the use of power and respect for rules", "Citizen service", "Managers and teams in city halls, departments and agencies"] },
  },
  ciclo: {
    kicker: "The cycle", h2: "35 days, from invitation to final report.",
    lead: "Each stage has a deadline and a deliverable. The person in charge follows everything on a dashboard, without having to send anything to participants.",
    etapas: [
      { quando: "Before starting", t: "Proposal and list", p: "The company defines who is in charge, who takes part and the start date. The person in charge chooses whether to live the story before the group, with their own link, or together with the leaders.", dl: ["Who", "Person in charge and Coonto", "Deliverable", "Group ready to start"] },
      { quando: "Days 1 to 10", t: "The story", p: "Each leader gets a personal link and lives The Alienist at their own pace, over several sessions. On day 8, the person in charge gets a list of who has not finished yet.", dl: ["Who and how long", "Leaders · about 2 hours", "Deliverable", "Reminders and a list of who is behind"] },
      { quando: "Day 11", t: "Initial portrait", p: "How the group decides when facing authority, silence and the team's voice, with blind spots and suggested practices for the company.", dl: ["Who", "Person in charge", "Deliverable", "Group portrait in PDF"] },
      { quando: "Days 12 to 32", t: "The practices", p: "Three work situations, one per week, in the same format as the story: scene, decision, consequence and tip.", dl: ["Who and how long", "Leaders · about 5 min each", "Deliverable", "Progress on the dashboard"] },
      { quando: "Day 35", t: "Final report", p: "Participation, stances in the story and in the practices, points to watch and a technical note. Each leader who completes the cycle receives a certificate.", dl: ["Who", "Person in charge and leaders", "Deliverable", "Final report and certificates"] },
      { quando: "Afterwards", t: "Next level", p: "The report recommends the next story for the group's blind spot. It starts at least a month later, with its own proposal and no automatic renewal.", dl: ["Who", "The company decides", "Deliverable", "Recommendation with the reasons"] },
    ],
    tempos: [
      { b: "about 2 hours", s: "from each leader in the story, over several sessions" }, { b: "15 minutes", s: "from each leader across the three practices, over three weeks" },
      { b: "2 reports", s: "the initial portrait (day 11) and the final report (day 35)" }, { b: "1 certificate", s: "for each leader who completes the cycle" },
    ],
    fine: "No individual answer is ever shown to the company: only the shape of the group, and never for groups of fewer than 5 people.",
  },
  sob: { h2: "Tailored to your organization.", p: "Do you have a theme of your own, such as a change, a new goal or one of your company values? We create a custom experience with the same method: story, decisions, group portrait and practices.", botao: "Talk about a project" },
  faq: {
    kicker: "Frequently asked questions", h2: "What companies ask before hiring us.",
    itens: [
      ["Do you deliver a diagnosis?", "No. We deliver the group portrait, on day 11, and the final report, on day 35. They show how your leaders decide when facing authority, silence and the team's voice, in a simulated situation. It is not a psychological diagnosis or an individual assessment."],
      ["What does the company receive at the end of the cycle?", "The final report, in PDF: participation, the group's stances in the story and in the practices, points to watch, a technical note with the method and references, and a recommendation for the next level. Each leader who completes the cycle receives a certificate with the training hours."],
      ["Can I see each leader's results?", "No. You see which stage each person is at and who is behind, but never what each person answered. Results are always for the group, and no data is shown for groups of fewer than 5 people. Each leader sees their own profile."],
      ["What do leaders do after the story?", "Three practices, one per week, about 5 minutes each. They are work situations in the same format as the story, chosen by the stance that showed up most in each person's decisions: the cost of silence, trust with follow-up, or questioning without stalling."],
      ["How much time will my leaders spend?", "About 2 hours in the story, over several sessions across ten days, and about 15 minutes in the three practices. No one leaves work."],
      ["Do you guarantee behavior change?", "We do not promise that. The final report shows what stayed the same and what changed between the story and the practices, with a clear note that it is not a guarantee of behavior change."],
      ["How many people fit in a group?", "From 6 leaders, with up to 20 per group recommended. Above that, we split into groups of 10 to 15."],
      ["How much does it cost?", "Pricing is per participant, with a minimum of 6, and the person in charge is not charged. We send a proposal priced for the size of your group."],
      ["As the person in charge, do I need to live the story?", "It is not required, but we recommend it. In the proposal you choose: live it before the group, with your own link that is not included in the portrait, or together with the leaders."],
      ["How is this different from a training course or a talk?", "In a talk, the leader listens. In Coonto, they decide, see the consequence and then practice with work situations. And the company receives a portrait of how the group decides, which a talk does not deliver."],
      ["Do I need to install anything?", "No. Each leader gets a personal link and uses it on a phone or computer."],
      ["Is the experience available in English?", "The short experience is: Bartleby, the Scrivener, by Herman Melville, about 15 minutes. The full edition, with The Alienist, is currently in Brazilian Portuguese. Talk to us if your group needs it in English."],
      ["What about data protection?", "Data is stored in Brazil and handled under the LGPD, Brazil's data protection law. Participants are told on their first access that the company only sees group results."],
      ["What happens after the 35 days?", "The final report recommends the next story for the group's blind spot. It starts at least a month later, with its own proposal and no automatic renewal."],
    ],
    fine: "Another question? WhatsApp +55 11 99481-4644 or vendas@coonto.com.",
  },
  proposta: {
    kicker: "Proposal", h2: "Tell us the size of your group and the theme.", lead: "Each proposal is built for your organization. We reply by email.",
    itens: ["Groups starting at 6 leaders", "Fully online, on a phone or computer", "The person in charge can live the story beforehand, free of charge"],
  },
};

const es: TextosCorporate = {
  meta: {
    titulo: "Coonto Corporate — simulador de decisiones para líderes",
    descricao: "Desarrollo de líderes en forma de simulación: cada líder decide dentro de una obra clásica, lleva tres prácticas a su día a día y la empresa recibe el retrato de cómo decide el grupo.",
    servico: "Coonto Corporate — ciclo de 35 días", tipoServico: "Desarrollo de liderazgo",
    descServico: "Cada líder vive una obra clásica completa, decide en el lugar de los personajes y realiza tres prácticas basadas en situaciones de trabajo. La empresa recibe el retrato del grupo el día 11 y el informe final el día 35.",
  },
  hero: {
    kicker: "Coonto Corporate · desarrollo de líderes", h1a: "Un simulador de decisiones ", h1b: "para sus líderes.",
    lead: "Sus líderes deciden en el lugar de los personajes de un clásico, ante dilemas que toda empresa conoce: **presión por resultados, uso del poder, discrepar o quedarse callado**. Después, enfrentan **tres situaciones** de trabajo en el mismo formato, **una por semana**, elegidas según cómo decidió cada uno en la obra.",
    para: "La empresa recibe:",
    ganhos: [
      "**El retrato de cómo decide el grupo**, el día 11, sin identificar a nadie",
      "**El informe final**, el día 35: las posturas del grupo en la obra y en el trabajo, y los puntos de atención",
      "**Evidencia de la formación** de líderes, con un certificado para cada uno",
    ],
    proposta: "Solicitar propuesta", experimentar: "Pruébelo 15 minutos",
    nota1: "Unas 2 horas por líder en la obra, en línea y en varias sesiones, y 15 minutos en las tres situaciones. Nadie deja el trabajo.",
    nota2: "¿Por qué un clásico? Nadie se pone a la defensiva frente a un personaje: ante el doctor Bacamarte, el líder responde lo que haría de verdad, no lo que el jefe quiere oír.",
    alt: "El doctor Bacamarte frente al pueblo de Itaguaí", figT: "¿Quién decide qué es normal?", figS: "El alienista, de Machado de Assis",
    aviso: "Prueba ya una experiencia corta en español, con El conde Lucanor. La edición completa (El alienista) está en portugués de Brasil.",
  },
  refs: {
    kicker: "Lo que el mundo ya hace", h2: "Las mejores escuelas de liderazgo usan literatura y decisiones.",
    lead: "No es una moda. Así forman líderes algunas de las instituciones más respetadas del mundo.",
    itens: [
      { nome: "Harvard Business School", pais: "EE. UU.", texto: "Una asignatura del MBA usa novelas y cuentos, de Sófocles a Conrad, en lugar de estudios de caso para discutir el carácter del líder." },
      { nome: "Aspen Institute", pais: "EE. UU.", texto: "Ejecutivos pasan una semana discutiendo textos clásicos con un moderador. El seminario cuesta US$ 14.450 por persona." },
      { nome: "INSEAD", pais: "Francia", texto: "Lanzó escenarios interactivos para ejecutivos que cambian según las decisiones de cada participante." },
      { nome: "Wharton", pais: "EE. UU.", texto: "Un laboratorio entero dedicado a enseñar con narrativa, juego y simulación." },
    ],
    fine: "Ejemplos públicos de cada institución. Coonto no tiene vínculo con ellas.",
  },
  como: {
    kicker: "Cómo funciona", h2: "Vivir, decidir y practicar.",
    lead: "Nadie queda señalado. La historia pone al líder frente al poder, las reglas y el coraje sin hablar de nadie en la sala.",
    passos: [
      { t: "Cada líder vive la obra", p: "La edición completa, en escenas cortas con narración y voces, en el celular o en la computadora. Son 17 decisiones, cada una con tres caminos y ninguno correcto. Unas 2 horas, en varias sesiones." },
      { t: "El retrato del grupo", p: "El día 11, las elecciones se convierten en un retrato de cómo decide el grupo: cuántos confiaron, cuántos cuestionaron, dónde están los puntos ciegos. Nunca el camino de una persona." },
      { t: "Las prácticas", p: "Cada líder recibe tres situaciones de trabajo, una por semana, de unos 5 minutos, elegidas según la postura que más apareció en sus decisiones. El día 35, el informe final cierra el ciclo." },
    ],
  },
  porque: {
    kicker: "Por qué funciona", h2: "Quien decide, aprende.",
    lead: "Una revisión de 65 estudios con más de 6.000 adultos comparó a quienes aprendieron decidiendo en simulaciones con quienes aprendieron de otra forma.",
    nums: [{ b: "+20%", s: "de confianza para actuar" }, { b: "+14%", s: "de saber hacer en la práctica" }, { b: "+9%", s: "de recuerdo posterior" }],
    fine: "Sitzmann (2011), Personnel Psychology. El mismo estudio muestra que la ganancia es mayor cuando la persona decide de verdad y la simulación se combina con otras formas de aprender. Por eso Coonto une la obra con las prácticas.",
  },
  obras: {
    kicker: "Las obras", h2: "Cada clásico, un dilema de liderazgo.",
    itens: [
      { titulo: "El alienista (O Alienista)", autor: "Machado de Assis", tema: "Poder, métricas y quién tiene el coraje de cuestionar", status: "Disponible" },
      { titulo: "Dom Casmurro", autor: "Machado de Assis", tema: "Certeza sin pruebas: decidir por las apariencias", status: "En producción" },
      { titulo: "Memórias de Martha", autor: "Júlia Lopes de Almeida", tema: "Mérito, oportunidad y quién se queda atrás", status: "En producción" },
    ],
    botao: "Probar",
  },
  rel: {
    kicker: "Lo que recibe la organización", h2: "Un retrato de cómo decide su grupo.",
    lead: "Las decisiones de cada persona se convierten en un retrato del grupo, sin identificar a nadie. El retrato llega el día 11; el informe final, el día 35.",
    silencio: { t: "Índice de silencio", p: "de las decisiones en que los líderes no cuestionaron a la autoridad técnica." },
    grupo: { t: "Cómo decide el grupo", leg: ["confió en la autoridad", "cuestionó", "se protegió"] },
    cego: { t: "Dónde está el punto ciego", barras: ["dejarían una decisión técnica sin que nadie le diera seguimiento", "aceptarían en silencio un criterio nuevo impuesto por un especialista", "cambiarían de bando cuando el poder cambia de manos"], de: "de" },
    part: { t: "Participación", big: "9 de 9", p: "terminaron la obra; 8 de 9 hicieron las tres prácticas.", obra: "obra", praticas: "prácticas" },
    fine: "Ejemplo con datos ilustrativos de un grupo de 9 líderes. Cada organización recibe el retrato y el informe final, con nota técnica y referencias, en PDF. No es un diagnóstico ni una evaluación individual.",
    botao: "Probar y ver el informe",
  },
  uniq: {
    kicker: "Solo Coonto", h2: "El método de las grandes escuelas, para todos los niveles.",
    itens: [
      { b: "Clásicos brasileños", s: "Machado de Assis, Júlia Lopes de Almeida y otros, en escenas con narración y voces. Un catálogo que ningún proveedor extranjero tiene." },
      { b: "El retrato del grupo", s: "Las decisiones se convierten en un retrato de cómo decide su grupo. Sin exponer a nadie: solo la forma del grupo." },
      { b: "Para cualquier persona", s: "Funciona para la dirección y para los equipos de primera línea: escenas cortas, voz y celular, sin exigir hábito de lectura." },
      { b: "Sin viajes ni semanas fuera", s: "Unas 2 horas de obra, en sesiones, y tres prácticas de 5 minutos. El grupo no deja el trabajo." },
    ],
    cab: ["Seminario de clásicos tradicional", "Coonto Corporate"],
    linhas: [
      ["Formato", "Presencial, una semana", "En línea, unas 2 horas por persona, en sesiones, + 3 prácticas"],
      ["Grupo", "15 a 20 ejecutivos", "Grupos desde 6 líderes"],
      ["Idioma y obras", "Inglés, textos clásicos occidentales", "Portugués, clásicos brasileños"],
      ["Lo que queda", "La experiencia de quien asistió", "El retrato del grupo, el informe final y el certificado de cada líder"],
      ["Inversión", "US$ 14.450 por persona", "Una fracción de eso, por grupo"],
    ],
    fine: "Referencia: Aspen Executive Seminar 2027.",
  },
  quem: {
    kicker: "Para quién", h2: "Empresas y sector público.",
    empresas: { t: "Empresas", itens: ["Desarrollo de líderes y de nuevos gerentes", "Encuentros de liderazgo y convenciones", "Cultura, valores y la forma en que decide la empresa", "Formación de líderes dentro del plan de desarrollo de personas"] },
    publico: { t: "Sector público", itens: ["Ética, uso del poder y respeto a las reglas", "Atención al ciudadano", "Jefaturas y equipos de municipios, secretarías y organismos públicos"] },
  },
  ciclo: {
    kicker: "El ciclo", h2: "35 días, de la invitación al informe final.",
    lead: "Cada etapa tiene un plazo y un entregable. El responsable sigue todo en un panel, sin tener que enviar nada a los participantes.",
    etapas: [
      { quando: "Antes de empezar", t: "Propuesta y lista", p: "La empresa define a los responsables, quiénes participan y la fecha de inicio. El responsable elige si vive la obra antes del grupo, con un enlace propio, o junto con los líderes.", dl: ["Quién", "Responsable y Coonto", "Entregable", "Grupo listo para empezar"] },
      { quando: "Días 1 a 10", t: "La obra", p: "Cada líder recibe su enlace personal y vive El alienista a su propio ritmo, en sesiones. El día 8, el responsable recibe la lista de quienes aún no terminan.", dl: ["Quién y cuánto tiempo", "Líderes · unas 2 horas", "Entregable", "Recordatorios y lista de rezagados"] },
      { quando: "Día 11", t: "Retrato inicial", p: "Cómo decide el grupo ante la autoridad, el silencio y la voz del equipo, con los puntos ciegos y prácticas sugeridas para la empresa.", dl: ["Quién", "Responsable", "Entregable", "Retrato del grupo en PDF"] },
      { quando: "Días 12 a 32", t: "Las prácticas", p: "Tres situaciones de trabajo, una por semana, en el mismo formato de la obra: escena, decisión, consecuencia y consejo.", dl: ["Quién y cuánto tiempo", "Líderes · unos 5 min cada una", "Entregable", "Avance en el panel"] },
      { quando: "Día 35", t: "Informe final", p: "Participación, las posturas en la obra y en las prácticas, puntos de atención y nota técnica. Cada líder que termine recibe su certificado.", dl: ["Quién", "Responsable y líderes", "Entregable", "Informe final y certificados"] },
      { quando: "Después", t: "Siguiente nivel", p: "El informe recomienda la siguiente obra para el punto ciego del grupo. Comienza al menos un mes después, con propuesta propia y sin renovación automática.", dl: ["Quién", "La empresa decide", "Entregable", "Recomendación con su porqué"] },
    ],
    tempos: [
      { b: "unas 2 horas", s: "de cada líder en la obra, en varias sesiones" }, { b: "15 minutos", s: "de cada líder en las tres prácticas, en tres semanas" },
      { b: "2 informes", s: "el retrato inicial (día 11) y el informe final (día 35)" }, { b: "1 certificado", s: "para cada líder que termine el ciclo" },
    ],
    fine: "Ninguna respuesta individual se muestra a la empresa: solo la forma del grupo, y nunca de grupos de menos de 5 personas.",
  },
  sob: { h2: "A la medida de su organización.", p: "¿Tiene un tema propio, como un cambio, una meta nueva o un valor de la casa? Creamos una experiencia personalizada con el mismo método: historia, decisiones, retrato del grupo y prácticas.", botao: "Conversar sobre un proyecto" },
  faq: {
    kicker: "Preguntas frecuentes", h2: "Lo que preguntan las empresas antes de contratar.",
    itens: [
      ["¿Entregan un diagnóstico?", "No. Entregamos el retrato del grupo, el día 11, y el informe final, el día 35. Muestran cómo deciden sus líderes ante la autoridad, el silencio y la voz del equipo, en una situación simulada. No es un diagnóstico psicológico ni una evaluación individual."],
      ["¿Qué recibe la empresa al final del ciclo?", "El informe final, en PDF: participación, las posturas del grupo en la obra y en las prácticas, puntos de atención, una nota técnica con el método y las referencias, y la recomendación del siguiente nivel. Cada líder que termine recibe un certificado con la carga horaria."],
      ["¿Puedo ver el resultado de cada líder?", "No. Usted ve en qué etapa está cada uno y quién va atrasado, pero nunca lo que respondió cada persona. Los resultados son siempre del grupo, y no se muestra ningún dato de grupos de menos de 5 personas. Cada líder ve su propio perfil."],
      ["¿Qué hacen los líderes después de la obra?", "Tres prácticas, una por semana, de unos 5 minutos cada una. Son situaciones de trabajo en el mismo formato de la obra, elegidas según la postura que más apareció en las decisiones de cada uno: el costo del silencio, confiar con seguimiento o cuestionar sin trabar."],
      ["¿Cuánto tiempo dedicarán mis líderes?", "Unas 2 horas a la obra, en varias sesiones a lo largo de diez días, y unos 15 minutos a las tres prácticas. Nadie deja el trabajo."],
      ["¿Garantizan un cambio de comportamiento?", "No lo prometemos. El informe final muestra lo que se mantuvo y lo que cambió entre la obra y las prácticas, con la advertencia de que no es garantía de cambio de comportamiento."],
      ["¿Cuántas personas caben en un grupo?", "Desde 6 líderes, con un máximo recomendado de 20 por grupo. Por encima de eso, dividimos en grupos de 10 a 15."],
      ["¿Cuánto cuesta?", "El valor es por participante, con un mínimo de 6, y no se cobra el lugar de la persona responsable. Enviamos la propuesta con el valor para el tamaño de su grupo."],
      ["Como responsable, ¿necesito vivir la obra?", "No es obligatorio, pero lo recomendamos. En la propuesta usted elige: vivirla antes del grupo, con un enlace propio que no entra en el retrato, o junto con los líderes."],
      ["¿En qué se diferencia de una capacitación o una charla?", "En la charla, el líder escucha. En Coonto, decide, ve la consecuencia y después practica con situaciones de trabajo. Y la empresa recibe el retrato de cómo decide el grupo, algo que una charla no entrega."],
      ["¿Hay que instalar algo?", "No. Cada líder recibe un enlace personal y lo usa en el celular o en la computadora."],
      ["¿La experiencia está en español?", "La experiencia corta sí: El paño del rey, de El conde Lucanor, unos 15 minutos. La edición completa, con El alienista, está por ahora en portugués de Brasil. Hable con nosotros si su grupo la necesita en español."],
      ["¿Y la protección de datos?", "Los datos se guardan en Brasil y siguen la LGPD, la ley brasileña de protección de datos. Los participantes son informados en su primer acceso de que la empresa solo ve los resultados del grupo."],
      ["¿Y después de los 35 días?", "El informe final recomienda la siguiente obra para el punto ciego del grupo. Comienza al menos un mes después, con propuesta propia y sin renovación automática."],
    ],
    fine: "¿Otra pregunta? WhatsApp +55 11 99481-4644 o vendas@coonto.com.",
  },
  proposta: {
    kicker: "Propuesta", h2: "Cuéntenos el tamaño del grupo y el tema.", lead: "Cada propuesta se arma para su organización. Respondemos por correo electrónico.",
    itens: ["Grupos desde 6 líderes", "Todo en línea, en el celular o en la computadora", "La persona responsable puede vivir la obra antes, sin costo"],
  },
};

export const TEXTOS_CORPORATE: Record<Idioma, TextosCorporate> = { "pt-BR": ptBR, "pt-PT": ptPT, en, es };
