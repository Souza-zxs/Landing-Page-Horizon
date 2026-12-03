export interface Dor {
  n: string;
  titulo: string;
  texto: string;
  consequencia: string;
  resolve: string;
  validar?: boolean;
  escopo: "incluida" | "parcial" | "evolucao";
}

export const insight = {
  slug: "insight",
  empresa: "Insight Assessoria",
  data: "Dezembro 2026",
  contas: 40,
  pessoas: 3,
  horasPorPessoaSemana: 20,
  contexto: [
    "Assessoria de marketplaces com cerca de 40 contas Shopee sob gestão",
    "Todas as contas pertencem a clientes finais",
    "Três pessoas dedicam em torno de 20 horas por semana cada uma à operação das contas",
    "Alterações e consultas feitas conta por conta, nos painéis da própria Shopee",
    "Ambição de crescer a carteira sem crescer a equipe na mesma proporção",
  ],
  dores: [
    {
      n: "01",
      escopo: "parcial",
      titulo: "Visão fragmentada da operação",
      texto:
        "Para saber como vão vendas, estoque e pedidos, é preciso abrir as contas uma a uma. Não existe uma tela única com o retrato de todas as lojas.",
      consequencia:
        "Problemas só aparecem quando alguém passa por aquela conta. A gestão depende da memória de quem opera.",
      resolve:
        "Painel consolidado por cliente, com vendas, estoque baixo e pedidos atrasados em uma só tela.",
    },
    {
      n: "02",
      escopo: "parcial",
      titulo: "Alteração manual, loja por loja",
      texto:
        "Preço, estoque e anúncio são alterados individualmente em cada conta, mesmo quando a mudança é parecida entre várias lojas.",
      consequencia:
        "Horas de trabalho repetitivo que não geram resultado novo para o cliente final.",
      resolve:
        "Operações em lote por API e por ferramentas conectadas à IA, sempre registradas e com limites de segurança.",
    },
    {
      n: "03",
      escopo: "parcial",
      titulo: "Estoque baixo ou zerado descoberto tarde",
      texto:
        "Sem alerta, o estoque que acabou é percebido depois da venda, do cancelamento ou da queda de posição do anúncio.",
      consequencia:
        "Venda perdida, cancelamento e prejuízo à reputação da loja do cliente.",
      resolve:
        "Filtro de estoque baixo por loja nas telas de produtos (Marco 1). O alerta automático por e-mail e no painel é evolução do produto.",
      validar: true,
    },
    {
      n: "04",
      escopo: "parcial",
      titulo: "Pedidos atrasados sem acompanhamento central",
      texto:
        "Acompanhar prazos de envio de 40 contas depende de alguém conferir cada uma no momento certo.",
      consequencia:
        "Atrasos que afetam a avaliação da loja e a confiança do cliente na assessoria.",
      resolve:
        "Lista de pedidos e status de envio por loja (Marco 1). A lista consolidada de atrasados entre todas as lojas é evolução do produto.",
      validar: true,
    },
    {
      n: "05",
      escopo: "evolucao",
      titulo: "Erro de preço ou estoque sem barreira de proteção",
      texto:
        "Em operação manual e em escala, um preço digitado errado ou um estoque alterado por engano pode passar despercebido.",
      consequencia:
        "Prejuízo direto na venda e desgaste com o cliente final.",
      resolve:
        "Política por loja e por ferramenta: limites de variação de preço, preço mínimo e confirmação humana para ações sensíveis.",
    },
    {
      n: "06",
      escopo: "incluida",
      titulo: "Falta de rastreabilidade das alterações",
      texto:
        "Quando algo muda numa loja, nem sempre há registro de quem mudou, quando e por qual motivo.",
      consequencia:
        "Dificuldade de explicar um resultado ao cliente e de corrigir a causa.",
      resolve:
        "Registro de auditoria que não pode ser alterado, com autor, data, valor anterior e valor novo.",
    },
    {
      n: "07",
      escopo: "evolucao",
      titulo: "Relatórios montados à mão",
      texto:
        "A prestação de contas a cada cliente exige juntar dados de relatórios separados.",
      consequencia:
        "Tempo gasto em planilha em vez de em melhoria da loja. Relatório que varia de um cliente para outro.",
      resolve:
        "Relatórios por cliente, exportáveis e compartilháveis, e portal de leitura em que o cliente vê apenas a própria loja.",
      validar: true,
    },
    {
      n: "08",
      escopo: "evolucao",
      titulo: "Perguntas de compradores sem resposta no prazo",
      texto:
        "Perguntas espalhadas em 40 contas competem com o resto da rotina.",
      consequencia:
        "Conversão perdida e pior desempenho do anúncio.",
      resolve:
        "Fila única de perguntas sem resposta, com resposta sujeita à confirmação de um responsável.",
      validar: true,
    },
    {
      n: "09",
      escopo: "parcial",
      titulo: "Conhecimento concentrado nas pessoas",
      texto:
        "O jeito de operar cada loja vive na cabeça de quem cuida dela.",
      consequencia:
        "Troca de pessoa, férias ou desligamento viram risco operacional.",
      resolve:
        "Operações e regras registradas na plataforma, com papéis de acesso por função.",
      validar: true,
    },
    {
      n: "10",
      escopo: "incluida",
      titulo: "Acesso às lojas dos clientes sem controle fino",
      texto:
        "As contas são de clientes finais. O acesso da assessoria precisa ser autorizado, limitado e revogável.",
      consequencia:
        "Risco de exposição de dados e de conflito com o cliente se algo sair do controle.",
      resolve:
        "Autorização por link, uma loja por vez, com registro do consentimento, credenciais criptografadas e revogação imediata.",
    },
    {
      n: "11",
      escopo: "incluida",
      titulo: "Lojas desconectadas sem aviso",
      texto:
        "A autorização de uma loja na Shopee expira ou é revogada. Sem monitoramento, a falha é percebida quando um dado já está desatualizado.",
      consequencia:
        "Decisões tomadas sobre informação antiga.",
      resolve:
        "Renovação automática da autorização e alerta à equipe quando uma loja precisa ser reconectada.",
    },
    {
      n: "12",
      escopo: "incluida",
      titulo: "Entrada de cliente novo lenta",
      texto:
        "Cada cliente novo exige configurações e acessos feitos à mão.",
      consequencia:
        "Atraso entre a assinatura do contrato e o início do trabalho.",
      resolve:
        "Onboarding por link de autorização, com meta de conectar um cliente novo em menos de 10 minutos.",
    },
    {
      n: "13",
      escopo: "parcial",
      titulo: "Teto de crescimento imposto pelas horas disponíveis",
      texto:
        "Com cerca de 60 horas semanais da equipe consumidas em operação, cada conta nova pressiona a capacidade.",
      consequencia:
        "Crescer a carteira significa contratar na mesma proporção, ou perder qualidade.",
      resolve:
        "Horas liberadas da consulta e da alteração manual passam a servir à estratégia de cada loja e a novos clientes.",
    },
  ] as Dor[],
  eixos: [
    { nome: "Visibilidade", dores: ["01", "03", "04"] },
    { nome: "Eficiência operacional", dores: ["02", "07", "12"] },
    { nome: "Controle e segurança", dores: ["05", "06", "10"] },
    { nome: "Atendimento ao comprador", dores: ["08"] },
    { nome: "Continuidade", dores: ["09", "11"] },
    { nome: "Crescimento", dores: ["13"] },
  ],
  marcos: [
    { n: 1, nome: "Lojas conectadas, produtos, pedidos e estoque baixo", data: "20 a 27/01/2027", incluso: true },
    { n: 2, nome: "Dados atualizando sozinhos e alteração de preço e estoque sem duplicidade", data: "17/02/2027", incluso: true },
    { n: 3, nome: "API e ferramentas de IA com aprovação para ações sensíveis", data: "", incluso: false },
    { n: 4, nome: "Painel consolidado, relatórios e alertas", data: "", incluso: false },
    { n: 5, nome: "Testes de segurança e de carga, piloto e ajustes", data: "", incluso: false },
  ],
};
