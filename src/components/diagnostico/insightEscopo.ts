export type Status = "auto" | "aprovacao" | "parcial" | "interno" | "manual";

export const statusInfo: Record<Status, { rotulo: string; texto: string }> = {
  auto: { rotulo: "Automático", texto: "A API oficial permite; automatizável de ponta a ponta." },
  aprovacao: { rotulo: "Aprovação", texto: "Existe API, mas exige outro aplicativo ou permissão aprovada pela plataforma." },
  parcial: { rotulo: "Parcial", texto: "Parte via API, parte semiautomática, ou disponibilidade no Brasil ainda a confirmar." },
  interno: { rotulo: "Interno", texto: "Não depende do marketplace: regra, cadastro, cálculo ou IA dentro do sistema." },
  manual: { rotulo: "Manual", texto: "Sem API oficial; fica como registro manual ou semiautomático." },
};

export type Item = { t: string; s: Status; nota?: string };
export type Modulo = { n: string; nome: string; itens: Item[] };

export const modulos: Modulo[] = [
  {
    n: "01",
    nome: "Cadastro e diagnóstico das contas",
    itens: [
      { t: "Integração das lojas e importação dos anúncios", s: "auto" },
      { t: "Faturamento, pedidos, ticket médio, mais vendidos e sem vendas", s: "auto" },
      { t: "Taxa de conversão", s: "parcial", nota: "TikTok Shop entrega por produto; a Shopee não entrega funil orgânico pela API." },
      { t: "Investimento em Ads", s: "aprovacao", nota: "Aplicativo de Ads separado em cada plataforma." },
      { t: "Qualidade de títulos, descrições e imagens", s: "auto", nota: "As duas APIs têm diagnóstico do anúncio; a IA complementa." },
      { t: "Custos, margem desejada, registro do antes, relatório e comparativo", s: "interno" },
    ],
  },
  {
    n: "02",
    nome: "Gestão centralizada das contas",
    itens: [
      { t: "Painel geral, alternância de contas, responsáveis, filtros e tendência", s: "interno" },
      { t: "Saúde da conta e penalidades", s: "parcial", nota: "Completo na Shopee; no TikTok Shop o indicador de saúde só está documentado para os EUA." },
      { t: "Anúncios bloqueados ou com violação", s: "auto" },
      { t: "Avaliações negativas", s: "auto" },
      { t: "Histórico de alterações e permissões por colaborador", s: "interno", nota: "Já construído na base do Horizon Connect." },
    ],
  },
  {
    n: "03",
    nome: "Criação e otimização de anúncios",
    itens: [
      { t: "Criar e editar anúncios, variações de cor e tamanho, SKUs e imagens", s: "auto" },
      { t: "Sugestão de categoria e atributos", s: "auto" },
      { t: "Cinco títulos SEO, descrições e palavras-chave com os prompts da Insight", s: "interno" },
      { t: "Kits de 2, 3 ou mais produtos e combinações de cores", s: "parcial", nota: "Confirmar o recurso de kit da Shopee para lojas brasileiras; senão o kit vira anúncio próprio." },
      { t: "Publicação e edição em massa", s: "auto", nota: "Em fila, respeitando o limite de requisições de cada plataforma." },
      { t: "Nota de qualidade, incompletos, sugestões e histórico", s: "interno" },
    ],
  },
  {
    n: "04",
    nome: "Insight Studio: imagens e vídeos com IA",
    itens: [
      { t: "Referências, capa, quebra de objeções, secundárias, flat lay, por cor, tabela de medidas", s: "interno", nota: "Modelo de imagem externo, com custo por imagem." },
      { t: "Modelos realistas, troca de cor sem deformar, vídeos 9:16 e UGC", s: "parcial", nota: "Possível, com qualidade variável: o maior risco técnico e de custo do projeto." },
      { t: "Controle de qualidade de cor, estampa, costura e proporção", s: "parcial", nota: "A IA aponta suspeitas; a aprovação humana é obrigatória." },
      { t: "Publicação das imagens aprovadas nos anúncios", s: "auto" },
      { t: "Biblioteca, regenerar uma imagem só e custo por cliente", s: "interno" },
    ],
  },
  {
    n: "05",
    nome: "Seller Finance: precificação",
    itens: [
      { t: "Custos, impostos, margem, preço ideal, mínimo e de equilíbrio, kits e cenários", s: "interno" },
      { t: "Taxas reais do marketplace", s: "parcial", nota: "Tabela editável, conferida com as taxas efetivas de cada pedido." },
      { t: "Aplicar o novo preço no anúncio", s: "auto", nota: "Sempre com aprovação quando mexer na margem." },
      { t: "Histórico, motivo, restauração com aprovação e alerta abaixo da margem", s: "interno" },
    ],
  },
  {
    n: "06",
    nome: "Descontos, promoções e campanhas",
    itens: [
      { t: "Descontos individuais e em massa, com agendamento", s: "auto" },
      { t: "Cupons, leve mais e ofertas relâmpago da loja", s: "parcial", nota: "Completo na Shopee; no TikTok Shop os cupons são só leitura." },
      { t: "Inscrição em campanhas oficiais do marketplace", s: "manual", nota: "Nenhuma das APIs permite." },
      { t: "Trava de margem mínima, desconto máximo e comparativo antes, durante e depois", s: "interno" },
    ],
  },
  {
    n: "07",
    nome: "Gestão de Ads",
    itens: [
      { t: "CTR, CPC, ROAS, gasto e pedidos por campanha", s: "aprovacao" },
      { t: "Sugestões de orçamento, ROI alvo e palavras-chave", s: "aprovacao" },
      { t: "Criar, editar e pausar campanhas, controlar orçamento", s: "aprovacao", nota: "Shopee Ads tem API própria; Ads do TikTok e GMV Max ficam em outra API, a confirmar." },
      { t: "ROAS de equilíbrio por produto, campanhas deficitárias e alertas de consumo", s: "interno" },
    ],
  },
  {
    n: "08",
    nome: "Inteligência de desempenho",
    itens: [
      { t: "Diagnóstico por impressões, cliques, carrinho e vendas", s: "parcial", nota: "No TikTok Shop, via Analytics; na Shopee, só para tráfego pago." },
      { t: "Em alta, em queda, estagnados e comparação em 7, 15 e 30 dias", s: "interno" },
      { t: "Testes de capa, título e oferta", s: "parcial", nota: "Troca agendada com comparação de períodos." },
      { t: "Geração automática de tarefas", s: "interno" },
    ],
  },
  {
    n: "09",
    nome: "Estoque e variações",
    itens: [
      { t: "Estoque por SKU, cor e tamanho, sincronizado entre marketplaces", s: "auto" },
      { t: "Estoque compartilhado entre unitários e kits", s: "interno" },
      { t: "Ruptura, reposição, giro e divergências", s: "interno" },
    ],
  },
  {
    n: "10",
    nome: "TikTok Shop",
    itens: [
      { t: "Afiliados, comissões, amostras, criadores e conteúdos que mais vendem", s: "aprovacao", nota: "API de afiliados do TikTok, liberada no aplicativo de parceiro." },
      { t: "Vendas por vídeo, live, afiliado e vitrine", s: "auto", nota: "Disponibilidade no Brasil a confirmar." },
      { t: "Roteiros, briefings e biblioteca de conteúdos", s: "interno" },
    ],
  },
  {
    n: "11",
    nome: "Shopee",
    itens: [
      { t: "Ofertas, cupons, avaliações, catálogo, qualidade da loja e pedidos válidos", s: "auto" },
      { t: "Afiliados Shopee", s: "auto" },
      { t: "Shopee Ads", s: "aprovacao" },
      { t: "Shopee Vídeo e programas comerciais", s: "manual", nota: "Sem módulo na API." },
    ],
  },
  {
    n: "12",
    nome: "Gestão operacional da equipe",
    itens: [{ t: "Fluxo de implantação, tarefas, prazos, filas, produtividade e aprovação do gestor", s: "interno" }],
  },
  {
    n: "13",
    nome: "Relatórios automáticos para clientes",
    itens: [
      { t: "Indicadores, comparativos, PDF e painel individual", s: "interno" },
      { t: "Envio programado por WhatsApp", s: "parcial", nota: "Pela API oficial do WhatsApp, com custo por mensagem." },
    ],
  },
  {
    n: "14",
    nome: "Central de alertas",
    itens: [{ t: "Painel único por severidade: crítico, atenção, operacional e oportunidade", s: "interno" }],
  },
  {
    n: "15",
    nome: "Financeiro da assessoria",
    itens: [
      { t: "Faturamento e pedidos válidos por cliente e marketplace", s: "auto" },
      { t: "Contratos, faixas, carência, mínimo e consolidado ou por loja", s: "interno" },
      { t: "Pix, boleto, lembretes, baixa e conciliação", s: "auto", nota: "Via gateway de pagamento; a emissão de nota fiscal pode entrar junto." },
      { t: "MRR, ARR, inadimplência e rentabilidade por cliente", s: "interno" },
    ],
  },
  {
    n: "16",
    nome: "Mercado e concorrência",
    itens: [
      { t: "Preços e ofertas de concorrentes", s: "manual", nota: "Sem API oficial, e o próprio escopo pede só meios autorizados." },
      { t: "Palavras-chave sugeridas pelas plataformas", s: "parcial" },
    ],
  },
  {
    n: "17",
    nome: "Deep Insight: IA estratégica",
    itens: [{ t: "Perguntas em linguagem natural, recomendações explicadas e conversão em tarefas", s: "interno" }],
  },
];

export type Entrega = { nome: string; periodo: string };
export type Fase = { n: string; nome: string; periodo: string; resumo: string; entregas?: Entrega[] };

export const fases: Fase[] = [
  {
    n: "0",
    nome: "Validação",
    periodo: "07/12 a 12/12/2026",
    resumo:
      "Primeiras chamadas reais às APIs, confirmação de cada item marcado como parcial e pedido dos aplicativos de TikTok Shop e Shopee Ads, cuja aprovação depende das plataformas.",
  },
  {
    n: "1",
    nome: "Base e Shopee essencial",
    periodo: "14/12/2026 a 13/03/2027",
    resumo: "A fundação: dados das lojas, diagnóstico, preço, anúncios e rotina da equipe.",
    entregas: [
      { nome: "Integração das lojas Shopee e painel das contas", periodo: "14/12 a 16/01" },
      { nome: "Cadastro e diagnóstico salvo de cada cliente", periodo: "18/01 a 27/01" },
      { nome: "Seller Finance: precificação e margem", periodo: "28/01 a 12/02" },
      { nome: "Gestão centralizada dos anúncios", periodo: "15/02 a 27/02" },
      { nome: "Gestão de tarefas da equipe", periodo: "01/03 a 13/03" },
    ],
  },
  {
    n: "2",
    nome: "Produção",
    periodo: "15/03 a 01/06/2027",
    resumo: "O que mais consome horas da equipe passa a ser produzido pelo sistema.",
    entregas: [
      { nome: "Integração TikTok Shop (com o aplicativo aprovado)", periodo: "15/03 a 26/03" },
      { nome: "Insight Studio: imagens com IA", periodo: "29/03 a 07/05" },
      { nome: "Criação de anúncios com IA: SEO, kits e variações", periodo: "10/05 a 21/05" },
      { nome: "Descontos e promoções com trava de margem", periodo: "24/05 a 01/06" },
    ],
  },
  {
    n: "3",
    nome: "Gestão e inteligência",
    periodo: "02/06 a 13/08/2027",
    resumo: "Ads, estoque, indicadores, relatórios e a cobrança automática da assessoria.",
    entregas: [
      { nome: "Insight Ads: métricas, campanhas deficitárias e escala", periodo: "02/06 a 25/06" },
      { nome: "Estoque por SKU, ruptura e reposição", periodo: "28/06 a 09/07" },
      { nome: "Indicadores e inteligência de desempenho", periodo: "12/07 a 23/07" },
      { nome: "Relatórios automáticos", periodo: "26/07 a 30/07" },
      { nome: "TikTok Shop e Shopee avançados", periodo: "02/08 a 06/08" },
      { nome: "Insight Billing", periodo: "09/08 a 13/08" },
    ],
  },
  {
    n: "4",
    nome: "Escala",
    periodo: "16/08 a 17/09/2027",
    resumo: "Deep Insight, automações avançadas, concorrência no que for permitido, recomendações automáticas e otimização contínua.",
  },
];

export const riscos: string[] = [
  "Aprovação dos aplicativos de TikTok Shop e Ads: o prazo depende das plataformas, por isso o pedido sai na primeira semana.",
  "A Shopee não entrega pela API o funil orgânico (impressões, cliques, carrinho); essa análise fica limitada ao tráfego pago e aos pedidos.",
  "Imagens com IA têm custo por geração e exigem aprovação humana para garantir fidelidade ao produto.",
  "Campanhas oficiais dos marketplaces, Shopee Vídeo e dados de concorrentes não têm API oficial.",
  "Envio pelo WhatsApp somente pela API oficial, com custo por mensagem.",
];

export const prontos: string[] = [
  "Isolamento dos dados de cada cliente, testado",
  "Proteção das credenciais de acesso",
  "Registro de todas as ações executadas",
  "Arquitetura modular para novos marketplaces",
  "Conexão das lojas Shopee por autorização oficial",
  "Filas e sincronização automática de produtos e pedidos",
  "Backup automático diário",
];
