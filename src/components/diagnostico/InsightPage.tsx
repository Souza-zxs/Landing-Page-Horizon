import { useEffect } from "react";
import horizonIcon from "../../assets/horizon-icon.png";
import { Reveal, Arc } from "./DiagnosticoPage";
import { insight as d } from "./insight";
import "./diagnostico.css";

const horasSemana = d.pessoas * d.horasPorPessoaSemana;
const horasMes = Math.round(horasSemana * 4.33);

export default function InsightPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Diagnóstico operacional — ${d.empresa} | Horizon`;
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  const irParaDor = (n: string) => {
    document
      .querySelector(`[data-dor="${n}"]`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <main className="dg">
      <header className="dg-cover">
        <div className="dg-wrap">
          <div className="dg-cover-top">
            <span className="dg-brand">
              <img src={horizonIcon} alt="" width={40} height={30} />
              <span>HORIZON</span>
            </span>
            <span className="dg-tag">Análise executiva | {d.data}</span>
          </div>
          <div className="dg-cover-body">
            <p className="dg-eyebrow">Relatório confidencial</p>
            <h1 className="dg-title">
              Diagnóstico
              <br />
              operacional
            </h1>
            <p className="dg-company">{d.empresa}</p>
            <p className="dg-sub">
              Onde a operação de {d.contas} contas Shopee perde tempo, controle
              e capacidade de crescer, e como a plataforma Horizon Connect
              responde a cada ponto.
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

      <section className="dg-section" aria-labelledby="dg-ctx">
        <div className="dg-wrap dg-split">
          <Reveal className="dg-side">
            <p className="dg-eyebrow">Contexto</p>
            <h2 id="dg-ctx" className="dg-h2">O cenário informado</h2>
          </Reveal>
          <div className="dg-main">
            <Reveal as="p" className="dg-lead">
              Uma carteira de {d.contas} contas exige uma forma de operar que
              não dependa de abrir cada loja, uma de cada vez.
            </Reveal>
            <ul className="dg-facts">
              {d.contexto.map((c, i) => (
                <Reveal as="li" key={c} className={i === d.contexto.length - 1 ? "is-accent" : ""}>
                  {c}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="dg-risk" aria-labelledby="dg-peso">
        <div className="dg-wrap">
          <Reveal>
            <p className="dg-eyebrow dg-eyebrow-light">O peso da operação manual</p>
            <h2 id="dg-peso" className="dg-risk-title">
              {horasSemana} horas por semana em consulta e alteração.
            </h2>
          </Reveal>
          <Reveal className="dg-evo" >
            <span><b>{d.pessoas}</b> pessoas</span>
            <i aria-hidden="true" />
            <span><b>{d.horasPorPessoaSemana} h</b> por semana cada</span>
            <i aria-hidden="true" />
            <span><b>~{horasMes} h</b> por mês</span>
          </Reveal>
          <Reveal as="p" className="dg-risk-text">
            Cada hora liberada de consulta e de alteração manual pode ser usada
            na estratégia das lojas e no atendimento a novos clientes.
          </Reveal>
          <p className="dg-risk-note">
            As horas foram informadas pela assessoria e não medidas. O ganho
            real será medido no piloto.
          </p>
        </div>
      </section>

      <section className="dg-section" aria-labelledby="dg-dores">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Diagnóstico</p>
            <h2 id="dg-dores" className="dg-h2">
              {d.dores.length} dores da operação e a resposta a cada uma
            </h2>
          </Reveal>
          <ol className="dg-problems">
            {d.dores.map((p) => (
              <li key={p.n} className="dg-problem" data-dor={p.n}>
                <Reveal className="dg-num"><span aria-hidden="true">{p.n}</span></Reveal>
                <Reveal className="dg-pbody">
                  <h3>
                    <span className="dg-sr">Dor {Number(p.n)}: </span>
                    {p.titulo}
                  </h3>
                  <p className="dg-pnote" style={{ fontStyle: "normal", fontWeight: 600, color: p.escopo === "incluida" ? "#0A1F44" : "#B84A00", margin: "0 0 .6rem" }}>
                    {p.escopo === "incluida" && "Coberta pelos Marcos 1 e 2 (contratação atual)"}
                    {p.escopo === "parcial" && "Parcialmente coberta pelos Marcos 1 e 2; o restante é evolução do produto"}
                    {p.escopo === "evolucao" && "Evolução do produto, fora desta contratação"}
                  </p>
                  <p>{p.texto}</p>
                  <div className="dg-conseq">
                    <span>Consequência para a operação</span>
                    <p>{p.consequencia}</p>
                  </div>
                  <div className="dg-conseq" style={{ borderLeftColor: "#0A1F44", marginTop: 12 }}>
                    <span style={{ color: "#0A1F44" }}>Como a Horizon Connect resolve</span>
                    <p>{p.resolve}</p>
                  </div>
                  {p.validar && (
                    <p className="dg-pnote">
                      Hipótese a validar com a equipe da assessoria; não é um
                      fato levantado.
                    </p>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dg-section dg-tint" aria-labelledby="dg-eixos">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Síntese executiva</p>
            <h2 id="dg-eixos" className="dg-h2">Seis eixos, uma plataforma</h2>
          </Reveal>
          <ul className="dg-axes">
            {d.eixos.map((e) => (
              <Reveal as="li" key={e.nome}>
                <span className="dg-axis-name">{e.nome}</span>
                <span className="dg-axis-refs">
                  {e.dores.map((n) => (
                    <button type="button" key={n} aria-label={`Ver dor ${Number(n)}`} onClick={() => irParaDor(n)}>
                      {n}
                    </button>
                  ))}
                </span>
              </Reveal>
            ))}
          </ul>
          <p className="dg-note">Os números indicam as dores que tocam cada eixo.</p>
        </div>
      </section>

      <section className="dg-section" aria-labelledby="dg-prazos">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Prazos</p>
            <h2 id="dg-prazos" className="dg-h2">Duas entregas contratadas, com início em 02/12/2026</h2>
          </Reveal>
          <ol className="dg-problems">
            {d.marcos.filter((m) => m.incluso).map((m) => (
              <li key={m.n} className="dg-problem">
                <Reveal className="dg-num"><span aria-hidden="true">{m.n}</span></Reveal>
                <Reveal className="dg-pbody">
                  <h3>{m.nome}</h3>
                  <p><strong>{m.data}</strong></p>
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="dg-note">
            Fora desta contratação, como evolução do produto Horizon Connect:
            {" "}{d.marcos.filter((m) => !m.incluso).map((m) => `Marco ${m.n} (${m.nome.toLowerCase()})`).join("; ")}.
            Condições e datas a combinar quando forem iniciados.
          </p>
          <p className="dg-note">
            Escopo completo do Insight OS, com viabilidade e cronograma:{" "}
            <a href="/diagnostico/insight/escopo">ver documento</a>.
          </p>
          <p className="dg-note">
            As datas incluem o recesso de fim de ano e o Carnaval. Elas
            dependem de duas condições externas: a liberação do aplicativo na
            Shopee para produção e a autorização de cada loja pelo seu
            proprietário. O prazo do Marco 1 passa a contar quando as cinco
            primeiras lojas estiverem autorizadas.
          </p>
        </div>
      </section>

      <section className="dg-section dg-tint" aria-labelledby="dg-inv">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Próximo passo</p>
            <h2 id="dg-inv" className="dg-h2">
              Quer saber o valor? Fale com a Horizon.
            </h2>
          </Reveal>
          <Reveal>
            <a
              className="dg-cta"
              href="https://wa.me/5583987999393?text=Ol%C3%A1%2C%20vi%20o%20diagn%C3%B3stico%20da%20Insight%20Assessoria%20e%20quero%20saber%20o%20valor."
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp: (83) 98799-9393
            </a>
          </Reveal>
          <p className="dg-note">
            Os termos de acesso às lojas dos clientes e de proteção de dados
            (LGPD) serão formalizados antes da conexão das primeiras contas.
          </p>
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
