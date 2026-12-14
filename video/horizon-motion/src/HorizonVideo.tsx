import React from "react";
import {AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame} from "remotion";
import {BarChart3, Bot, Check, EyeOff, Filter, Hand, Layers, Plug, Repeat, Unplug, type LucideIcon} from "lucide-react";
import {C, FadeUp, Pop, Reel, Scene, Sfx, Words, useEnter} from "./ui";
import data from "./solucoes.json";

const Tile: React.FC<{Icon: LucideIcon; size?: number; light?: boolean}> = ({Icon, size = 92, light}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.3,
      flexShrink: 0,
      background: light ? `linear-gradient(135deg, ${C.orange}, #FF9640)` : "#FFFFFF14",
      border: light ? "none" : `2px solid ${C.orange}66`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: light ? "0 14px 34px -10px #FF6A0099" : "none",
    }}
  >
    <Icon size={size * 0.5} color={light ? C.white : C.orange} strokeWidth={2} />
  </div>
);

const Kick: React.FC<{children: React.ReactNode; dark?: boolean}> = ({children, dark}) => (
  <div style={{display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: dark ? C.navy : C.orange}}>
    <span style={{width: 48, height: 4, background: C.orange}} />
    {children}
  </div>
);

// ── 1 · Gancho ────────────────────────────────────────────────────────────
const Hook: React.FC = () => (
  <Scene label="Horizon">
    <Sfx name="ding" delay={52} volume={0.35} />
    <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 36}}>
      <FadeUp>
        <Kick>Tecnologia que orquestra resultados</Kick>
      </FadeUp>
      <Words text="Sua empresa não precisa de mais tecnologia." size={118} delay={6} />
      <Words text="Precisa de uma operação que funcione melhor." size={118} delay={50} hl={0} />
    </div>
  </Scene>
);

// ── 2 · Gargalos ─────────────────────────────────────────────────────────
const GARGALOS: {Icon: LucideIcon; t: string; d: string}[] = [
  {Icon: Hand, t: "Processos manuais", d: "Planilhas, mensagens e controles à mão consomem o tempo de quem deveria decidir."},
  {Icon: Repeat, t: "Retrabalho", d: "A mesma informação digitada em lugares diferentes e conferida várias vezes."},
  {Icon: Unplug, t: "Sistemas desconectados", d: "CRM, financeiro, atendimento e operação sem conversar entre si."},
  {Icon: EyeOff, t: "Falta de visibilidade", d: "Os números chegam tarde ou divergem. Decide-se por percepção."},
  {Icon: Filter, t: "Gargalos comerciais", d: "Leads que esfriam, propostas lentas e funil que ninguém acompanha."},
];
const Gargalos: React.FC = () => (
  <Scene label="O problema">
    <Words text="O gargalo quase nunca está onde a empresa acha que está." size={68} hl={5} />
    <div style={{marginTop: 44, display: "flex", flexDirection: "column", gap: 36}}>
      {GARGALOS.map((g, i) => (
        <FadeUp key={g.t} delay={40 + i * 24} y={30}>
          <Sfx name="mouse-click" delay={40 + i * 24} volume={0.3} />
          <div style={{display: "flex", gap: 26, alignItems: "center"}}>
            <Tile Icon={g.Icon} size={88} />
            <div>
              <div style={{fontSize: 42, fontWeight: 600, color: C.white, letterSpacing: "-0.02em"}}>{g.t}</div>
              <div style={{fontSize: 29, lineHeight: 1.3, color: "#FFFFFFA6", marginTop: 4}}>{g.d}</div>
            </div>
          </div>
        </FadeUp>
      ))}
    </div>
  </Scene>
);

// ── 3 · Sinais ───────────────────────────────────────────────────────────
const SINAIS = [
  "A operação depende de planilhas, mensagens e pessoas-chave para funcionar.",
  "Os sistemas que a empresa usa não conversam entre si.",
  "O crescimento aumentou o volume de trabalho, mas os processos continuam os mesmos.",
  "Falta visibilidade para o gestor decidir com segurança.",
];
const Sinais: React.FC = () => (
  <Scene label="Para quem faz sentido">
    <Words text="Feito para empresas que cresceram mais rápido que seus processos." size={64} hl={7} />
    <FadeUp delay={34} style={{marginTop: 26, fontSize: 30, lineHeight: 1.35, color: "#FFFFFFB8"}}>
      Donos, diretores e gestores de serviços, clínicas, agências e operações comerciais.
    </FadeUp>
    <div style={{marginTop: 34, fontSize: 26, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: C.orange}}>
      <FadeUp delay={50}>Sinais de que é hora de conversar</FadeUp>
    </div>
    <div style={{marginTop: 18, display: "flex", flexDirection: "column", gap: 16}}>
      {SINAIS.map((s, i) => (
        <Pop key={s} delay={62 + i * 24}>
          <Sfx name="switch" delay={62 + i * 24} volume={0.35} />
          <div style={{display: "flex", gap: 22, alignItems: "flex-start", background: "#FFFFFF10", border: "2px solid #FFFFFF1F", borderRadius: 28, padding: "24px 28px"}}>
            <div style={{width: 46, height: 46, borderRadius: 46, background: C.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0}}>
              <Check size={28} color="#fff" strokeWidth={3} />
            </div>
            <div style={{fontSize: 31, lineHeight: 1.3, color: C.white}}>{s}</div>
          </div>
        </Pop>
      ))}
    </div>
  </Scene>
);

// ── 4 · Método ───────────────────────────────────────────────────────────
const PASSOS = [
  {t: "Problema", d: "Mapeamos onde a operação trava: quem faz o quê e o que o gestor não enxerga.", f: "Entender antes de propor"},
  {t: "Processo", d: "Estruturamos o fluxo ideal, com responsáveis e regras, antes de pensar em ferramenta.", f: "Fluxo desenhado"},
  {t: "Tecnologia", d: "Automação, sistema, integração ou dados, na medida do necessário.", f: "Só o que faz sentido"},
  {t: "Solução", d: "Construímos e ajustamos com a sua equipe, em entregas acompanhadas.", f: "Sem caixa-preta"},
  {t: "Resultado", d: "Acompanhamos o uso no dia a dia para a mudança se sustentar.", f: "Acompanhamento contínuo"},
];
const Metodo: React.FC = () => {
  const frame = useCurrentFrame();
  const h = interpolate(frame, [30, 270], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <Scene label="Método Horizon">
      <Words text="Tecnologia entra no meio do caminho, não no começo." size={64} hl={4} />
      <div style={{position: "relative", marginTop: 40}}>
        <div style={{position: "absolute", left: 35, top: 30, bottom: 70, width: 4, background: "#FFFFFF1F"}} />
        <div style={{position: "absolute", left: 35, top: 30, width: 4, height: `calc((100% - 100px) * ${h})`, background: C.orange, boxShadow: "0 0 18px #FF6A00"}} />
        <div style={{display: "flex", flexDirection: "column", gap: 44}}>
          {PASSOS.map((p, i) => (
            <FadeUp key={p.t} delay={34 + i * 46} y={30}>
              <Sfx name="mouse-click" delay={34 + i * 46} volume={0.35} />
              <div style={{display: "flex", gap: 30}}>
                <div style={{width: 74, height: 74, borderRadius: 74, flexShrink: 0, background: i === 4 ? C.orange : C.navy, border: `4px solid ${C.orange}`, color: C.white, fontSize: 32, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center"}}>
                  {i + 1}
                </div>
                <div style={{flex: 1}}>
                  <div style={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12}}>
                    <span style={{fontSize: 46, fontWeight: 700, color: C.white, letterSpacing: "-0.02em"}}>{p.t}</span>
                    <span style={{fontSize: 21, fontWeight: 600, color: C.orange, border: `2px solid ${C.orange}66`, borderRadius: 99, padding: "6px 16px", whiteSpace: "nowrap"}}>{p.f}</span>
                  </div>
                  <div style={{fontSize: 27, lineHeight: 1.3, color: "#FFFFFFB3", marginTop: 6}}>{p.d}</div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Scene>
  );
};

// ── 5 · Como resolvemos ──────────────────────────────────────────────────
const FRENTES: {Icon: LucideIcon; t: string; d: string; r: string}[] = [
  {Icon: Bot, t: "Inteligência e automação", d: "Automações e agentes de IA assumem atendimento inicial, qualificação e rotinas repetitivas.", r: "Processos manuais e gargalos comerciais"},
  {Icon: Layers, t: "Sistemas e plataformas", d: "Sistemas sob medida, desenhados a partir do processo real da empresa.", r: "Retrabalho e processos fora do padrão"},
  {Icon: Plug, t: "Integrações e ecossistemas", d: "WhatsApp, CRM, ERP e financeiro conectados, sem digitação manual.", r: "Sistemas desconectados"},
  {Icon: BarChart3, t: "Dados e inteligência operacional", d: "Dashboards e indicadores para decidir com base em fatos.", r: "Falta de visibilidade"},
];
const Frentes: React.FC = () => (
  <Scene light label="Como resolvemos">
    <Words text="Quatro frentes, um mesmo objetivo: operação que funciona melhor." size={62} color={C.navy} hl={7} />
    <div style={{marginTop: 34, display: "flex", flexDirection: "column", gap: 20}}>
      {FRENTES.map((f, i) => (
        <FadeUp key={f.t} delay={36 + i * 28} y={50}>
          <Sfx name="page-turn" delay={36 + i * 28} volume={0.3} />
          <div style={{background: C.white, borderRadius: 38, padding: "28px 32px", boxShadow: "0 24px 60px -34px #0A1F4466", display: "flex", gap: 26}}>
            <Tile Icon={f.Icon} size={92} light />
            <div>
              <div style={{fontSize: 38, fontWeight: 700, color: C.navy, letterSpacing: "-0.02em"}}>{f.t}</div>
              <div style={{fontSize: 26, lineHeight: 1.3, color: "#4B5563", marginTop: 6}}>{f.d}</div>
              <div style={{fontSize: 23, fontWeight: 700, color: C.orange, marginTop: 10}}>Resolve: {f.r}</div>
            </div>
          </div>
        </FadeUp>
      ))}
    </div>
  </Scene>
);

// ── 6 · Portfólio de soluções ────────────────────────────────────────────
const Portfolio: React.FC = () => {
  const frame = useCurrentFrame();
  const n = Math.round(interpolate(frame, [10, 40], [0, data.solucoes.length], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}));
  return (
    <Scene label="Soluções e produtos">
      <Sfx name="ding" delay={40} volume={0.35} />
      <div style={{display: "flex", alignItems: "baseline", gap: 24}}>
        <span style={{fontSize: 260, fontWeight: 700, color: C.orange, letterSpacing: "-0.06em", lineHeight: 1, fontVariantNumeric: "tabular-nums"}}>{n}</span>
        <span style={{fontSize: 64, fontWeight: 600, color: C.white, lineHeight: 1.05}}>soluções no<br />portfólio</span>
      </div>
      <FadeUp delay={20} style={{marginTop: 20, fontSize: 34, lineHeight: 1.35, color: "#FFFFFFB8"}}>
        Além de projetos sob medida, a Horizon mantém soluções prontas para configurar.
      </FadeUp>
      <div style={{marginTop: 36, display: "flex", flexDirection: "column", gap: 16}}>
        {data.categorias.map((c, i) => (
          <Pop key={c.id} delay={44 + i * 18}>
            <div style={{display: "flex", alignItems: "center", gap: 24, background: "#FFFFFF10", border: "2px solid #FFFFFF1F", borderRadius: 28, padding: "24px 30px"}}>
              <span style={{fontSize: 30, fontWeight: 700, color: C.orange}}>0{c.indice}</span>
              <span style={{fontSize: 40, fontWeight: 600, color: C.white, letterSpacing: "-0.02em"}}>{c.titulo}</span>
            </div>
          </Pop>
        ))}
      </div>
      <FadeUp delay={100} style={{marginTop: 28, fontSize: 30, color: C.orange, fontWeight: 600}}>
        Catálogo completo: horizonlabs.com.br/solucoes
      </FadeUp>
    </Scene>
  );
};

// ── 7 · Projetos que já construímos ─────────────────────────────────────
const PROJETOS = [
  {tag: "CRM", img: "zyra.png", t: "Zyra", d: "CRM proprietário multi-tenant da Horizon: contatos, oportunidades e dashboards, com integração nativa ao WhatsApp Cloud API."},
  {tag: "SaaS de gestão", img: "gestao-pro.png", t: "Gestão Pro", d: "Gestão financeira, CRM e portal de cursos em um único painel, com checkout de infoprodutos integrado."},
  {tag: "Fintech", img: "seller-finance.png", t: "Seller Finance", d: "Dashboard financeiro para sellers de marketplace: DRE automático, fluxo de caixa e precificação com IA."},
  {tag: "Saúde", img: "consultorio-pf.png", t: "Consultório PF", d: "Site e painel para clínicas, com agendamento online e atendimento por IA direto no WhatsApp."},
  {tag: "E-commerce", img: "selva-nutrition.png", t: "Selva Nutrition", d: "Loja completa de manteigas Tallow/Ghee: catálogo, checkout com Mercado Pago e painel administrativo."},
];
const PJ = 84;
const Projeto: React.FC<{p: (typeof PROJETOS)[number]; i: number}> = ({p, i}) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, PJ], [1.0, 1.12]);
  const o = interpolate(frame, [0, 8, PJ - 8, PJ], [0, 1, 1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{opacity: o}}>
      <Sfx name="whoosh" delay={0} volume={0.3} />
      <div style={{fontSize: 26, fontWeight: 700, color: C.orange, letterSpacing: "0.14em", textTransform: "uppercase"}}>
        {String(i + 1).padStart(2, "0")} / 05 · {p.tag}
      </div>
      <div style={{marginTop: 20, height: 520, borderRadius: 36, overflow: "hidden", border: "2px solid #FFFFFF26", boxShadow: "0 40px 90px -30px #000A"}}>
        <Img src={staticFile(`projetos/${p.img}`)} style={{width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})`}} />
      </div>
      <div style={{marginTop: 34, fontSize: 82, fontWeight: 700, color: C.white, letterSpacing: "-0.035em"}}>{p.t}</div>
      <div style={{marginTop: 10, fontSize: 32, lineHeight: 1.35, color: "#FFFFFFC4"}}>{p.d}</div>
    </AbsoluteFill>
  );
};
const Projetos: React.FC = () => (
  <Scene label="Projetos">
    <Words text="Projetos que a Horizon já construiu" size={60} hl={4} />
    <div style={{position: "relative", marginTop: 26, height: 1000}}>
      {PROJETOS.map((p, i) => (
        <Sequence key={p.t} from={30 + i * PJ} durationInFrames={PJ} layout="none">
          <div style={{position: "absolute", inset: 0}}>
            <Projeto p={p} i={i} />
          </div>
        </Sequence>
      ))}
    </div>
  </Scene>
);
const PROJETOS_D = 30 + PROJETOS.length * PJ + 10;

// ── 8 · Resultado ────────────────────────────────────────────────────────
const MUDANCAS = [
  ["Tarefas repetitivas feitas à mão", "Rotinas automatizadas, equipe focada em decisão"],
  ["A mesma informação digitada em vários lugares", "Registrada uma vez, circulando entre as áreas"],
  ["Cada área com sua ferramenta", "Sistemas integrados, dado seguindo o fluxo"],
  ["Decisões por percepção e relatórios atrasados", "Indicadores em um só lugar"],
  ["Leads que esfriam e propostas lentas", "Primeiro contato rápido e funil visível"],
];
const Resultado: React.FC = () => (
  <Scene label="Resultado">
    <Words text="O que muda quando o gargalo é resolvido." size={72} hl={5} />
    <div style={{marginTop: 34, display: "flex", flexDirection: "column", gap: 18}}>
      {MUDANCAS.map(([a, b], i) => (
        <FadeUp key={a} delay={34 + i * 26} y={34}>
          <Sfx name="switch" delay={34 + i * 26 + 10} volume={0.35} />
          <div style={{background: "#FFFFFF10", border: "2px solid #FFFFFF1F", borderRadius: 30, padding: "22px 30px"}}>
            <div style={{fontSize: 26, color: "#FFFFFF77", textDecoration: "line-through", textDecorationColor: "#FFFFFF44"}}>{a}</div>
            <div style={{fontSize: 35, fontWeight: 600, color: C.white, marginTop: 6, lineHeight: 1.2}}>
              <span style={{color: C.orange}}>→ </span>
              {b}
            </div>
          </div>
        </FadeUp>
      ))}
    </div>
    <FadeUp delay={170} style={{marginTop: 22, fontSize: 25, color: "#FFFFFF80", lineHeight: 1.35}}>
      O ganho varia de operação para operação. Na primeira conversa, definimos o que faz sentido medir.
    </FadeUp>
  </Scene>
);

// ── 9 · CTA ──────────────────────────────────────────────────────────────
const Cta: React.FC = () => {
  const p = useEnter(70, 14);
  return (
    <Scene>
      <Sfx name="ding" delay={70} volume={0.45} />
      <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 40}}>
        <Words text="Qual gargalo da sua operação precisa ser resolvido primeiro?" size={92} hl={7} />
        <FadeUp delay={50} style={{fontSize: 34, color: "#FFFFFFB8", lineHeight: 1.35}}>
          Atendemos clientes no Brasil e na Europa.
        </FadeUp>
        <div style={{opacity: p, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: "left", background: C.orange, color: C.white, fontSize: 40, fontWeight: 700, padding: "30px 44px", borderRadius: 999, alignSelf: "flex-start"}}>
          WhatsApp (83) 9 8799-9393
        </div>
        <FadeUp delay={90} style={{fontSize: 34, fontWeight: 600, color: C.white, lineHeight: 1.5}}>
          horizonlabs.com.br<br />
          <span style={{color: C.orange}}>@horizonlabs.ia</span>
        </FadeUp>
      </div>
    </Scene>
  );
};

// ── Fecho de parte (Reels em série) ──────────────────────────────────────
const EndCard: React.FC<{next: string; part: number}> = ({next, part}) => {
  const p = useEnter(30, 14);
  return (
    <Scene>
      <Sfx name="ding" delay={30} volume={0.4} />
      <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 36}}>
        <FadeUp>
          <div style={{fontSize: 28, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: C.orange}}>Parte {part} de 3</div>
        </FadeUp>
        <Words text={next} size={96} delay={8} hl={3} />
        <div style={{opacity: p, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: "left", background: C.orange, color: C.white, fontSize: 38, fontWeight: 700, padding: "28px 44px", borderRadius: 999, alignSelf: "flex-start"}}>
          Siga @horizonlabs.ia
        </div>
      </div>
    </Scene>
  );
};

const T = 14;
const dur = (scenes: {d: number}[]) => scenes.reduce((a, s) => a + s.d, 0) - T * (scenes.length - 1);

const PARTE_1 = [
  {d: 160, node: <Hook />, name: "Gancho"},
  {d: 270, node: <Gargalos />, name: "Gargalos"},
  {d: 270, node: <Sinais />, name: "Sinais"},
  {d: 130, node: <EndCard part={1} next="Próxima parte: como resolvemos." />, name: "Fecho"},
];
const PARTE_2 = [
  {d: 330, node: <Metodo />, name: "Metodo"},
  {d: 270, node: <Frentes />, name: "Frentes"},
  {d: 270, node: <Resultado />, name: "Resultado"},
  {d: 130, node: <EndCard part={2} next="Próxima parte: projetos e soluções." />, name: "Fecho"},
];
const PARTE_3 = [
  {d: 180, node: <Portfolio />, name: "Portfolio"},
  {d: PROJETOS_D + 10, node: <Projetos />, name: "Projetos"},
  {d: 210, node: <Cta />, name: "CTA"},
];

export const PARTE_1_DURATION = dur(PARTE_1);
export const PARTE_2_DURATION = dur(PARTE_2);
export const PARTE_3_DURATION = dur(PARTE_3);
export const Parte1: React.FC = () => <Reel scenes={PARTE_1} t={T} total={PARTE_1_DURATION} />;
export const Parte2: React.FC = () => <Reel scenes={PARTE_2} t={T} total={PARTE_2_DURATION} />;
export const Parte3: React.FC = () => <Reel scenes={PARTE_3} t={T} total={PARTE_3_DURATION} />;
