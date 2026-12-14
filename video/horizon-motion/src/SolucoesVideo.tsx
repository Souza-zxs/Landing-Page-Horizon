import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {ChartColumn, FileText, Handshake, LayoutDashboard, MessageCircle, MessagesSquare, PhoneCall, Radar, Stethoscope, Users, type LucideIcon} from "lucide-react";
import {C, FadeUp, Pop, Reel, Scene, Sfx, Words, useEnter} from "./ui";
import data from "./solucoes.json";

// Conteúdo vem de src/data/solucoes.ts do site (gerado em solucoes.json), então
// segue a mesma regra: sem preços, métricas, clientes ou "em produção".
const ICONS: Record<string, LucideIcon> = {
  zyra: Users,
  "lead-intelligence": Radar,
  "conversation-intelligence": MessagesSquare,
  "proposal-engine": FileText,
  "ai-whatsapp-agent": MessageCircle,
  "ai-voice-agent": PhoneCall,
  "ai-clinic-secretary": Stethoscope,
  "ai-sdr": Handshake,
  "horizon-ops": LayoutDashboard,
  "business-intelligence": ChartColumn,
};
const CAT = Object.fromEntries(data.categorias.map((c) => [c.id, c]));

const Label: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{fontSize: 25, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: C.orange}}>{children}</div>
);

// ── Abertura por categoria ───────────────────────────────────────────────
const CatIntro: React.FC<{ci: number}> = ({ci}) => {
  const c = data.categorias[ci];
  const lista = data.solucoes.filter((x) => x.categoria === c.id);
  return (
    <Scene label={`Soluções · ${ci + 1} de 3`}>
      <Sfx name="ding" delay={50} volume={0.35} />
      <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 34}}>
        <FadeUp>
          <div style={{fontSize: 30, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: C.orange}}>0{c.indice} / 03</div>
        </FadeUp>
        <Words text={c.titulo} size={124} delay={4} hl={1} />
        <FadeUp delay={30} style={{fontSize: 38, lineHeight: 1.35, color: "#FFFFFFB8"}}>{c.chamada}</FadeUp>
        <div style={{display: "flex", flexWrap: "wrap", gap: 12}}>
          {lista.map((x, k) => {
            const Icon = ICONS[x.slug];
            return (
              <Pop key={x.slug} delay={50 + k * 10}>
                <div style={{display: "flex", alignItems: "center", gap: 12, background: "#FFFFFF12", border: "2px solid #FFFFFF22", borderRadius: 99, padding: "14px 24px 14px 16px", fontSize: 27, fontWeight: 600, color: C.white}}>
                  <Icon size={30} color={C.orange} />
                  {x.nome}
                </div>
              </Pop>
            );
          })}
        </div>
      </div>
    </Scene>
  );
};

// ── Produto (duas "páginas": entendimento → como entrega) ────────────────
const SWAP = 112;
const Produto: React.FC<{i: number}> = ({i}) => {
  const s = data.solucoes[i];
  const cat = CAT[s.categoria];
  const Icon = ICONS[s.slug];
  const frame = useCurrentFrame();
  const aOut = interpolate(frame, [SWAP - 10, SWAP + 2], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const bIn = interpolate(frame, [SWAP + 4, SWAP + 18], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const tile = useEnter(2, 12);
  const size = s.nome.length > 22 ? 70 : s.nome.length > 14 ? 84 : 112;
  return (
    <Scene label={`${String(i + 1).padStart(2, "0")} / ${data.solucoes.length}`}>
      <Sfx name="mouse-click" delay={6} volume={0.4} />
      <div style={{display: "flex", alignItems: "center", gap: 28}}>
        <div style={{width: 132, height: 132, borderRadius: 40, flexShrink: 0, background: `linear-gradient(135deg, ${C.orange}, #FF9640)`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${tile})`, boxShadow: "0 20px 50px -14px #FF6A00AA"}}>
          <Icon size={64} color="#fff" strokeWidth={2} />
        </div>
        <div>
          <FadeUp delay={4} style={{fontSize: 24, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#FFFFFF88"}}>{cat.titulo}</FadeUp>
          <FadeUp delay={8} y={30} style={{fontSize: size, fontWeight: 700, color: C.white, letterSpacing: "-0.04em", lineHeight: 1.02, marginTop: 8}}>
            {s.nome}
          </FadeUp>
        </div>
      </div>

      {/* Página A */}
      <div style={{position: "absolute", left: 72, right: 72, top: TOPC, opacity: aOut}}>
        <FadeUp delay={18} style={{fontSize: 40, lineHeight: 1.28, color: C.white, fontWeight: 500}}>{s.descricao}</FadeUp>
        <FadeUp delay={44} style={{marginTop: 38, background: "#FFFFFF10", border: "2px solid #FFFFFF1F", borderRadius: 32, padding: "30px 34px"}}>
          <Label>O problema</Label>
          <div style={{fontSize: 35, lineHeight: 1.3, color: C.white, marginTop: 12}}>{s.problema}</div>
        </FadeUp>
        <FadeUp delay={70} style={{marginTop: 34}}>
          <Label>Visão geral</Label>
          <div style={{fontSize: 32, lineHeight: 1.35, color: "#FFFFFFC4", marginTop: 12}}>{s.visaoGeral}</div>
        </FadeUp>
      </div>

      {/* Página B */}
      <div style={{position: "absolute", left: 72, right: 72, top: TOPC, opacity: bIn}}>
        <Sfx name="whoosh" delay={SWAP + 2} volume={0.25} />
        <Label>Onde aplicamos</Label>
        <div style={{marginTop: 10, display: "flex", flexDirection: "column", gap: 10}}>
          {s.aplicacoes.map((a, k) => (
            <FadeUp key={a} delay={SWAP + 10 + k * 8} y={24}>
              <div style={{fontSize: 30, lineHeight: 1.28, color: C.white, display: "flex", gap: 16}}>
                <span style={{color: C.orange}}>■</span>
                {a}
              </div>
            </FadeUp>
          ))}
        </div>
        <div style={{marginTop: 30}}>
          <Label>O que muda</Label>
          <div style={{marginTop: 12, display: "flex", flexDirection: "column", gap: 12}}>
            {s.beneficios.map((b, k) => (
              <Pop key={b} delay={SWAP + 38 + k * 12}>
                <Sfx name="switch" delay={SWAP + 38 + k * 12} volume={0.3} />
                <div style={{background: C.white, color: C.navy, borderRadius: 24, padding: "18px 26px", fontSize: 30, fontWeight: 600, lineHeight: 1.22}}>{b}</div>
              </Pop>
            ))}
          </div>
        </div>
        <div style={{marginTop: 30}}>
          <Label>Como funciona</Label>
          <div style={{marginTop: 12, display: "flex", gap: 14}}>
            {s.comoFunciona.map((c, k) => (
              <FadeUp key={c.titulo} delay={SWAP + 76 + k * 10} y={20} style={{flex: 1}}>
                <div style={{borderTop: `4px solid ${C.orange}`, paddingTop: 12, fontSize: 25, lineHeight: 1.25, color: "#FFFFFFD0", fontWeight: 500}}>
                  <span style={{color: C.orange, fontWeight: 700}}>{k + 1}. </span>
                  {c.titulo}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  );
};
const TOPC = 560;

// ── Fecho ────────────────────────────────────────────────────────────────
const Outro: React.FC = () => {
  const p = useEnter(60, 14);
  return (
    <Scene>
      <Sfx name="ding" delay={60} volume={0.45} />
      <div style={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 40}}>
        <Words text="Vamos conversar sobre a solução certa para a sua operação." size={88} hl={6} />
        <div style={{opacity: p, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: "left", background: C.orange, color: C.white, fontSize: 38, fontWeight: 700, padding: "30px 44px", borderRadius: 999, alignSelf: "flex-start"}}>
          WhatsApp (83) 9 8799-9393
        </div>
        <FadeUp delay={84} style={{fontSize: 34, fontWeight: 600, color: C.white, lineHeight: 1.5}}>
          horizonlabs.com.br/solucoes<br />
          <span style={{color: C.orange}}>@horizonlabs.ia</span>
        </FadeUp>
      </div>
    </Scene>
  );
};

const T = 12;
const serie = (ci: number) => {
  const idx = data.solucoes.map((x, i) => [x, i] as const).filter(([x]) => x.categoria === data.categorias[ci].id);
  return [
    {d: 170, node: <CatIntro ci={ci} />, name: "Abertura"},
    ...idx.map(([x, i]) => ({d: 225, node: <Produto i={i} />, name: x.nome})),
    {d: 180, node: <Outro />, name: "Fecho"},
  ];
};
const dur = (sc: {d: number}[]) => sc.reduce((a, s) => a + s.d, 0) - T * (sc.length - 1);
const S0 = serie(0);
const S1 = serie(1);
const S2 = serie(2);
export const SOL_DURATIONS = [dur(S0), dur(S1), dur(S2)];
export const SolCat1: React.FC = () => <Reel scenes={S0} t={T} total={SOL_DURATIONS[0]} />;
export const SolCat2: React.FC = () => <Reel scenes={S1} t={T} total={SOL_DURATIONS[1]} />;
export const SolCat3: React.FC = () => <Reel scenes={S2} t={T} total={SOL_DURATIONS[2]} />;
