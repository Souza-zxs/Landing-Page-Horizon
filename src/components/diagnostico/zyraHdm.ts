export interface Pilar3C {
  letra: string;
  nome: string;
  dor: string;
  ganho: string;
}

export interface Objecao {
  n: string;
  titulo: string;
  texto: string;
  resposta: string;
}

export interface Fase {
  n: number;
  nome: string;
  foco: string;
  itens: string[];
}

export const zyraHdm = {
  slug: "zyra-hdm",
  empresa: "Zyra (base HDM)",
  data: "Dezembro 2026",
  contexto: [
    "Zyra nasce sobre a base técnica do HDM, adquirido pela Horizon.",
    "Hoje, a maioria das empresas do ICP opera marketing, vendas e CS em ferramentas separadas, com dados que não conversam entre si.",
    "Cada ferramenta tem sua própria mensalidade, implementação e curva de aprendizado — o custo real é a soma das três mais o tempo de integração.",
    "A Horizon já tem oferta de diagnóstico consultivo e base de leads para abordar esse problema de forma concreta, não genérica.",
    "Posicionamento ainda em construção: preço de referência, planos e limites de cada C precisam ser validados antes de qualquer tabela pública.",
  ],
  tresCs: [
    {
      letra: "C",
      nome: "Comunicação (marketing)",
      dor: "Campanhas, leads e conteúdo vivem em ferramentas que não mostram o que realmente virou venda.",
      ganho: "Marketing com custo menor porque para de pagar por uma ferramenta isolada e por integração entre sistemas — e some com o retrabalho de exportar e cruzar planilha.",
    },
    {
      letra: "C",
      nome: "Comercial (vendas)",
      dor: "Pipeline espalhado entre WhatsApp, planilha e CRM genérico; gestor não sabe o que está prestes a fechar.",
      ganho: "Controle de vendas em uma tela só: estágio, valor, responsável e próximo passo de cada negociação, sem depender da memória de quem vende.",
    },
    {
      letra: "C",
      nome: "CS (sucesso do cliente)",
      dor: "Pós-venda não é acompanhado de forma estruturada; churn só é percebido quando o cliente já decidiu sair.",
      ganho: "Clareza de quem está em risco, quem está pronto para upsell e qual é a saúde real da carteira — hoje invisível quando CS roda à parte do comercial.",
    },
  ] as Pilar3C[],
  propostaCentral:
    "O argumento central não é 'mais uma ferramenta'. É substituir três assinaturas, três integrações e três fontes de verdade por uma só — com um preço mais baixo do que a soma do que a empresa já paga hoje em marketing, CRM e CS separados.",
  comoVenderReducaoMarketing: [
    "Levantar, no diagnóstico, quanto a empresa já gasta hoje em ferramentas de marketing, automação e CS separadas — não comparar com concorrente, comparar com o próprio gasto atual do cliente.",
    "Mostrar o custo invisível: tempo de equipe integrando planilha, retrabalho de relatório manual, lead que se perde entre marketing e vendas.",
    "Oferecer a redução de preço como consequência da consolidação, não como desconto agressivo de entrada — preço de referência só depois da validação de margem.",
  ],
  comoVenderControleVendas: [
    "Demonstração ao vivo do pipeline único: nada de 'me manda a planilha depois'.",
    "Métrica que o decisor entende: quanto está em negociação, quanto tem previsão de fechar este mês, quem está travado e por quê.",
    "Migração assistida dos dados que já existem (CRM genérico, planilha, WhatsApp) para não perder histórico de cliente.",
  ],
  objecoes: [
    {
      n: "01",
      titulo: "Já temos uma ferramenta de CRM/marketing",
      texto: "O cliente já paga por pelo menos uma das três frentes e resiste a trocar.",
      resposta: "Mostrar o custo somado das ferramentas atuais mais o tempo gasto integrando-as, não vender a troca pela troca.",
    },
    {
      n: "02",
      titulo: "Equipe pequena, medo de processo pesado",
      texto: "Empresas menores temem que uma plataforma unificada signifique mais burocracia.",
      resposta: "Mostrar que menos telas e menos login reduz, não aumenta, a carga operacional da equipe.",
    },
    {
      n: "03",
      titulo: "Migração de dados é arriscada",
      texto: "Medo de perder histórico de clientes e negociações na troca de sistema.",
      resposta: "Migração assistida como parte do escopo contratado, não como responsabilidade do cliente.",
    },
  ] as Objecao[],
  fases: [
    {
      n: 1,
      nome: "Validar a oferta",
      foco: "Confirmar preço de referência e escopo mínimo de cada C antes de vender em escala.",
      itens: [
        "Fechar 2 a 3 clientes piloto a preço de validação, não de tabela final.",
        "Medir tempo real de onboarding e de migração de dados.",
        "Definir o que é 'incluso' e o que é 'evolução do produto' em cada C.",
      ],
    },
    {
      n: 2,
      nome: "Padronizar o diagnóstico comercial",
      foco: "Usar o mesmo formato de diagnóstico consultivo já validado pela Horizon, agora com foco nos 3 Cs.",
      itens: [
        "Levantar o gasto atual do cliente nas três frentes antes de propor preço.",
        "Página de diagnóstico específica para Zyra, nos moldes das já existentes.",
        "Ativar a base de leads existente da Horizon com esse novo discurso.",
      ],
    },
    {
      n: 3,
      nome: "Escalar com recorrência",
      foco: "Transformar os primeiros contratos em referência e repetir o modelo.",
      itens: [
        "Usar os clientes piloto como caso de uso real (com autorização).",
        "Ajustar preço de tabela com base em margem confirmada, não em estimativa.",
        "Decidir se CS entra como módulo incluso ou complementar pago à parte.",
      ],
    },
  ] as Fase[],
  premissas: [
    "Qual é exatamente o escopo técnico herdado do HDM em cada um dos 3 Cs hoje — o que já funciona e o que ainda é promessa.",
    "Termos da aquisição do HDM: o que foi comprado (código, base de clientes, marca) e quais obrigações vêm junto.",
    "Preço de referência de cada plano, só depois de confirmar custo de operação e margem mínima aceitável.",
    "Se CS entra como parte do pacote principal ou como complemento pago à parte.",
    "Confirmação do conceito dos '3 Cs' (Comunicação, Comercial, CS) como o eixo de comunicação da oferta — ainda não validado em texto final de marca.",
  ],
};
