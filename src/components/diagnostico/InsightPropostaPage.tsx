import { useEffect } from "react";
import horizonIcon from "../../assets/horizon-icon.png";
import { Reveal, Arc } from "./DiagnosticoPage";
import "./diagnostico.css";

type Entrega = { n: string; nome: string; periodo: string; itens: string[]; pronto?: string };

const entregas: Entrega[] = [
  {
    n: "1",
    nome: "Integração das lojas Shopee e painel das contas",
    periodo: "14/12/2026 a 16/01/2027",
    itens: [
      "Conexão de cada loja pela autorização oficial da Shopee, sem pedir senha de ninguém",
      "Sincronização automática de anúncios e pedidos, com histórico inicial de 90 dias",
      "Painel único com todas as lojas, situação de cada uma e alerta quando uma parar de atualizar",
      "Cadastro de clientes, com as lojas de cada um e o responsável",
      "Acesso individual para a equipe, com papéis (cada analista vê só os clientes dele)",
      "Saúde da conta, avaliações e valores líquidos por pedido",
    ],
    pronto: "Boa parte já está no ar, aguardando a Shopee liberar o aplicativo para validar com lojas reais.",
  },
  {
    n: "2",
    nome: "Diagnóstico de cada cliente",
    periodo: "18/01 a 27/01/2027",
    itens: [
      "Importação de custos por planilha, com histórico de cada mudança",
      "Nota de qualidade dos anúncios e lista do que falta em cada um",
      "Foto do estado inicial da conta, para comparar o antes e o depois",
      "Relatório de diagnóstico por cliente, com exportação em PDF",
    ],
  },
  {
    n: "3",
    nome: "Precificação e margem (Seller Finance)",
    periodo: "28/01 a 12/02/2027",
    itens: [
      "Preço de equilíbrio, preço mínimo e preço ideal por produto, com taxas, impostos, embalagem e Ads",
      "Taxas da Shopee guardadas com data de vigência",
      "Simulador de preço e de kits",
      "Histórico de preços e alerta de produto vendido abaixo da margem",
      "Aplicação do preço na Shopee somente com aprovação",
    ],
    pronto: "Cálculo, taxas e simulador já estão no ar.",
  },
  {
    n: "4",
    nome: "Gestão central dos anúncios",
    periodo: "15/02 a 27/02/2027",
    itens: [
      "Todos os anúncios das lojas em uma tela, com filtros por cliente, situação, nota e margem",
      "Anúncios incompletos em destaque",
      "Edição em massa de preço e estoque, com aprovação e registro de quem mudou",
    ],
  },
];

type Modulo = { nome: string; resumo: string; quando: string; dentro?: boolean };

const modulos: Modulo[] = [
  { nome: "Clientes e marketplaces (Shopee)", resumo: "Cadastro, várias lojas, importação de anúncios, pedidos e saúde da conta, permissões e histórico.", quando: "Nesta proposta", dentro: true },
  { nome: "Diagnóstico e evolução", resumo: "Estado inicial salvo e comparação com os meses seguintes.", quando: "Nesta proposta", dentro: true },
  { nome: "Seller Finance", resumo: "Custos, taxas, margem, preço ideal e mínimo, kits e simulação.", quando: "Nesta proposta", dentro: true },
  { nome: "Gestão central de anúncios", resumo: "Filtros, incompletos e edição em massa de preço e estoque.", quando: "Nesta proposta", dentro: true },
  { nome: "Operação da equipe", resumo: "Tarefas, responsáveis, prazos, checklist de implantação e filas.", quando: "Fase 1 · março/2027" },
  { nome: "Integração TikTok Shop", resumo: "Lojas TikTok no mesmo painel, depois que o TikTok aprovar o aplicativo.", quando: "Fase 2" },
  { nome: "Insight Studio", resumo: "Imagens e vídeos de produto com IA, com revisão humana e biblioteca.", quando: "Fase 2" },
  { nome: "Criação de anúncios", resumo: "Título, descrição e SEO com IA, variações, kits e publicação em várias lojas.", quando: "Fase 2" },
  { nome: "Descontos e promoções", resumo: "Cupons, descontos em massa e agendamento, travados pela margem mínima.", quando: "Fase 2" },
  { nome: "Insight Ads", resumo: "CTR, CPC, ROAS e campanhas deficitárias, com o aplicativo de Ads aprovado.", quando: "Fase 3" },
  { nome: "Estoque", resumo: "Controle por SKU, previsão de ruptura e estoque compartilhado entre kits.", quando: "Fase 3" },
  { nome: "Inteligência de desempenho e relatórios", resumo: "Indicadores, produtos em alta e em queda, relatórios automáticos por e-mail e WhatsApp.", quando: "Fase 3" },
  { nome: "TikTok Shop e Shopee avançados", resumo: "Afiliados, criadores, amostras, lives e AMS.", quando: "Fase 3" },
  { nome: "Insight Billing", resumo: "Cobrança automática por faixa de faturamento, Pix, boleto, inadimplência e MRR.", quando: "Fase 3" },
  { nome: "Deep Insight e escala", resumo: "Assistente de IA, automações avançadas e monitoramento de concorrência permitido.", quando: "Fase 4" },
];

const mensalidade = [
  "Hospedagem do sistema e do banco de dados",
  "Backup automático diário",
  "Correções e ajustes quando a Shopee mudar a API",
  "Suporte à equipe pelo WhatsApp",
];

const foraDaMensalidade = [
  "Uso de inteligência artificial, cobrado pela própria Anthropic na conta da Insight",
  "Mensagens da API oficial do WhatsApp, cobradas pela Meta",
  "Tarifas de gateway de pagamento (Pix e boleto)",
  "Novos módulos, que têm proposta própria",
];

const insightFaz = [
  "Responder “de acordo” a esta proposta",
  "Pedir a cada dono de loja que autorize o aplicativo",
  "Enviar a planilha de custos dos produtos",
  "Definir a margem mínima e a desejada de cada cliente",
  "Indicar uma pessoa para tirar dúvidas e testar cada entrega",
];

const condicoes = [
  { t: "Prazo", d: "Entregas parciais a partir de 16/01/2027 e conclusão até 27/02/2027. O prazo depende de os donos autorizarem as lojas e de a Shopee liberar o acesso do aplicativo." },
  { t: "Propriedade", d: "O sistema (código e plataforma) é da Horizon. A Insight tem direito de uso enquanto a mensalidade estiver ativa." },
  { t: "Dados", d: "Os dados das lojas e dos clientes continuam sendo da Insight e podem ser exportados quando ela quiser." },
  { t: "LGPD", d: "O acesso às lojas acontece só com a autorização de cada dono. Os termos de proteção de dados são assinados antes da conexão das primeiras contas." },
  { t: "Indicações", d: "Conta o valor que os clientes indicados efetivamente pagarem à Horizon, em qualquer serviço, até 30/06/2027. Se não somarem R$ 4.000 nesse prazo, a diferença é paga via Pix." },
  { t: "Fora do acordo", d: "Os módulos marcados com fase futura não estão incluídos neste valor. Cada um terá valor e prazo próprios quando começar." },
];

const whats =
  "https://wa.me/5583987999393?text=Ol%C3%A1%2C%20li%20a%20proposta%20do%20Insight%20OS%20e%20estou%20de%20acordo.";

export default function InsightPropostaPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Proposta | Insight Assessoria | Horizon";
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  return (
    <main className="dg">
      <header className="dg-cover">
        <div className="dg-wrap">
          <div className="dg-cover-top">
            <span className="dg-brand">
              <img src={horizonIcon} alt="" width={40} height={30} />
              <span>HORIZON</span>
            </span>
            <span className="dg-tag">Proposta comercial | 06/12/2026</span>
          </div>
          <div className="dg-cover-body">
            <p className="dg-eyebrow">Documento confidencial</p>
            <h1 className="dg-title">
              Insight
              <br />
              OS
            </h1>
            <p className="dg-company">Insight Assessoria</p>
            <p className="dg-sub">
              A primeira versão do sistema próprio da Insight: lojas
              integradas, diagnóstico, precificação com margem e gestão dos
              anúncios, entregue até 27 de fevereiro de 2027.
            </p>
          </div>
          <div className="dg-cover-foot">
            <span>
              <strong>HORIZON</strong> — Estratégia, tecnologia e crescimento
              empresarial.
            </span>
            <button type="button" className="dg-print" onClick={() => window.print()}>
              Imprimir / salvar PDF
            </button>
          </div>
        </div>
        <Arc className="dg-cover-arc" />
      </header>

      <section className="dg-section" aria-labelledby="pr-valor">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Investimento</p>
            <h2 id="pr-valor" className="dg-h2">R$ 6.500 de implantação e R$ 500 por mês</h2>
          </Reveal>
          <div className="dg-price">
            <Reveal className="dg-price-a">
              <span>Via Pix</span>
              <strong>R$ 2.500</strong>
              <p>À vista, no início do projeto.</p>
            </Reveal>
            <Reveal className="dg-price-b">
              <span>Em clientes indicados</span>
              <strong>R$ 4.000</strong>
              <p>
                A Insight indica clientes para os serviços da Horizon. O que
                eles pagarem abate este valor, até 30/06/2027.
              </p>
            </Reveal>
            <Reveal className="dg-price-c">
              <span>Mensalidade</span>
              <strong>R$ 500</strong>
              <p>A partir de março de 2027, depois da entrega.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="dg-section dg-tint" aria-labelledby="pr-entregas">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">O que está incluído</p>
            <h2 id="pr-entregas" className="dg-h2">Quatro entregas, cada uma já utilizável</h2>
          </Reveal>
          <ol className="dg-problems">
            {entregas.map((e) => (
              <li key={e.n} className="dg-problem">
                <Reveal className="dg-num"><span aria-hidden="true">{e.n}</span></Reveal>
                <Reveal className="dg-pbody">
                  <h3>
                    <span className="dg-sr">Entrega {e.n}: </span>
                    {e.nome}
                  </h3>
                  <p><strong>{e.periodo}</strong></p>
                  <ul className="dg-checks">
                    {e.itens.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                  {e.pronto && <p className="dg-pnote">{e.pronto}</p>}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dg-section" aria-labelledby="pr-escopo">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">O escopo inteiro</p>
            <h2 id="pr-escopo" className="dg-h2">Onde cada módulo entra</h2>
          </Reveal>
          <ul className="dg-modulos">
            {modulos.map((m) => (
              <Reveal as="li" key={m.nome}>
                <div>
                  <h3>{m.nome}</h3>
                  <p>{m.resumo}</p>
                </div>
                <span className={m.dentro ? "dg-quando is-in-price" : "dg-quando"}>{m.quando}</span>
              </Reveal>
            ))}
          </ul>
          <p className="dg-note">
            Os módulos com fase futura não fazem parte deste valor e serão
            orçados quando começarem. O detalhamento técnico e o cronograma
            completo estão em{" "}
            <a href="/diagnostico/insight/escopo">horizonlabs.com.br/diagnostico/insight/escopo</a>.
          </p>
        </div>
      </section>

      <section className="dg-section dg-tint" aria-labelledby="pr-mensal">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Mensalidade</p>
            <h2 id="pr-mensal" className="dg-h2">O que os R$ 500 cobrem</h2>
          </Reveal>
          <div className="dg-compare">
            <Reveal className="dg-col dg-col-a">
              <h3>Cobrado à parte</h3>
              <ul>{foraDaMensalidade.map((i) => <li key={i}>{i}</li>)}</ul>
            </Reveal>
            <Reveal className="dg-col dg-col-b">
              <h3>Incluído na mensalidade</h3>
              <ul>{mensalidade.map((i) => <li key={i}>{i}</li>)}</ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="dg-section" aria-labelledby="pr-cond">
        <div className="dg-wrap dg-split">
          <Reveal className="dg-side">
            <p className="dg-eyebrow">Condições</p>
            <h2 id="pr-cond" className="dg-h2">O combinado, sem letra miúda</h2>
          </Reveal>
          <ul className="dg-facts">
            {condicoes.map((c) => (
              <Reveal as="li" key={c.t}><strong>{c.t}.</strong> {c.d}</Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="dg-risk" aria-labelledby="pr-prox">
        <div className="dg-wrap">
          <Reveal>
            <p className="dg-eyebrow dg-eyebrow-light">Para começar</p>
            <h2 id="pr-prox" className="dg-risk-title">O que precisamos da Insight</h2>
          </Reveal>
          <ul className="dg-ready">
            {insightFaz.map((i) => <Reveal as="li" key={i}>{i}</Reveal>)}
          </ul>
          <Reveal>
            <a className="dg-cta" href={whats} target="_blank" rel="noopener noreferrer">
              Responder “de acordo” no WhatsApp
            </a>
          </Reveal>
          <p className="dg-risk-note">(83) 98799-9393</p>
        </div>
      </section>

      <footer className="dg-foot">
        <div className="dg-wrap">
          <img src={horizonIcon} alt="" width={48} height={36} />
          <div>
            <strong>HORIZON</strong>
            <span>Estratégia, tecnologia e crescimento empresarial.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
