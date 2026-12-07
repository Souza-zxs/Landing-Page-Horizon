import type { Proposta } from "../types/proposta";

// Proposta da Insight no mesmo modelo das demais (/proposta/<slug>), com o conteúdo versionado no código.
export const propostaInsight: Proposta = {
  id: "insight-os",
  createdAt: "2026-12-06T12:00:00-03:00",
  updatedAt: "2026-12-06T12:00:00-03:00",
  slug: "insight-os",
  numero: "HZ-2026-INSIGHT",
  status: "enviada",
  clienteNome: "Insight Assessoria",
  clienteEmpresa: null,
  tituloProjeto: "Insight OS",
  validadeDias: 15,
  resumo:
    "O Insight OS é o sistema próprio que automatiza a operação inteira da Insight, do cadastro do cliente à cobrança da mensalidade. Ele é entregue em fases, e cada uma já entra em uso quando fica pronta.",
  contexto: [
    "A Insight cuida de dezenas de lojas com uma equipe pequena, e boa parte das horas vai em tarefas repetidas: entrar conta por conta, conferir anúncios, calcular preço, produzir imagens, ajustar promoções, montar relatórios e cobrar clientes.",
    "O objetivo é que a assessoria cresça sem aumentar a equipe na mesma proporção. Para isso o sistema centraliza as lojas, automatiza o que as plataformas permitem e deixa para as pessoas só as decisões, sempre com aprovação no que mexe em preço, desconto e orçamento.",
    "A Fase 1, com o valor fechado nesta proposta, é a base sobre a qual todo o resto roda. Parte dela já está construída e no ar, aguardando a Shopee liberar o aplicativo para a validação com lojas reais.",
  ].join("\n"),
  escopo: [
    {
      titulo: "Fase 1 · Integração das lojas e painel das contas",
      descricao:
        "Conexão de cada loja pela autorização oficial da Shopee, sem pedir senha de ninguém. Sincronização automática de anúncios e pedidos, com 90 dias de histórico. Painel único com todas as lojas, a situação de cada uma e alerta quando uma parar de atualizar. Cadastro de clientes e acesso individual para a equipe, cada analista vendo só os clientes dele. Saúde da conta, avaliações e valor líquido por pedido.",
    },
    {
      titulo: "Fase 1 · Diagnóstico de cada cliente",
      descricao:
        "Importação dos custos por planilha, guardando cada mudança. Nota de qualidade dos anúncios e lista do que falta em cada um. Foto do estado inicial da conta, para comparar o antes e o depois. Relatório de diagnóstico por cliente, com exportação em PDF.",
    },
    {
      titulo: "Fase 1 · Precificação e margem (Seller Finance)",
      descricao:
        "Preço de equilíbrio, preço mínimo e preço ideal por produto, considerando taxas, impostos, embalagem e Ads. Taxas da Shopee guardadas com data de vigência. Simulador de preço e de kits. Histórico de preços, alerta de produto vendido abaixo da margem e aplicação do preço na Shopee somente com aprovação.",
    },
    {
      titulo: "Fase 1 · Gestão dos anúncios e imagens com IA",
      descricao:
        "Todos os anúncios das lojas em uma tela, com filtros por cliente, situação, nota e margem, e edição em massa com aprovação. A partir da foto real do produto, a IA gera capa em fundo branco, foto ambientada, detalhe e vista de cima, e cada imagem só entra no anúncio depois de aprovada. Usa a chave do Gemini (Google) que a Insight coloca no sistema, com limite mensal de gasto. Todo anúncio criado passa por análise e ajuste da equipe, e essas correções ficam registradas.",
    },
    {
      titulo: "Fase 1 · Shopee Ads no painel",
      descricao:
        "Investimento, impressões, cliques, vendas e retorno das campanhas de cada loja dentro do sistema, com destaque para o que está dando prejuízo. Depende de a Shopee aprovar o aplicativo de Ads e de cada loja autorizar.",
    },
    {
      titulo: "Fase 1 · Relatórios semanais automáticos",
      descricao:
        "Todo domingo o sistema gera sozinho o relatório da semana de todas as contas: faturamento, pedidos, ticket médio, comparação com a semana anterior, mais vendidos, quedas, produtos abaixo da margem e estoque acabando. Fica no sistema, pronto para salvar em PDF, com o resumo de cada conta pronto para enviar no WhatsApp do cliente com um toque. O envio automático é um opcional.",
    },
    {
      titulo: "Opcional · WhatsApp automático (+ R$ 100 por mês)",
      descricao:
        "O resumo da semana sai sozinho no domingo, sem ninguém apertar enviar. Usa uma conexão não oficial do WhatsApp, que contraria os termos de uso do aplicativo: o número pode ser bloqueado e perdido, sem aviso e sem recuperação garantida. Recomendamos um chip só para isso e envio apenas a clientes que concordaram em receber. Ao contratar o opcional, a Insight declara conhecer e aceitar esse risco, e a Horizon não responde por bloqueio do número.",
    },
    {
      titulo: "Fase 1 · Operação da equipe automatizada",
      descricao:
        "Quadro de tarefas com responsável, prazo, prioridade e checklist, que já está pronto. Mapeamos com a Insight como o processo acontece hoje e automatizamos a abertura e o acompanhamento das tarefas a partir dele.",
    },
    {
      titulo: "Fase 2 · Produção",
      descricao:
        "TikTok Shop no mesmo painel. Insight Studio completo, com vídeos e conteúdos para criadores. Variações e kits publicados em várias lojas. Descontos, cupons e promoções com trava de margem mínima.",
    },
    {
      titulo: "Fase 3 · Gestão e inteligência",
      descricao:
        "Ações sobre as campanhas de Ads com aprovação. Estoque por SKU e previsão de ruptura. Envio dos relatórios completos por e-mail, afiliados e criadores. Insight Billing: cobrança automática por faixa de faturamento, Pix, boleto e inadimplência.",
    },
    {
      titulo: "Fase 4 · Escala",
      descricao:
        "Criação de anúncios com IA (título, descrição e SEO), quando as correções acumuladas pela equipe derem base para ela aprender o padrão da Insight. Automações avançadas, recomendações automáticas e acompanhamento de concorrência no que for permitido.",
    },
  ],
  stack: ["APIs oficiais", "TypeScript", "PostgreSQL com isolamento por cliente", "Filas em segundo plano", "Backup diário", "API e MCP para integrar outros sistemas"],
  entregaveis: [
    "Sistema web próprio da Insight, no ar e com acesso para a equipe",
    "As lojas dos clientes conectadas e sincronizando sozinhas",
    "Diagnóstico salvo e relatório em PDF de cada cliente",
    "Calculadora e simulador de preço com margem por cliente",
    "Painel de anúncios com edição em massa, aprovação e imagens com IA",
    "Quadro de tarefas e roteiro de implantação, com o processo da equipe automatizado",
    "Shopee Ads dentro do painel, depois da aprovação do aplicativo",
    "Relatório de todas as contas gerado todo domingo",
    "Hospedagem, backup diário, correções e suporte na mensalidade",
  ],
  cronograma: [
    { periodo: "07/12 a 12/12/2026", titulo: "Validação", descricao: "Primeiras chamadas reais à Shopee com uma loja própria e pedido dos aplicativos que dependem de aprovação." },
    { periodo: "14/12 a 16/01/2027", titulo: "Fase 1 · Integração e painel", descricao: "Primeira entrega utilizável pela equipe." },
    { periodo: "18/01 a 12/02/2027", titulo: "Fase 1 · Diagnóstico e precificação", descricao: "Custos importados, diagnóstico salvo, preços e margens por produto." },
    { periodo: "15/02 a 27/02/2027", titulo: "Fase 1 · Anúncios, imagens, Ads, relatórios e equipe", descricao: "Conclusão da Fase 1." },
    { periodo: "15/03 a 01/06/2027", titulo: "Fase 2 · Produção", descricao: "TikTok Shop, Studio completo, variações, kits e promoções." },
    { periodo: "02/06 a 13/08/2027", titulo: "Fase 3 · Gestão e inteligência", descricao: "Ações em Ads, estoque e Insight Billing." },
    { periodo: "16/08 a 17/09/2027", titulo: "Fase 4 · Escala", descricao: "Criação de anúncios com IA e automações avançadas." },
  ],
  investimentoValor: 6500,
  investimentoEntrada: 2500,
  investimentoSaldo: 4000,
  investimentoPrazo:
    "Valor da Fase 1. Entrada de R$ 2.500 via Pix no início. Saldo de R$ 4.000 em indicação de clientes para os serviços da Horizon, até 30/06/2027. Mensalidade de R$ 500 a partir de março de 2027, ou R$ 600 com o WhatsApp automático.",
  investimentoNota:
    "Conta o valor que os clientes indicados efetivamente pagarem à Horizon; se não somar R$ 4.000 até 30/06/2027, a diferença é paga via Pix. A mensalidade cobre hospedagem, backup, correções e suporte. O WhatsApp automático (+ R$ 100) é opcional, só é ligado com o aceite por escrito do risco de perda do número e pode ser cancelado quando a Insight quiser. O uso de IA (como as imagens, na chave do Gemini da Insight), mensagens oficiais de WhatsApp e tarifas de pagamento são cobrados pelos próprios fornecedores. O sistema é da Horizon, com direito de uso da Insight enquanto a mensalidade estiver ativa; os dados são da Insight e podem ser exportados quando ela quiser.",
  foraEscopo:
    "As Fases 2, 3 e 4 fazem parte do plano e não estão neste valor: cada uma é orçada antes de começar, com o que a fase anterior mostrar na prática. Um assistente de IA próprio não faz parte do plano: a Insight pode ligar ao sistema, pelo MCP, o assistente que já contratar. TikTok Shop e Ads dependem de aprovação das plataformas. Os prazos dependem de os donos autorizarem as lojas e de a Shopee liberar o aplicativo.",
  contatoNome: null,
  contatoEmail: null,
  contatoTelefone: null,
};
