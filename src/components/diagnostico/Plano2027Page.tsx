import { useEffect } from "react";
import horizonIcon from "../../assets/horizon-icon.png";
import { Reveal, Arc } from "./DiagnosticoPage";
import { plano2027 as d } from "./plano2027";
import "./diagnostico.css";

function fmt(n: number) {
  return n.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export default function Plano2027Page() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Plano de ação 2027 — ${d.empresa} | Horizon`;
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
              ação 2027
            </h1>
            <p className="dg-company">{d.empresa}</p>
            <p className="dg-sub">
              Trajetória mensal de faturamento entre janeiro e dezembro de
              2027: de {fmt(d.metaJan)} a {fmt(d.metaDez)} por mês, rumo à
              meta anual aspiracional de {fmt(d.metaAnual)}.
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
      <section className="dg-section" aria-labelledby="pl-ctx">
        <div className="dg-wrap dg-split">
          <Reveal className="dg-side">
            <p className="dg-eyebrow">Ponto de partida</p>
            <h2 id="pl-ctx" className="dg-h2">
              O que é fato hoje
            </h2>
          </Reveal>
          <div className="dg-main">
            <Reveal as="p" className="dg-lead">
              A meta de {fmt(d.metaAnual)} em 2027 é ambiciosa frente à
              realidade financeira conhecida. Ela só se sustenta se cada mês
              tiver um marco verificável, não apenas uma esperança de venda.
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

      {/* Gargalo */}
      <section className="dg-risk" aria-labelledby="pl-gargalo">
        <div className="dg-wrap">
          <Reveal>
            <p className="dg-eyebrow dg-eyebrow-light">O gargalo real</p>
            <h2 id="pl-gargalo" className="dg-risk-title">
              Não falta lead. Falta fechamento recorrente.
            </h2>
          </Reveal>
          <Reveal className="dg-evo">
            <span>
              <b>{fmt(d.metaJan).replace("R$", "").trim()}</b> em janeiro
            </span>
            <i aria-hidden="true" />
            <span>
              <b>{fmt(d.metaDez).replace("R$", "").trim()}</b> em dezembro
            </span>
          </Reveal>
          <Reveal as="p" className="dg-risk-text">
            {d.gargalo}
          </Reveal>
          <p className="dg-risk-note">
            Os valores abaixo são meta de faturamento mensal aspiracional,
            não previsão garantida nem MRR. Servem para medir, mês a mês, se
            a empresa está no caminho ou precisa corrigir rota.
          </p>
        </div>
      </section>

      {/* Marcos mensais */}
      <section className="dg-section" aria-labelledby="pl-marcos">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Metas mensais</p>
            <h2 id="pl-marcos" className="dg-h2">
              Doze meses, um acumulado só
            </h2>
          </Reveal>

          <ul className="dg-legend">
            {d.marcos.map((m) => (
              <Reveal as="li" key={m.mes}>
                <span
                  style={{
                    fontSize: ".75rem",
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    color: "var(--accent-ink)",
                  }}
                >
                  {m.mes}
                </span>
                <span>Acumulado no ano: {fmt(m.acumulado)}</span>
                <b>{fmt(m.meta)}</b>
              </Reveal>
            ))}
          </ul>

          <p className="dg-note">
            Meta anual aspiracional de {fmt(d.metaAnual)} — não é previsão
            garantida. É o teto que organiza a trajetória; o que importa é o
            marco de cada mês, não o número redondo do ano.
          </p>
        </div>
      </section>

      {/* Trimestres */}
      <section className="dg-section dg-tint" aria-labelledby="pl-trim">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Marcos estratégicos</p>
            <h2 id="pl-trim" className="dg-h2">
              Quatro trimestres, quatro missões
            </h2>
          </Reveal>

          <ol className="dg-problems">
            {d.trimestres.map((t) => (
              <li key={t.n} className="dg-problem">
                <Reveal className="dg-num">
                  <span aria-hidden="true">Q{t.n}</span>
                </Reveal>
                <Reveal className="dg-pbody">
                  <h3>{t.nome}</h3>
                  <div className="dg-conseq">
                    <span>Faturamento do trimestre</span>
                    <p>{fmt(t.valor)}</p>
                  </div>
                  <ul style={{ margin: "1rem 0 0", paddingLeft: "1.1rem" }}>
                    {t.itens.map((i) => (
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

      {/* Distribuição de receita */}
      <section className="dg-section" aria-labelledby="pl-dist">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Distribuição de receita planejada</p>
            <h2 id="pl-dist" className="dg-h2">
              De onde vêm os R$ 5 milhões
            </h2>
          </Reveal>

          <ul className="dg-legend">
            {d.distribuicao.map((l) => (
              <Reveal as="li" key={l.nome}>
                <span
                  style={{
                    fontSize: ".75rem",
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    color: "var(--accent-ink)",
                  }}
                >
                  Linha
                </span>
                <span>{l.nome}</span>
                <b>{fmt(l.valor)}</b>
              </Reveal>
            ))}
            <Reveal as="li">
              <span
                style={{
                  fontSize: ".75rem",
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  color: "var(--ink)",
                }}
              >
                Total
              </span>
              <span>Soma das linhas de receita</span>
              <b>{fmt(d.distribuicao.reduce((acc, l) => acc + l.valor, 0))}</b>
            </Reveal>
          </ul>
          <p className="dg-note">
            Cuidado importante: estes valores são meta de faturamento, não
            MRR. A receita recorrente precisa ser acompanhada separadamente
            dos indicadores abaixo. A soma por produto já passa dos{" "}
            {fmt(d.metaAnual)} da trajetória mensal — tratar o excedente como
            upside (o ecossistema Seller entrou depois, como linha adicional), não
            como meta oficial reajustada sem revisão do plano mês a mês.
          </p>
        </div>
      </section>

      {/* Recorrência por produto */}
      <section className="dg-section dg-tint" aria-labelledby="pl-recorrencia">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Qual sistema gera cada recorrência</p>
            <h2 id="pl-recorrencia" className="dg-h2">
              A recorrência, produto por produto
            </h2>
          </Reveal>

          <ol className="dg-problems">
            {d.recorrenciaPorProduto.map((r, i) => (
              <li key={r.produto} className="dg-problem">
                <Reveal className="dg-num">
                  <span aria-hidden="true">{i + 1}</span>
                </Reveal>
                <Reveal className="dg-pbody">
                  <h3>{r.produto}</h3>
                  <p>{r.sistema}</p>
                  <div className="dg-conseq">
                    <span>Tipo de recorrência</span>
                    <p>{r.tipo}</p>
                  </div>
                  <div className="dg-conseq" style={{ borderLeftColor: "var(--ink)", marginTop: 12 }}>
                    <span>Meta anual deste produto</span>
                    <p>{fmt(r.valorAnual)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="dg-note">
            Divisão por produto ainda é hipótese de trabalho — não substitui
            o consentimento dos quatro sócios sobre escopo, sistema e preço de
            cada linha antes de tratá-la como meta fechada.
          </p>
        </div>
      </section>

      {/* Indicadores */}
      <section className="dg-section dg-tint" aria-labelledby="pl-ind">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Acompanhamento mensal</p>
            <h2 id="pl-ind" className="dg-h2">
              Não vamos medir a Horizon só pelo faturamento
            </h2>
          </Reveal>
          <ul className="dg-facts">
            {d.indicadores.map((i, idx) => (
              <Reveal
                as="li"
                key={i}
                className={idx === d.indicadores.length - 1 ? "is-accent" : ""}
              >
                {i}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Pilares */}
      <section className="dg-section" aria-labelledby="pl-pilares">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Como sustentar a trajetória</p>
            <h2 id="pl-pilares" className="dg-h2">
              Quatro pilares, não um discurso de vendas
            </h2>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "clamp(24px, 4vw, 48px)",
            }}
          >
            {d.pilares.map((p) => (
              <Reveal key={p.nome} className="dg-col dg-col-a" as="div">
                <h3>{p.nome}</h3>
                <ul>
                  {p.itens.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Premissas em aberto */}
      <section className="dg-section dg-tint" aria-labelledby="pl-premissas">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Antes de tratar isto como decidido</p>
            <h2 id="pl-premissas" className="dg-h2">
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
        </div>
      </section>

      {/* Fechamento */}
      <section className="dg-section" aria-labelledby="pl-fechamento">
        <div className="dg-wrap">
          <Reveal as="p" className="dg-closing-text">
            Este documento é um modelo de trabalho para 2027, construído a
            partir do contexto conhecido em {d.data}. Ele deve ser revisado
            mês a mês — não é uma meta que, uma vez escrita, se cumpre
            sozinha.
          </Reveal>
          <Reveal as="p" className="dg-final">
            {d.recomendacao}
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
