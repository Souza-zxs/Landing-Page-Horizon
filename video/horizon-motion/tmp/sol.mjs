// tmp/stub.js
var h = new Proxy({}, { get: () => () => null });
var Users = 1;
var Radar = 1;
var MessagesSquare = 1;
var FileText = 1;
var MessageCircle = 1;
var PhoneCall = 1;
var Stethoscope = 1;
var Handshake = 1;
var LayoutDashboard = 1;
var ChartColumn = 1;

// ../../src/data/solucoes.ts
var CATEGORIAS = [
  {
    id: "inteligencia-comercial",
    indice: 1,
    titulo: "Intelig\xEAncia Comercial",
    chamada: "Para vender com mais crit\xE9rio: saber quem priorizar, o que o cliente disse e o que propor."
  },
  {
    id: "atendimento-conversao",
    indice: 2,
    titulo: "Atendimento e Convers\xE3o",
    chamada: "Para responder r\xE1pido, qualificar bem e n\xE3o deixar oportunidade esfriar."
  },
  {
    id: "operacao-gestao",
    indice: 3,
    titulo: "Opera\xE7\xE3o e Gest\xE3o",
    chamada: "Para enxergar a opera\xE7\xE3o inteira e decidir com base em dados, n\xE3o em achismo."
  }
];
var passos = (foco) => [
  {
    titulo: "Entendimento da opera\xE7\xE3o",
    texto: `Come\xE7amos mapeando como ${foco} funciona hoje na sua empresa: onde trava, quem participa e o que precisa melhorar.`
  },
  {
    titulo: "Estrutura\xE7\xE3o do processo",
    texto: "Antes de tecnologia, definimos o fluxo ideal e as regras do seu neg\xF3cio, para que a solu\xE7\xE3o reflita a realidade da opera\xE7\xE3o."
  },
  {
    titulo: "Constru\xE7\xE3o e ajuste",
    texto: "A solu\xE7\xE3o \xE9 configurada para o seu cen\xE1rio e ajustada com a sua equipe, em vez de ser entregue como pacote fechado."
  }
];
var SOLUCOES = [
  // ── Inteligência Comercial ────────────────────────────────────────────
  {
    slug: "zyra",
    categoria: "inteligencia-comercial",
    nome: "ZYRA",
    icone: Users,
    descricao: "CRM, automa\xE7\xE3o e intelig\xEAncia comercial para organizar opera\xE7\xF5es de vendas e relacionamento.",
    problema: "Contatos espalhados em planilhas e conversas, sem vis\xE3o clara do funil e do hist\xF3rico de cada cliente.",
    aplicacoes: [
      "Organiza\xE7\xE3o de contatos e oportunidades em um s\xF3 lugar",
      "Acompanhamento do funil de vendas pela equipe",
      "Automa\xE7\xE3o de rotinas comerciais repetitivas",
      "Relacionamento com clientes ao longo do tempo"
    ],
    beneficios: [
      "Vis\xE3o \xFAnica da opera\xE7\xE3o comercial",
      "Menos informa\xE7\xE3o perdida entre vendedores",
      "Mais tempo da equipe dedicado a vender"
    ],
    visaoGeral: "A ZYRA \xE9 o CRM da Horizon, voltado a empresas que precisam organizar vendas e relacionamento com apoio de automa\xE7\xE3o e intelig\xEAncia comercial.",
    comoFunciona: passos("o processo comercial")
  },
  {
    slug: "lead-intelligence",
    categoria: "inteligencia-comercial",
    nome: "LEAD INTELLIGENCE",
    icone: Radar,
    descricao: "Qualifica\xE7\xE3o, an\xE1lise e prioriza\xE7\xE3o de oportunidades comerciais.",
    problema: "A equipe gasta energia com leads de baixo potencial enquanto oportunidades melhores esperam.",
    aplicacoes: [
      "Qualifica\xE7\xE3o de leads antes do contato comercial",
      "An\xE1lise de oportunidades para apoiar a prioriza\xE7\xE3o",
      "Direcionamento do time para quem tem mais chance de avan\xE7ar"
    ],
    beneficios: [
      "Crit\xE9rio claro para decidir quem atender primeiro",
      "Esfor\xE7o comercial concentrado onde faz diferen\xE7a",
      "Menos desperd\xEDcio com contatos fora do perfil"
    ],
    visaoGeral: "Apoia a decis\xE3o de onde investir o tempo comercial, a partir da qualifica\xE7\xE3o e an\xE1lise das oportunidades que chegam \xE0 empresa.",
    comoFunciona: passos("a capta\xE7\xE3o e o tratamento de leads")
  },
  {
    slug: "conversation-intelligence",
    categoria: "inteligencia-comercial",
    nome: "CONVERSATION INTELLIGENCE",
    icone: MessagesSquare,
    descricao: "An\xE1lise de conversas comerciais, identifica\xE7\xE3o de obje\xE7\xF5es e extra\xE7\xE3o de informa\xE7\xF5es estrat\xE9gicas.",
    problema: "O que o cliente diz nas conversas fica perdido: obje\xE7\xF5es, necessidades e sinais de compra n\xE3o viram informa\xE7\xE3o \xFAtil.",
    aplicacoes: [
      "An\xE1lise de conversas e reuni\xF5es comerciais",
      "Identifica\xE7\xE3o de obje\xE7\xF5es recorrentes",
      "Extra\xE7\xE3o de informa\xE7\xF5es para alimentar o CRM e as propostas"
    ],
    beneficios: [
      "Aprendizado comercial a partir de conversas reais",
      "Informa\xE7\xF5es estrat\xE9gicas registradas sem trabalho manual",
      "Base melhor para as pr\xF3ximas abordagens"
    ],
    visaoGeral: "Transforma conversas comerciais em informa\xE7\xE3o estruturada, para que obje\xE7\xF5es e necessidades do cliente orientem as pr\xF3ximas decis\xF5es.",
    comoFunciona: passos("a condu\xE7\xE3o das conversas comerciais")
  },
  {
    slug: "proposal-engine",
    categoria: "inteligencia-comercial",
    nome: "PROPOSAL ENGINE",
    icone: FileText,
    descricao: "Transforma\xE7\xE3o de informa\xE7\xF5es comerciais e diagn\xF3sticos em propostas estruturadas.",
    problema: "Montar propostas \xE9 lento e inconsistente: cada uma sai de um jeito e o aprendizado da reuni\xE3o n\xE3o chega ao documento.",
    aplicacoes: [
      "Gera\xE7\xE3o de propostas a partir do diagn\xF3stico do cliente",
      "Padroniza\xE7\xE3o do formato e da linguagem das propostas",
      "Proposta p\xFAblica compartilh\xE1vel por link"
    ],
    beneficios: [
      "Proposta mais r\xE1pida entre a reuni\xE3o e o envio",
      "Padr\xE3o consistente em toda a equipe",
      "Linguagem compreens\xEDvel por quem decide, n\xE3o s\xF3 por t\xE9cnicos"
    ],
    visaoGeral: "Converte as informa\xE7\xF5es levantadas com o cliente em uma proposta organizada, partindo do problema e chegando ao resultado esperado.",
    comoFunciona: passos("a elabora\xE7\xE3o de propostas")
  },
  // ── Atendimento e Conversão ───────────────────────────────────────────
  {
    slug: "ai-whatsapp-agent",
    categoria: "atendimento-conversao",
    nome: "AI WHATSAPP AGENT",
    icone: MessageCircle,
    descricao: "Agentes inteligentes para atendimento, qualifica\xE7\xE3o e relacionamento pelo WhatsApp.",
    problema: "Mensagens demoram a ser respondidas e o atendimento depende de algu\xE9m dispon\xEDvel o tempo todo.",
    aplicacoes: [
      "Atendimento inicial de clientes e interessados",
      "Qualifica\xE7\xE3o de contatos antes de chegar ao time",
      "Relacionamento cont\xEDnuo pelo canal que o cliente j\xE1 usa"
    ],
    beneficios: [
      "Resposta mais r\xE1pida ao primeiro contato",
      "Equipe atende conversas j\xE1 qualificadas",
      "Menos oportunidades perdidas por demora"
    ],
    visaoGeral: "Um agente de IA que conversa com clientes pelo WhatsApp, configurado conforme o processo de atendimento de cada empresa.",
    comoFunciona: passos("o atendimento pelo WhatsApp")
  },
  {
    slug: "ai-voice-agent",
    categoria: "atendimento-conversao",
    nome: "AI VOICE AGENT",
    icone: PhoneCall,
    descricao: "Agentes de voz para atendimento telef\xF4nico e opera\xE7\xF5es de comunica\xE7\xE3o.",
    problema: "Liga\xE7\xF5es sem atendimento ou opera\xE7\xF5es de contato por telefone que consomem muito tempo da equipe.",
    aplicacoes: [
      "Atendimento telef\xF4nico",
      "Opera\xE7\xF5es de comunica\xE7\xE3o por voz"
    ],
    beneficios: [
      "Liga\xE7\xF5es atendidas com padr\xE3o de conversa definido",
      "Equipe liberada de contatos repetitivos"
    ],
    visaoGeral: "Agentes de voz para empresas que precisam atender ou se comunicar por telefone com consist\xEAncia.",
    comoFunciona: passos("o atendimento por telefone")
  },
  {
    slug: "ai-clinic-secretary",
    categoria: "atendimento-conversao",
    nome: "AI CLINIC SECRETARY",
    icone: Stethoscope,
    descricao: "Assistente inteligente para cl\xEDnicas, organiza\xE7\xE3o de atendimentos e solicita\xE7\xF5es de agendamento.",
    problema: "A recep\xE7\xE3o fica sobrecarregada com mensagens e pedidos de agendamento, e pacientes ficam sem retorno.",
    aplicacoes: [
      "Recebimento de solicita\xE7\xF5es de agendamento",
      "Organiza\xE7\xE3o dos atendimentos da cl\xEDnica",
      "Primeiro contato com pacientes"
    ],
    beneficios: [
      "Recep\xE7\xE3o com menos carga operacional",
      "Pacientes com retorno mais r\xE1pido",
      "Agenda e solicita\xE7\xF5es mais organizadas"
    ],
    visaoGeral: "Assistente pensado para a rotina de cl\xEDnicas, que organiza atendimentos e recebe solicita\xE7\xF5es de agendamento.",
    comoFunciona: passos("a recep\xE7\xE3o e a agenda da cl\xEDnica")
  },
  {
    slug: "ai-sdr",
    categoria: "atendimento-conversao",
    nome: "AI SDR",
    icone: Handshake,
    descricao: "Agente de desenvolvimento comercial para primeiro contato, identifica\xE7\xE3o de necessidades e qualifica\xE7\xE3o de leads.",
    problema: "O primeiro contato com leads \xE9 demorado ou inconsistente, e o time comercial perde tempo descobrindo o b\xE1sico.",
    aplicacoes: [
      "Primeiro contato com novos leads",
      "Identifica\xE7\xE3o das necessidades do potencial cliente",
      "Qualifica\xE7\xE3o para repasse ao time comercial"
    ],
    beneficios: [
      "Leads abordados sem atraso",
      "Vendedores entram quando j\xE1 existe contexto",
      "Processo de qualifica\xE7\xE3o padronizado"
    ],
    visaoGeral: "Faz o papel de pr\xE9-vendas: aborda, entende a necessidade e qualifica o lead antes de pass\xE1-lo ao time.",
    comoFunciona: passos("a pr\xE9-venda")
  },
  // ── Operação e Gestão ─────────────────────────────────────────────────
  {
    slug: "horizon-ops",
    categoria: "operacao-gestao",
    nome: "HORIZON OPS",
    icone: LayoutDashboard,
    descricao: "Solu\xE7\xF5es para centraliza\xE7\xE3o, acompanhamento e organiza\xE7\xE3o de processos empresariais.",
    problema: "Processos espalhados em ferramentas, planilhas e pessoas, sem acompanhamento claro do que est\xE1 acontecendo.",
    aplicacoes: [
      "Centraliza\xE7\xE3o de processos internos",
      "Acompanhamento do andamento das rotinas",
      "Organiza\xE7\xE3o de fluxos que hoje dependem de controles manuais"
    ],
    beneficios: [
      "Opera\xE7\xE3o mais organizada e vis\xEDvel",
      "Menos retrabalho manual",
      "Base s\xF3lida para escalar sem perder controle"
    ],
    visaoGeral: "Solu\xE7\xF5es operacionais sob medida: partem do processo real da empresa para centraliz\xE1-lo e torn\xE1-lo acompanh\xE1vel.",
    comoFunciona: passos("a opera\xE7\xE3o")
  },
  {
    slug: "business-intelligence",
    categoria: "operacao-gestao",
    nome: "BUSINESS INTELLIGENCE",
    icone: ChartColumn,
    descricao: "Dashboards e intelig\xEAncia de dados para acompanhamento de indicadores e decis\xF5es gerenciais.",
    problema: "Os n\xFAmeros existem, mas est\xE3o dispersos e chegam tarde, ent\xE3o decis\xF5es s\xE3o tomadas sem dados confi\xE1veis.",
    aplicacoes: [
      "Dashboards de indicadores do neg\xF3cio",
      "Acompanhamento gerencial da opera\xE7\xE3o",
      "Apoio a decis\xF5es com base em dados"
    ],
    beneficios: [
      "Indicadores reunidos em um s\xF3 lugar",
      "Decis\xF5es gerenciais mais embasadas",
      "Menos tempo montando relat\xF3rios manualmente"
    ],
    visaoGeral: "Re\xFAne os dados da opera\xE7\xE3o em pain\xE9is e an\xE1lises que ajudam gestores a acompanhar indicadores e decidir.",
    comoFunciona: passos("o acompanhamento de indicadores")
  }
];
var FLUXO_HORIZON = ["Problema", "Processo", "Tecnologia", "Solu\xE7\xE3o", "Resultado"];
export {
  CATEGORIAS,
  FLUXO_HORIZON,
  SOLUCOES
};
