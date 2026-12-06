import { useEffect, useState } from "react";
import horizonIcon from "../assets/horizon-icon.png";
import AmbientBackground from "./AmbientBackground";
import { Arc, Reveal } from "./diagnostico/DiagnosticoPage";
import type { Proposta } from "../types/proposta";
import { propostaInsight } from "../data/propostaInsight";
import "./diagnostico/diagnostico.css";
import "./diagnostico/proposta.css";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

// Propostas cujo conteúdo está no código; as demais vêm do painel (/dashboard/propostas).
const FIXAS: Record<string, Proposta> = { [propostaInsight.slug]: propostaInsight };

type PropostaPublicaProps = {
  slug: string;
};

function Estado({ titulo, texto }: { titulo: string; texto?: string }) {
  return (
    <main className="dg dg-ambient">
      <AmbientBackground />
      <div className="dg-state">
        <img src={horizonIcon} alt="Horizon" width={56} height={42} />
        <h1>{titulo}</h1>
        {texto && <p>{texto}</p>}
      </div>
    </main>
  );
}

export default function PropostaPublica({ slug }: PropostaPublicaProps) {
  const [proposta, setProposta] = useState<Proposta | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);

    if (FIXAS[slug]) {
      setProposta(FIXAS[slug]);
      setLoading(false);
      return;
    }

    fetch(`/api/proposta?slug=${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (res.status === 404) {
          setNotFound(true);
          return null;
        }
        if (!res.ok) throw new Error("Falha ao carregar proposta.");
        return res.json();
      })
      .then((data) => {
        if (data) setProposta(data.proposta);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (!proposta) return;
    const prevTitle = document.title;
    document.title = `Proposta ${proposta.numero} — ${proposta.clienteNome} | Horizon`;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, [proposta]);

  if (loading) return <Estado titulo="Carregando proposta..." />;

  if (notFound || !proposta) {
    return (
      <Estado
        titulo="Proposta não encontrada"
        texto="O link pode ter expirado ou estar incorreto. Fale com a Horizon pra receber um novo."
      />
    );
  }

  const validadeData = new Date(proposta.createdAt);
  validadeData.setDate(validadeData.getDate() + proposta.validadeDias);
  const validade = validadeData.toLocaleDateString("pt-BR");
  const emitida = new Date(proposta.createdAt).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  const whatsappUrl = `https://wa.me/5583987999393?text=${encodeURIComponent(
    `Olá! Vim pela proposta ${proposta.numero} (${proposta.tituloProjeto}).`,
  )}`;

  const paragrafos = proposta.contexto
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <main className="dg dg-ambient">
      <AmbientBackground />
      {/* A. Capa */}
      <header className="dg-cover">
        <div className="dg-wrap">
          <div className="dg-cover-top">
            <span className="dg-brand">
              <img src={horizonIcon} alt="" width={40} height={30} />
              <span>HORIZON</span>
            </span>
            <span className="dg-tag">
              Proposta {proposta.numero} | {emitida}
            </span>
          </div>

          <div className="dg-cover-body">
            <p className="dg-eyebrow">Proposta comercial</p>
            <h1 className="dg-title">
              Proposta
              <br />
              comercial
            </h1>
            <p className="dg-company">
              {proposta.clienteNome}
              {proposta.clienteEmpresa ? ` · ${proposta.clienteEmpresa}` : ""}
            </p>
            <p className="dg-sub">{proposta.tituloProjeto}</p>
          </div>

          <div className="dg-cover-foot">
            <span>
              <strong>HORIZON</strong> — Válida até {validade}.
            </span>
            <button
              type="button"
              className="dg-print"
              onClick={() => window.print()}
            >
              Imprimir / salvar PDF
            </button>
          </div>
        </div>
        <Arc className="dg-cover-arc" />
      </header>

      {/* B. Contexto */}
      <section className="dg-section" aria-labelledby="pp-contexto">
        <div className="dg-wrap dg-split">
          <Reveal className="dg-side">
            <p className="dg-eyebrow">Contexto</p>
            <h2 id="pp-contexto" className="dg-h2">
              O ponto de partida
            </h2>
          </Reveal>
          <div className="dg-main">
            <Reveal as="p" className="dg-lead">
              {proposta.resumo}
            </Reveal>
            <div className="dg-copy">
              {paragrafos.map((p) => (
                <Reveal as="p" key={p}>
                  {p}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Escopo */}
      <section className="dg-section dg-tint" aria-labelledby="pp-escopo">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Escopo do projeto</p>
            <h2 id="pp-escopo" className="dg-h2">
              O que a Horizon constrói
            </h2>
          </Reveal>

          <ol className="dg-problems">
            {proposta.escopo.map((item, i) => (
              <li key={`${item.titulo}-${i}`} className="dg-problem">
                <Reveal className="dg-num">
                  <span aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Reveal>
                <Reveal className="dg-pbody">
                  <h3>
                    <span className="dg-sr">Item {i + 1}: </span>
                    {item.titulo}
                  </h3>
                  {item.descricao && <p>{item.descricao}</p>}
                </Reveal>
              </li>
            ))}
          </ol>

          {proposta.stack.length > 0 && (
            <Reveal className="dg-stack">
              <p className="dg-eyebrow">Stack técnica</p>
              <ul className="dg-chips">
                {proposta.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* D. Entregáveis */}
      {proposta.entregaveis.length > 0 && (
        <section className="dg-section" aria-labelledby="pp-entregaveis">
          <div className="dg-wrap dg-split">
            <Reveal className="dg-side">
              <p className="dg-eyebrow">Entregáveis</p>
              <h2 id="pp-entregaveis" className="dg-h2">
                O que você recebe
              </h2>
            </Reveal>
            <ul className="dg-facts dg-main">
              {proposta.entregaveis.map((item) => (
                <Reveal as="li" key={item}>
                  {item}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* E. Cronograma */}
      {proposta.cronograma.length > 0 && (
        <section className="dg-section dg-tint" aria-labelledby="pp-cronograma">
          <div className="dg-wrap">
            <Reveal className="dg-head">
              <p className="dg-eyebrow">Cronograma</p>
              <h2 id="pp-cronograma" className="dg-h2">
                Como o trabalho acontece
              </h2>
            </Reveal>

            <ol className="dg-steps">
              {proposta.cronograma.map((item, i) => (
                <li key={`${item.periodo}-${i}`} className="dg-step">
                  <Reveal className="dg-step-when">{item.periodo}</Reveal>
                  <Reveal className="dg-pbody">
                    <h3>{item.titulo}</h3>
                    {item.descricao && <p>{item.descricao}</p>}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* F. Investimento */}
      <section className="dg-risk" aria-labelledby="pp-invest">
        <div className="dg-wrap">
          <Reveal>
            <p className="dg-eyebrow dg-eyebrow-light">Investimento</p>
            <h2 id="pp-invest" className="dg-risk-title">
              {currencyFormatter.format(proposta.investimentoValor)}
            </h2>
          </Reveal>

          <Reveal className="dg-money">
            {proposta.investimentoEntrada !== null && (
              <div>
                <span>Entrada</span>
                <b>{currencyFormatter.format(proposta.investimentoEntrada)}</b>
              </div>
            )}
            {proposta.investimentoSaldo !== null && (
              <div>
                <span>Saldo</span>
                <b>{currencyFormatter.format(proposta.investimentoSaldo)}</b>
              </div>
            )}
            <div className="dg-money-wide">
              <span>Condições</span>
              <p>{proposta.investimentoPrazo}</p>
            </div>
          </Reveal>

          {proposta.investimentoNota && (
            <Reveal as="p" className="dg-risk-text">
              {proposta.investimentoNota}
            </Reveal>
          )}

          {proposta.foraEscopo && (
            <p className="dg-risk-note">
              <strong>Fora do escopo.</strong> {proposta.foraEscopo}
            </p>
          )}

          <Reveal className="dg-cta-row">
            <a
              className="dg-cta"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar com a Horizon
            </a>
            <span>Proposta válida até {validade}.</span>
          </Reveal>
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
