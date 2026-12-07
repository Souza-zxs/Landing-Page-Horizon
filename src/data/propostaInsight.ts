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
    "A primeira versão do sistema próprio da Insight, para a equipe operar as lojas dos clientes em um lugar só, com custo, margem e preço sob controle.",
  contexto: [
    "A Insight cuida de dezenas de lojas com uma equipe pequena, e boa parte das horas vai em tarefas repetidas: entrar conta por conta, conferir anúncios, calcular preço e acompanhar o que mudou.",
    "O Insight OS centraliza essa operação. Esta proposta cobre a base do sistema: lojas integradas pela autorização oficial, diagnóstico de cada cliente, precificação com margem, gestão dos anúncios e imagens de produto com IA.",
    "Parte da fundação já está construída e no ar, aguardando a Shopee liberar o aplicativo para a validação com lojas reais.",
  ].join("\n"),
  escopo: [
    {
      titulo: "Integração das lojas e painel das contas",
      descricao:
        "Conexão de cada loja pela autorização oficial da Shopee, sem pedir senha de ninguém. Sincronização automática de anúncios e pedidos, com 90 dias de histórico. Painel único com todas as lojas, a situação de cada uma e alerta quando uma parar de atualizar. Cadastro de clientes e acesso individual para a equipe, cada analista vendo só os clientes dele. Saúde da conta, avaliações e valor líquido por pedido.",
    },
    {
      titulo: "Diagnóstico de cada cliente",
      descricao:
        "Importação dos custos por planilha, guardando cada mudança. Nota de qualidade dos anúncios e lista do que falta em cada um. Foto do estado inicial da conta, para comparar o antes e o depois. Relatório de diagnóstico por cliente, com exportação em PDF.",
    },
    {
      titulo: "Precificação e margem (Seller Finance)",
      descricao:
        "Preço de equilíbrio, preço mínimo e preço ideal por produto, considerando taxas, impostos, embalagem e Ads. Taxas da Shopee guardadas com data de vigência. Simulador de preço e de kits. Histórico de preços, alerta de produto vendido abaixo da margem e aplicação do preço na Shopee somente com aprovação.",
    },
    {
      titulo: "Gestão central dos anúncios",
      descricao:
        "Todos os anúncios das lojas em uma tela, com filtros por cliente, situação, nota e margem. Anúncios incompletos em destaque. Edição em massa de preço e estoque, com aprovação e registro de quem mudou.",
    },
    {
      titulo: "Imagens de produto com IA",
      descricao:
        "A partir da foto real do produto, o sistema gera capa em fundo branco, foto ambientada, detalhe e vista de cima, pedindo à IA que preserve cor, estampa, material e formato. Cada imagem só entra no anúncio depois de aprovada por uma pessoa. Funciona com a chave do Gemini (Google) que a Insight coloca no próprio sistema, com limite mensal de gasto.",
    },
  ],
  stack: ["APIs oficiais", "TypeScript", "PostgreSQL com isolamento por cliente", "Filas em segundo plano", "Backup diário"],
  entregaveis: [
    "Sistema web próprio da Insight, no ar e com acesso para a equipe",
    "As lojas dos clientes conectadas e sincronizando sozinhas",
    "Diagnóstico salvo e relatório em PDF de cada cliente",
    "Calculadora e simulador de preço com margem por cliente",
    "Painel de anúncios com edição em massa e aprovação",
    "Geração de imagens de produto com IA, com aprovação antes de publicar",
    "Hospedagem, backup diário, correções e suporte na mensalidade",
  ],
  cronograma: [
    { periodo: "07/12 a 12/12/2026", titulo: "Validação", descricao: "Primeiras chamadas reais à Shopee com uma loja própria e pedido dos aplicativos que dependem de aprovação." },
    { periodo: "14/12 a 16/01/2027", titulo: "Entrega 1: integração e painel", descricao: "Primeira entrega utilizável pela equipe." },
    { periodo: "18/01 a 27/01/2027", titulo: "Entrega 2: diagnóstico", descricao: "Custos importados e diagnóstico salvo de cada cliente." },
    { periodo: "28/01 a 12/02/2027", titulo: "Entrega 3: precificação", descricao: "Preços e margens por produto." },
    { periodo: "15/02 a 27/02/2027", titulo: "Entrega 4: gestão dos anúncios e imagens com IA", descricao: "Conclusão desta proposta." },
  ],
  investimentoValor: 6500,
  investimentoEntrada: 2500,
  investimentoSaldo: 4000,
  investimentoPrazo:
    "Entrada de R$ 2.500 via Pix no início. Saldo de R$ 4.000 em indicação de clientes para os serviços da Horizon, até 30/06/2027. Mensalidade de R$ 500 a partir de março de 2027.",
  investimentoNota:
    "Conta o valor que os clientes indicados efetivamente pagarem à Horizon; se não somar R$ 4.000 até 30/06/2027, a diferença é paga via Pix. A mensalidade cobre hospedagem, backup, correções e suporte. O uso de IA (como as imagens, na chave do Gemini da Insight), mensagens oficiais de WhatsApp e tarifas de pagamento são cobrados pelos próprios fornecedores. O sistema é da Horizon, com direito de uso da Insight enquanto a mensalidade estiver ativa; os dados são da Insight e podem ser exportados quando ela quiser.",
  foraEscopo:
    "Gestão de tarefas da equipe, TikTok Shop, vídeos e demais recursos avançados do Insight Studio, criação de anúncios com IA (título, descrição e SEO), descontos e promoções, Ads, estoque, relatórios automáticos, cobrança automática (Billing) e assistente de IA. Cada um terá valor e prazo próprios quando começar. Os prazos desta proposta dependem de os donos autorizarem as lojas e de a Shopee liberar o aplicativo.",
  contatoNome: null,
  contatoEmail: null,
  contatoTelefone: null,
};
