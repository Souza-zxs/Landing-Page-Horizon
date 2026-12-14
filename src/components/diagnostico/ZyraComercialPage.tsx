import { useEffect } from "react";
import horizonIcon from "../../assets/horizon-icon.png";
import { Reveal, Arc } from "./DiagnosticoPage";
import { zyraHdm as d } from "./zyraHdm";
import "./diagnostico.css";

export default function ZyraComercialPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Plano de comercialização — Zyra | Horizon`;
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
      {/* Capa */}
      <header className="dg-cover">
        <div className="dg-wrap">
          <div className="dg-cover-top">
            <span className="dg-brand">
              <img src={horizonIcon} alt="" width={40} height={30} />
              <span>HORIZON</span>
            </span>
            <span className="dg-tag">Plano interno | {d.data}</span>
          </div>

          <div className="dg-cover-body">
            <p className="dg-eyebrow">Documento confidencial</p>
            <h1 className="dg-title">
              Plano de
              <br />
              comercialização
            </h1>
            <p className="dg-company">{d.empresa}</p>
            <p className="dg-sub">
              Marketing, vendas e CS em um só lugar — como vender a redução de
              custo, o controle do pipeline e a clareza dos 3 Cs que hoje
              vivem espalhados em ferramentas diferentes.
            </p>
          </div>

          <div className="dg-cover-foot">
            <span>
              <strong>HORIZON</strong> — Estratégia, tecnologia e crescimento
              empresarial.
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

      {/* Contexto */}
      <section className="dg-section" aria-labelledby="zc-ctx">
        <div className="dg-wrap dg-split">
          <Reveal className="dg-side">
            <p className="dg-eyebrow">Ponto de partida</p>
            <h2 id="zc-ctx" className="dg-h2">
              O que é fato hoje
            </h2>
          </Reveal>
          <div className="dg-main">
            <Reveal as="p" className="dg-lead">
              O Zyra herda a base técnica do HDM. O trabalho comercial agora é
              transformar essa base em uma oferta clara: um lugar só para o
              que hoje é feito em três ferramentas diferentes.
            </Reveal>
            <ul className="dg-facts">
              {d.contexto.map((c, i) => (
                <Reveal
                  as="li"
                  key={c}
                  className={i === d.contexto.length - 1 ? "is-accent" : ""}
                >
                  {c}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Proposta central */}
      <section className="dg-risk" aria-labelledby="zc-proposta">
        <div className="dg-wrap">
          <Reveal>
            <p className="dg-eyebrow dg-eyebrow-light">A proposta central</p>
            <h2 id="zc-proposta" className="dg-risk-title">
              Três ferramentas, três contas. Ou uma só, com um preço só.
            </h2>
          </Reveal>
          <Reveal as="p" className="dg-risk-text">
            {d.propostaCentral}
          </Reveal>
          <p className="dg-risk-note">
            Preço de referência ainda não está fechado — depende da margem
            confirmada nos clientes piloto. Este documento trata do
            argumento de venda, não de uma tabela de preços publicada.
          </p>
        </div>
      </section>

      {/* Os 3 Cs */}
      <section className="dg-section" aria-labelledby="zc-3cs">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">A clareza dos 3 Cs</p>
            <h2 id="zc-3cs" className="dg-h2">
              Comunicação, Comercial e CS, sem furo entre eles
            </h2>
          </Reveal>

          <ol className="dg-problems">
            {d.tresCs.map((c, i) => (
              <li key={c.nome} className="dg-problem">
                <Reveal className="dg-num">
                  <span aria-hidden="true">{c.letra}</span>
                </Reveal>
                <Reveal className="dg-pbody">
                  <h3>
                    <span className="dg-sr">Pilar {i + 1}: </span>
                    {c.nome}
                  </h3>
                  <p>{c.dor}</p>
                  <div className="dg-conseq">
                    <span>O que o cliente ganha</span>
                    <p>{c.ganho}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Como vender */}
      <section className="dg-section dg-tint" aria-labelledby="zc-vender">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">O argumento de venda</p>
            <h2 id="zc-vender" className="dg-h2">
              Como vender a redução de preço e o controle de vendas
            </h2>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "clamp(24px, 4vw, 48px)",
            }}
          >
            <Reveal className="dg-col dg-col-a" as="div">
              <h3>Redução de custo de marketing</h3>
              <ul>
                {d.comoVenderReducaoMarketing.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="dg-col dg-col-a" as="div">
              <h3>Controle de vendas</h3>
              <ul>
                {d.comoVenderControleVendas.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Objeções */}
      <section className="dg-section" aria-labelledby="zc-obj">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Antes de ouvir do cliente</p>
            <h2 id="zc-obj" className="dg-h2">
              Três objeções esperadas e a resposta a cada uma
            </h2>
          </Reveal>

          <ol className="dg-problems">
            {d.objecoes.map((o) => (
              <li key={o.n} className="dg-problem">
                <Reveal className="dg-num">
                  <span aria-hidden="true">{o.n}</span>
                </Reveal>
                <Reveal className="dg-pbody">
                  <h3>{o.titulo}</h3>
                  <p>{o.texto}</p>
                  <div className="dg-conseq">
                    <span>Como responder</span>
                    <p>{o.resposta}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fases de execução */}
      <section className="dg-section dg-tint" aria-labelledby="zc-fases">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Como colocar em prática</p>
            <h2 id="zc-fases" className="dg-h2">
              Três fases, da validação à escala
            </h2>
          </Reveal>

          <ol className="dg-problems">
            {d.fases.map((f) => (
              <li key={f.n} className="dg-problem">
                <Reveal className="dg-num">
                  <span aria-hidden="true">{f.n}</span>
                </Reveal>
                <Reveal className="dg-pbody">
                  <h3>{f.nome}</h3>
                  <p>{f.foco}</p>
                  <ul style={{ margin: "1rem 0 0", paddingLeft: "1.1rem" }}>
                    {f.itens.map((i) => (
                      <li key={i} style={{ margin: "0 0 .4rem" }}>
                        {i}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Premissas em aberto */}
      <section className="dg-section" aria-labelledby="zc-premissas">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Antes de tratar isto como decidido</p>
            <h2 id="zc-premissas" className="dg-h2">
              Perguntas que este plano ainda não responde
            </h2>
          </Reveal>
          <ul className="dg-facts">
            {d.premissas.map((p) => (
              <Reveal as="li" key={p}>
                {p}
              </Reveal>
            ))}
          </ul>
          <Reveal as="p" className="dg-closing-text">
            Este documento é o argumento comercial, não o contrato de
            aquisição do HDM nem a tabela de preços final do Zyra. Os dois
            precisam ser fechados antes de qualquer venda em escala.
          </Reveal>
          <Reveal as="p" className="dg-final">
            Um lugar só, um preço só, e nenhum dado perdido entre marketing,
            vendas e CS.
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
