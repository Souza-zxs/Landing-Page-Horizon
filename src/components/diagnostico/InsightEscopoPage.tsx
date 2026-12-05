import { useEffect } from "react";
import horizonIcon from "../../assets/horizon-icon.png";
import { Reveal, Arc } from "./DiagnosticoPage";
import { modulos, fases, riscos, prontos, statusInfo, type Status } from "./insightEscopo";
import "./diagnostico.css";

const ordem: Status[] = ["auto", "aprovacao", "parcial", "interno", "manual"];

const contagem = ordem.map((s) => ({
  s,
  n: modulos.reduce((acc, m) => acc + m.itens.filter((i) => i.s === s).length, 0),
}));

function Chip({ s }: { s: Status }) {
  return <span className={`dg-chip dg-chip-${s}`}>{statusInfo[s].rotulo}</span>;
}

export default function InsightEscopoPage() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Escopo e cronograma | Insight Assessoria | Horizon";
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
            <span className="dg-tag">Escopo técnico | 04/12/2026</span>
          </div>
          <div className="dg-cover-body">
            <p className="dg-eyebrow">Documento confidencial</p>
            <h1 className="dg-title">
              Insight OS
              <br />
              viabilidade
            </h1>
            <p className="dg-company">Insight Assessoria</p>
            <p className="dg-sub">
              Os 17 módulos do escopo, item a item: o que as APIs oficiais da
              Shopee e do TikTok Shop permitem automatizar, o que depende de
              aprovação e o que fica semiautomático. Com fases e datas.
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

      <section className="dg-section" aria-labelledby="es-leitura">
        <div className="dg-wrap dg-split">
          <Reveal className="dg-side">
            <p className="dg-eyebrow">Como ler</p>
            <h2 id="es-leitura" className="dg-h2">Cinco níveis de automação</h2>
          </Reveal>
          <div className="dg-main">
            <Reveal as="p" className="dg-lead">
              O escopo pediu que o primeiro trabalho fosse separar o que pode
              ser automatizado do que depende das plataformas. Este é esse
              mapa.
            </Reveal>
            <ul className="dg-legend">
              {contagem.map(({ s, n }) => (
                <Reveal as="li" key={s}>
                  <Chip s={s} />
                  <span>{statusInfo[s].texto}</span>
                  <b aria-label={`${n} itens`}>{n}</b>
                </Reveal>
              ))}
            </ul>
            <p className="dg-note">
              Mapa feito a partir do catálogo oficial de operações das duas
              APIs. Cada item será confirmado com chamada real na Fase 0,
              inclusive a disponibilidade para lojas brasileiras.
            </p>
          </div>
        </div>
      </section>

      <section className="dg-section dg-tint" aria-labelledby="es-matriz">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Matriz de viabilidade</p>
            <h2 id="es-matriz" className="dg-h2">Os 17 módulos, item a item</h2>
          </Reveal>
          <ol className="dg-problems">
            {modulos.map((m) => (
              <li key={m.n} className="dg-problem">
                <Reveal className="dg-num"><span aria-hidden="true">{m.n}</span></Reveal>
                <Reveal className="dg-pbody">
                  <h3>
                    <span className="dg-sr">Módulo {Number(m.n)}: </span>
                    {m.nome}
                  </h3>
                  <ul className="dg-items">
                    {m.itens.map((i) => (
                      <li key={i.t}>
                        <Chip s={i.s} />
                        <div>
                          <p>{i.t}</p>
                          {i.nota && <p className="dg-item-nota">{i.nota}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="dg-risk" aria-labelledby="es-base">
        <div className="dg-wrap">
          <Reveal>
            <p className="dg-eyebrow dg-eyebrow-light">O que já existe</p>
            <h2 id="es-base" className="dg-risk-title">
              A base exigida nos requisitos técnicos já está construída.
            </h2>
          </Reveal>
          <ul className="dg-ready">
            {prontos.map((p) => (
              <Reveal as="li" key={p}>{p}</Reveal>
            ))}
          </ul>
          <p className="dg-risk-note">
            Filas, sincronização, limites de requisição, backup, ambiente de
            testes, travas de preço e botão para interromper automações entram
            ao longo da Fase 1.
          </p>
        </div>
      </section>

      <section className="dg-section" aria-labelledby="es-fases">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Cronograma</p>
            <h2 id="es-fases" className="dg-h2">Cinco fases, de 07/12/2026 a 17/09/2027</h2>
          </Reveal>
          <ol className="dg-problems">
            {fases.map((f) => (
              <li key={f.n} className="dg-problem">
                <Reveal className="dg-num"><span aria-hidden="true">{f.n}</span></Reveal>
                <Reveal className="dg-pbody">
                  <h3>
                    <span className="dg-sr">Fase {f.n}: </span>
                    {f.nome}
                  </h3>
                  <p><strong>{f.periodo}</strong></p>
                  <p>{f.resumo}</p>
                  {f.entregas && (
                    <ul className="dg-steps">
                      {f.entregas.map((e) => (
                        <li key={e.nome}>
                          <span>{e.periodo}</span>
                          <p>{e.nome}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            ))}
          </ol>
          <p className="dg-note">
            Cada entrega fica disponível para uso assim que termina, sem
            esperar o fim da fase. As duas primeiras entregas da Fase 1
            correspondem aos Marcos 1 e 2 já combinados. As datas consideram o
            recesso de fim de ano e o Carnaval, e a entrada do TikTok Shop e de
            Ads depende da aprovação dos aplicativos pelas plataformas.
          </p>
        </div>
      </section>

      <section className="dg-section dg-tint" aria-labelledby="es-riscos">
        <div className="dg-wrap dg-split">
          <Reveal className="dg-side">
            <p className="dg-eyebrow">Atenção</p>
            <h2 id="es-riscos" className="dg-h2">Riscos e dependências</h2>
          </Reveal>
          <ul className="dg-facts">
            {riscos.map((r) => (
              <Reveal as="li" key={r}>{r}</Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="dg-section" aria-labelledby="es-prox">
        <div className="dg-wrap">
          <Reveal className="dg-head">
            <p className="dg-eyebrow">Próximo passo</p>
            <h2 id="es-prox" className="dg-h2">Vamos alinhar o investimento?</h2>
          </Reveal>
          <Reveal>
            <a
              className="dg-cta"
              href="https://wa.me/5583987999393?text=Ol%C3%A1%2C%20vi%20o%20escopo%20do%20Insight%20OS%20e%20quero%20conversar%20sobre%20o%20investimento."
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp: (83) 98799-9393
            </a>
          </Reveal>
          <p className="dg-note">
            Diagnóstico operacional da assessoria:{" "}
            <a href="/diagnostico/insight">horizonlabs.com.br/diagnostico/insight</a>.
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
