export interface Marco {
  mes: string;
  meta: number;
  acumulado: number;
}

export interface Trimestre {
  n: number;
  nome: string;
  valor: number;
  itens: string[];
}

export interface LinhaReceita {
  nome: string;
  valor: number;
}

export interface RecorrenciaProduto {
  produto: string;
  sistema: string;
  tipo: string;
  valorAnual: number;
}

export interface Pilar {
  nome: string;
  itens: string[];
}

export const plano2027 = {
  slug: "horizon-2027",
  empresa: "Horizon Labs",
  data: "Dezembro 2026",
  metaAnual: 5_000_000,
  metaJan: 150_000,
  metaDez: 700_000,
  contexto: [
    "Faturamento mensal da Horizon oscilou nos últimos meses, sem recorrência consolidada.",
    "Caixa da empresa é baixo e varia com cada recebimento pontual.",
    "Sócios: Daniel, Thulio, Samuel (também dono da Insight Assessoria, cliente da Horizon) e Ygor.",
    "Daniel (CEO, fazendo acontecer dentro da Paraíba) e Thulio (desenvolvimento) são o operacional — o coração da operação.",
    "Samuel e Ygor são os sócios que levam a Horizon pra fora da Paraíba: presença em eventos e abertura de mercado em outros estados.",
    "Produtos em diferentes estágios: Horizon Cyber com oferta de entrada definida (assessment), Zyra perto do lançamento (sobre a base do HDM), Horizon Connect validado no piloto da Insight, ERP em desenvolvimento.",
    "Base comercial existente: mais de 5 mil leads históricos, cerca de 2.316 de campanha de IA no WhatsApp e cerca de 3.000 contatos de outreach, hoje subaproveitada.",
    "Propostas em andamento com Insight Assessoria, Distribuidora Itamaracá e outros clientes ainda não fechadas ou não recorrentes.",
  ],
  gargalo:
    "O gargalo não é geração de leads — a base já existe e está subaproveitada. É a conversão em contratos recorrentes e a disciplina comercial para transformar diagnóstico em fechamento, mês a mês, sem depender de um único cliente ou recebimento pontual para pagar o mês seguinte.",
  marcos: [
    { mes: "Janeiro", meta: 150_000, acumulado: 150_000 },
    { mes: "Fevereiro", meta: 200_000, acumulado: 350_000 },
    { mes: "Março", meta: 250_000, acumulado: 600_000 },
    { mes: "Abril", meta: 300_000, acumulado: 900_000 },
    { mes: "Maio", meta: 350_000, acumulado: 1_250_000 },
    { mes: "Junho", meta: 400_000, acumulado: 1_650_000 },
    { mes: "Julho", meta: 450_000, acumulado: 2_100_000 },
    { mes: "Agosto", meta: 500_000, acumulado: 2_600_000 },
    { mes: "Setembro", meta: 550_000, acumulado: 3_150_000 },
    { mes: "Outubro", meta: 550_000, acumulado: 3_700_000 },
    { mes: "Novembro", meta: 600_000, acumulado: 4_300_000 },
    { mes: "Dezembro", meta: 700_000, acumulado: 5_000_000 },
  ] as Marco[],
  trimestres: [
    {
      n: 1,
      nome: "Construir a máquina comercial",
      valor: 600_000,
      itens: [
        "Validar canais de aquisição.",
        "Colocar Zyra e soluções de IA em operação comercial.",
        "Converter projetos em contratos recorrentes.",
        "Documentar processos de venda e entrega.",
      ],
    },
    {
      n: 2,
      nome: "Ganhar capacidade",
      valor: 1_050_000,
      itens: [
        "Aumentar contratos empresariais.",
        "Fortalecer parcerias e distribuição.",
        "Validar ERP e outros produtos.",
        "Fazer contratações justificadas por demanda e retorno.",
      ],
    },
    {
      n: 3,
      nome: "Escalar a operação",
      valor: 1_500_000,
      itens: [
        "Aumentar receita recorrente.",
        "Expandir canais comerciais.",
        "Reduzir dependência operacional dos fundadores.",
        "Consolidar o núcleo de cinco pessoas.",
      ],
    },
    {
      n: 4,
      nome: "Consolidar os R$ 5 milhões",
      valor: 1_850_000,
      itens: [
        "Aumentar contratos de maior valor.",
        "Expandir clientes existentes.",
        "Melhorar margem e retenção.",
        "Preparar a estrutura de 2028.",
      ],
    },
  ] as Trimestre[],
  indicadores: [
    "Faturamento emitido e receita efetivamente reconhecida.",
    "Dinheiro recebido e fluxo de caixa.",
    "MRR contratado e MRR recebido.",
    "Lucro líquido e margem.",
    "Pipeline comercial e taxa de conversão.",
    "Receita por produto e canal.",
    "Capacidade de entrega por pessoa.",
    "Patrimônio e participação societária dos fundadores.",
  ],
  distribuicao: [
    { nome: "Recorrência (Zyra + Horizon Cyber + Horizon Connect + Seller)", valor: 4_500_000 },
    { nome: "Projetos e implementações (sob medida, assessment avulso)", valor: 1_000_000 },
  ] as LinhaReceita[],
  recorrenciaPorProduto: [
    {
      produto: "Zyra",
      sistema: "SaaS de marketing, comercial e CS em um só lugar, sobre a base do HDM.",
      tipo: "Assinatura mensal por plano/empresa.",
      valorAnual: 1_500_000,
    },
    {
      produto: "Horizon Cyber",
      sistema: "Plano de monitoramento e cuidado contínuo após o assessment de entrada.",
      tipo: "Mensalidade de segurança recorrente (care), separada do assessment avulso.",
      valorAnual: 1_000_000,
    },
    {
      produto: "Horizon Connect",
      sistema: "Plataforma de operação para assessorias e operadores de contas (ex.: Insight/Shopee), validada no piloto da Insight.",
      tipo: "Mensalidade por conta/cliente gerido na plataforma.",
      valorAnual: 1_500_000,
    },
    {
      produto: "Seller (ecossistema)",
      sistema: "Ecossistema de produtos pra vendedor de marketplace: Seller Scope (extensão de navegador por marketplace — Shopee, Mercado Livre, TikTok Shop — com vendas estimadas, faturamento estimado e nota do produto direto na busca/anúncio) e Seller Finance (gestão financeira para vendedores de marketplace).",
      tipo: "Assinatura mensal ou anual por produto do ecossistema (Scope e Finance), vendida separada ou combinada.",
      valorAnual: 500_000,
    },
  ] as RecorrenciaProduto[],
  pilares: [
    {
      nome: "Comercial",
      itens: [
        "Diagnóstico consultivo como porta de entrada, não spam de base fria.",
        "Fechar o que já está em negociação antes de abrir frentes novas.",
        "Ciclo curto (Cyber, software sob medida) sustenta caixa enquanto ciclo longo (contas médias/grandes, institucional) amadurece.",
        "Samuel e Ygor como motor comercial fora da Paraíba: representando a Horizon em eventos e abrindo mercado em outros estados.",
        "Daniel organizando um evento de tecnologia empresarial na Paraíba (IA, automação e segurança cibernética) como vitrine local da Horizon.",
      ],
    },
    {
      nome: "Produto",
      itens: [
        "Zyra como motor de recorrência, não apenas lançamento.",
        "Horizon Cyber com escopo e preço de referência consolidados.",
        "ERP só entra na meta quando tiver cliente pagante confirmado.",
      ],
    },
    {
      nome: "Caixa e operação",
      itens: [
        "Produção read-only por padrão; nenhuma decisão de gasto sem caixa confirmado.",
        "Custos fixos (contabilidade, infraestrutura) cobertos antes de qualquer distribuição.",
        "Separar receita pontual de receita recorrente em todo relatório mensal.",
      ],
    },
    {
      nome: "Pessoas",
      itens: [
        "Núcleo societário: Daniel e Thulio no operacional dentro da Paraíba (CEO e dev); Samuel e Ygor no comercial fora da Paraíba.",
        "Contratação de equipe só com tese econômica clara.",
        "Metas e escopo de cada recorrência passam pelo consentimento dos quatro sócios, não só de quem escreve o plano.",
        "IA e automação absorvendo trabalho repetitivo antes de abrir vaga.",
      ],
    },
  ] as Pilar[],
  premissas: [
    "Qual é o caixa real e as contas em aberto da Horizon hoje, não em atualizações anteriores.",
    "Quais propostas citadas (Insight, Itamaracá, Alberto e outras) já foram assinadas e com que valor e recorrência.",
    "Status comercial real de Zyra: já há cliente pagante ou segue em lançamento.",
    "Consentimento formal dos quatro sócios (Daniel, Thulio, Samuel, Ygor) sobre as metas e o escopo de cada recorrência antes de tratar este plano como compromisso.",
    "Percentual de participação de cada sócio, para que a meta não vire fonte de conflito societário.",
  ],
  recomendacao:
    "Trate cada mês como uma missão com três condições: faturar, preservar caixa e construir ativos. A meta de R$ 5 milhões só será realmente valiosa se a Horizon terminar 2027 mais lucrativa, recorrente e menos dependente de Daniel, Thulio, Samuel e Ygor individualmente.",
};
