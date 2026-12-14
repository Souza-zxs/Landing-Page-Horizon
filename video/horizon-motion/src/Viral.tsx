import React, {createContext, useContext} from "react";
import {AbsoluteFill, Easing, interpolate, random, Sequence, spring, staticFile, useCurrentFrame} from "remotion";
import {Audio} from "@remotion/media";
import {loadFont as loadInter} from "@remotion/google-fonts/Inter";
import {loadFont as loadAnton} from "@remotion/google-fonts/Anton";
import {C, Logo, Sfx} from "./ui";
import data from "./solucoes.json";

// Estilo do vídeo modelo: fundo chapado (vermelho / creme / preto), letra condensada
// plana, cortes secos, palavras que entram em sequência com blur de movimento,
// glitch em faixas, letra que se estica, "?" que cai girando e push-in lento.
const inter = loadInter("normal", {weights: ["600", "800", "900"]}).fontFamily;
const anton = loadAnton("normal", {weights: ["400"]}).fontFamily;

const RED = "#E8101B";
const BLACK = "#060608";
const CREAM = "#F2F0DA";
const SIDE = 72;
const SIDE_C = 96; // margem do conteúdo (sobra para o push-in de 4%)
const AVAIL = 1080 - SIDE_C * 2;
// largura útil já descontando o push-in de 4% e a margem do app
const FIT = Math.floor(AVAIL * 0.97);
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const fgOf = (bg: string) => (bg === CREAM ? BLACK : bg === RED ? CREAM : "#FFFFFF");
const accOf = (bg: string) => (bg === RED ? BLACK : RED);

const Dur = createContext(30);

type Kind = "left" | "right" | "zoom" | "up" | "pop" | "drop" | "glitch";
type Item = {
  t: string;
  at?: number; // frame (dentro da cena) em que a palavra entra
  k?: Kind;
  s?: number; // tamanho da fonte
  acc?: boolean;
  small?: boolean; // conector pequeno
  x?: string; // letra que se estica depois da palavra (DOIDOOOO)
  a?: "flex-start" | "center" | "flex-end";
  crop?: boolean; // (desativado: tudo dentro da zona segura)
  d?: boolean; // estica para baixo
};
type Line = Item | Item[];

// ── Uma palavra, com a entrada escolhida ────────────────────────────────
const Txt: React.FC<{it: Item; bg: string; gOut?: boolean}> = ({it, bg, gOut}) => {
  const frame = useCurrentFrame();
  const dur = useContext(Dur);
  const k = frame - (it.at ?? 0);
  const kind = it.k ?? "left";
  const text = it.small ? it.t : it.t.toUpperCase();
  const extra = it.x ? Math.min(11, Math.max(0, Math.floor(k * 1.4))) : 0;
  const shown = text + (it.x ? it.x.repeat(extra) : "");
  const fullLen = text.length + (it.x ? 11 : 0);
  const avail = FIT;
  const fs = it.s ?? (it.small ? 64 : Math.min(400, Math.floor(avail / (Math.max(fullLen, 3) * 0.49))));
  const sx = it.x ? Math.min(1, FIT / (shown.length * 0.49 * fs)) : 1;
  const color = it.acc ? accOf(bg) : fgOf(bg);

  const base: React.CSSProperties = it.small
    ? {fontFamily: inter, fontWeight: 900, fontSize: fs, letterSpacing: "-0.01em", lineHeight: 1.1, whiteSpace: "nowrap"}
    : {fontFamily: anton, fontSize: fs, lineHeight: 0.95, letterSpacing: "0.005em", whiteSpace: "nowrap"};

  if (k < 0) return <div style={{...base, visibility: "hidden"}}>{text}</div>;

  const e = interpolate(k, [0, 6], [0, 1], {...clamp, easing: Easing.out(Easing.exp)});
  let tx = 0;
  let ty = 0;
  let sc = 1;
  let bl = 0;
  let rot = 0;
  let op = 1;
  let trail = 0;
  if (kind === "left") {
    tx = -(1 - e) * 820;
    bl = (1 - e) * 26;
    trail = -1;
  } else if (kind === "right") {
    tx = (1 - e) * 820;
    bl = (1 - e) * 26;
    trail = 1;
  } else if (kind === "zoom") {
    sc = 1 + (1 - e) * 2.4;
    bl = (1 - e) * 18;
    op = Math.min(1, k / 2);
  } else if (kind === "up") {
    ty = (1 - e) * 220;
    bl = (1 - e) * 14;
    op = Math.min(1, k / 2);
  } else if (kind === "pop") {
    sc = spring({frame: k, fps: 30, config: {damping: 9, stiffness: 220}});
  } else if (kind === "drop") {
    const sp = spring({frame: k, fps: 30, config: {damping: 8, stiffness: 150}});
    ty = (1 - sp) * -1100;
    rot = (1 - sp) * 70 - 8;
  } else if (kind === "glitch") {
    op = k < 2 ? 0.7 : 1;
  }
  if (it.x) bl = Math.max(bl, Math.max(0, 10 - k) * 0.9);
  const sy = it.d ? 1 + 1.4 * interpolate(k, [8, 20], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 1;
  if (it.d && k > 8 && k < 22) bl = Math.max(bl, 5);

  const gIn = kind === "glitch" && k < 8;
  const gOutNow = !!gOut && frame >= dur - 4;
  const amp = gIn ? 150 * (1 - k / 8) : gOutNow ? 100 : 0;
  const g = gIn || gOutNow ? 10 : 0;
  const shadow = [g ? `${-g}px 0 0 #00E5FF99, ${g}px 0 0 #FF2A3AAA` : "", bg === BLACK ? "0 0 36px #FFFFFF2E" : ""].filter(Boolean).join(", ");
  const core = (
    <span style={{...base, color, display: "inline-block", textShadow: shadow || undefined, transform: sx < 1 || sy > 1 ? `scaleX(${sx}) scaleY(${sy})` : undefined, transformOrigin: "left top"}}>{shown}</span>
  );

  return (
    <div
      style={{
        position: "relative",
        opacity: op,
        transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${sc})`,
        filter: bl > 0.3 ? `blur(${bl}px)` : undefined,
        height: it.d ? fs * 0.95 * 2.4 : undefined,
      }}
    >
      {trail !== 0 && e < 1
        ? [1, 2, 3].map((i) => (
            <div key={i} aria-hidden style={{position: "absolute", left: 0, top: 0, opacity: 0.4 * (1 - e) / i, transform: `translateX(${trail * -i * 70 * (1 - e)}px)`}}>
              {core}
            </div>
          ))
        : null}
      {amp > 0 ? (
        <div style={{display: "grid"}}>
          {Array.from({length: 6}, (_, b) => (
            <div key={b} style={{gridArea: "1 / 1", clipPath: `inset(${b === 0 ? -40 : (b * 100) / 6}% -50% ${b === 5 ? -40 : 100 - ((b + 1) * 100) / 6}% -50%)`, transform: `translateX(${(random(`${it.t}-${b}-${frame}`) - 0.5) * 2 * amp}px)`}}>
              {core}
            </div>
          ))}
        </div>
      ) : (
        core
      )}
      {it.at && !it.small && kind !== "glitch" && k === 0 ? <Sfx name="mouse-click" volume={0.25} /> : null}
    </div>
  );
};

// ── Cena: fundo chapado, push-in lento, tremor na entrada, borrão na saída ─
type Beat = {h: number; bg: string; sound?: string; vol?: number; flash?: boolean; gOut?: boolean; lines?: Line[]; render?: (bg: string) => React.ReactNode};

const Scene: React.FC<{b: Beat; d: number}> = ({b, d}) => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, d], [1, 1.04], clamp);
  const shake = frame < 4 ? (random(`sh${frame}${b.bg}`) - 0.5) * 16 : 0;
  const out = interpolate(frame, [d - 3, d], [0, 1], clamp);
  const flash = interpolate(frame, [0, 3], [0.85, 0], clamp);
  return (
    <Dur.Provider value={d}>
      <AbsoluteFill style={{background: b.bg}}>
        <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, transparent 55%, ${b.bg === CREAM ? "#00000018" : "#00000055"} 100%)`}} />
        <AbsoluteFill
          style={{
            padding: `300px ${SIDE_C}px 440px`,
            justifyContent: "center",
            transform: `translateX(${shake}px) scale(${push}) scaleX(${1 + out * 0.08})`,
            filter: out > 0 ? `blur(${out * 10}px)` : undefined,
          }}
        >
          {b.render ? (
            b.render(b.bg)
          ) : (
            <div style={{display: "flex", flexDirection: "column", gap: 4}}>
              {(b.lines ?? []).map((ln, i) => {
                const items = Array.isArray(ln) ? ln : [ln];
                return (
                  <div key={i} style={{display: "flex", alignItems: "baseline", gap: 18, justifyContent: items[0].a ?? "flex-start"}}>
                    {items.map((it, j) => (
                      <Txt key={j} it={it} bg={b.bg} gOut={b.gOut} />
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </AbsoluteFill>
        <Sfx name={b.sound ?? "whoosh"} volume={b.vol ?? 0.4} />
        {b.flash ? <AbsoluteFill style={{background: b.bg === CREAM ? "#fff" : CREAM, opacity: flash, pointerEvents: "none"}} /> : null}
      </AbsoluteFill>
    </Dur.Provider>
  );
};

const S = (h: number, bg: string, lines: Line[], o: Partial<Beat> = {}): Beat => ({h, bg, lines, ...o});

// ── Cenas customizadas ───────────────────────────────────────────────────
const Cube: React.FC<{bg: string}> = ({bg}) => {
  const frame = useCurrentFrame();
  const p = spring({frame, fps: 30, config: {damping: 11, stiffness: 160}});
  return (
    <div>
      <div style={{height: 420, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 50}}>
        <div style={{width: 300, height: 300, background: RED, transform: `scale(${p}) rotate(${frame * 5}deg)`, boxShadow: `0 0 140px ${RED}`}} />
      </div>
      <Txt it={{t: "o gargalo", k: "glitch", at: 4, acc: true}} bg={bg} gOut />
    </div>
  );
};

const Counter: React.FC<{bg: string}> = ({bg}) => {
  const frame = useCurrentFrame();
  const n = Math.round(interpolate(frame, [3, 24], [0, data.solucoes.length], {...clamp, easing: Easing.out(Easing.cubic)}));
  return (
    <div>
      <div style={{fontFamily: anton, fontSize: 560, lineHeight: 0.85, marginBottom: 36, color: RED, fontVariantNumeric: "tabular-nums", filter: frame < 24 ? "blur(3px)" : undefined}}>{String(n).padStart(2, "0")}</div>
      <Txt it={{t: "soluções prontas", at: 6, k: "left"}} bg={bg} />
      <div style={{marginTop: 24, fontFamily: inter, fontWeight: 800, fontSize: 36, color: "#fff", opacity: 0.75, letterSpacing: "0.04em"}}>para clínicas, agências e operações comerciais</div>
    </div>
  );
};

// 8M — número informado pelo usuário
const Stat: React.FC<{bg: string}> = ({bg}) => {
  const frame = useCurrentFrame();
  const n = Math.round(interpolate(frame, [2, 20], [0, 8], {...clamp, easing: Easing.out(Easing.cubic)}));
  const m = spring({frame: frame - 20, fps: 30, config: {damping: 14, stiffness: 260, overshootClamping: true}});
  const shake = frame >= 20 && frame < 27 ? (random(`st${frame}`) - 0.5) * 26 : 0;
  return (
    <div>
      <Txt it={{t: "e já geramos", small: true, k: "up"}} bg={bg} />
      <div style={{display: "flex", alignItems: "flex-end", fontFamily: anton, fontSize: 600, lineHeight: 0.9, marginTop: 50, color: RED, textShadow: "0 0 60px #E8101B66", transform: `translateX(${shake}px)`}}>
        <span style={{filter: frame < 20 ? "blur(4px)" : undefined}}>{n}</span>
        <span style={{display: "inline-block", transform: `scale(${m})`, transformOrigin: "left bottom"}}>M</span>
      </div>
    </div>
  );
};

const Comment: React.FC<{bg: string}> = ({bg}) => {
  const frame = useCurrentFrame();
  const word = "GARGALO";
  const n = Math.min(word.length, Math.max(0, Math.floor((frame - 22) / 3)));
  const sent = frame > 22 + word.length * 3 + 14;
  const p = spring({frame, fps: 30, config: {damping: 16}});
  return (
    <div>
      <Txt it={{t: "comenta", small: true, k: "up"}} bg={bg} />
      <Txt it={{t: "gargalo", k: "zoom", at: 3, acc: true, s: 330}} bg={bg} />
      <div style={{marginTop: 56, opacity: p, transform: `translateY(${(1 - p) * 50}px)`, background: "#fff", padding: "34px 40px", display: "flex", alignItems: "center", justifyContent: "space-between"}}>
        <div style={{fontFamily: inter, fontSize: 50, fontWeight: 800, color: n ? BLACK : "#9AA3B2"}}>
          {n ? word.slice(0, n) : "Adicione um comentário…"}
          {!sent && n > 0 && Math.floor(frame / 8) % 2 === 0 ? <span style={{color: RED}}>|</span> : null}
        </div>
        <div style={{fontFamily: inter, fontSize: 40, fontWeight: 900, color: sent ? RED : "#C9CED8"}}>ENVIAR</div>
      </div>
      {sent ? <Sfx name="ding" volume={0.5} /> : null}
    </div>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const e = interpolate(frame, [0, 8], [0, 1], {...clamp, easing: Easing.out(Easing.exp)});
  return (
    <div style={{display: "flex", flexDirection: "column", gap: 36, opacity: e, transform: `scale(${1.2 - 0.2 * e})`, filter: e < 1 ? `blur(${(1 - e) * 14}px)` : undefined}}>
      <Logo size={140} dark />
      <div style={{fontFamily: anton, fontSize: 150, lineHeight: 0.95, color: C.navy, textTransform: "uppercase"}}>
        tecnologia<br />que orquestra<br />resultados
      </div>
      <div style={{fontFamily: inter, fontSize: 44, fontWeight: 900, color: C.navy, lineHeight: 1.5}}>
        @horizonlabs.ia<br />
        <span style={{fontWeight: 600}}>horizonlabs.com.br</span>
      </div>
    </div>
  );
};

// ── Roteiro: cada cena dura múltiplos de 0,5 s (120 bpm da trilha) ───────
export const BEATS: Beat[] = [
  S(2, BLACK, [{t: "sua empresa", small: true, k: "left"}, {t: "NÃO", k: "glitch", at: 3, s: 460}], {sound: "whip", vol: 0.5, gOut: true}),
  S(2, RED, [{t: "precisa de", small: true, k: "left"}, {t: "MAIS", d: true, at: 3, k: "zoom", s: 380}], {flash: true}),
  S(2, CREAM, [{t: "tecnologia.", acc: true, k: "right"}], {sound: "whip", vol: 0.5, flash: true}),
  S(2, BLACK, [{t: "precisa de uma", small: true, k: "up"}, {t: "OPERAÇÃO", acc: true, k: "glitch", at: 3}], {gOut: true}),
  S(3, RED, [{t: "que", small: true, k: "left"}, {t: "FUNCIONE", k: "left", at: 3}, {t: "MELHOR.", k: "zoom", at: 11, crop: true}], {sound: "ding", vol: 0.55, flash: true}),

  S(1, CREAM, [{t: "PLANILHA.", acc: true, k: "zoom"}], {sound: "mouse-click", vol: 0.5, flash: true}),
  S(1, BLACK, [{t: "MENSAGEM.", k: "glitch"}], {sound: "mouse-click", vol: 0.5}),
  S(1, RED, [{t: "RETRABALHO.", k: "right"}], {sound: "mouse-click", vol: 0.5}),
  S(1, BLACK, [{t: "SISTEMA", k: "left"}, {t: "SOLTO.", acc: true, k: "right", at: 5, a: "flex-end"}], {sound: "mouse-click", vol: 0.5, gOut: true}),

  {h: 3, bg: BLACK, sound: "whip", vol: 0.5, render: (bg) => <Cube bg={bg} />},
  S(3, CREAM, [{t: "quase nunca está", small: true, k: "left"}, [{t: "ONDE", k: "right", at: 4, s: 290}, {t: "?", k: "drop", at: 12, acc: true, s: 290}]], {flash: true}),
  S(3, RED, [{t: "VOCÊ", k: "left", a: "flex-start"}, {t: "ACHA.", k: "zoom", at: 6, a: "flex-end", crop: true}], {sound: "ding", vol: 0.55}),

  S(2, BLACK, [{t: "então a gente começa pelo", small: true, k: "left"}, {t: "MÉTODO", acc: true, k: "glitch", at: 3}], {gOut: true}),
  S(1, RED, [{t: "etapa 1", small: true, k: "left"}, {t: "PROBLEMA.", k: "right"}], {sound: "switch", vol: 0.5}),
  S(1, CREAM, [{t: "etapa 2", small: true, k: "left"}, {t: "PROCESSO.", acc: true, k: "left"}], {sound: "switch", vol: 0.5, flash: true}),
  S(1, BLACK, [{t: "etapa 3", small: true, k: "left"}, {t: "TECNOLOGIA.", k: "zoom"}], {sound: "switch", vol: 0.5}),
  S(1, RED, [{t: "etapa 4", small: true, k: "left"}, {t: "SOLUÇÃO.", k: "right"}], {sound: "switch", vol: 0.5}),
  S(1.5, CREAM, [{t: "etapa 5", small: true, k: "left"}, {t: "RESULTADO.", acc: true, k: "zoom"}], {sound: "ding", vol: 0.5, flash: true}),

  S(4, BLACK, [{t: "tecnologia entra no", small: true, k: "up"}, {t: "MEIO,", acc: true, k: "zoom", at: 5}, {t: "não no começo.", small: true, s: 54, k: "right", at: 22, a: "flex-end"}], {gOut: true}),

  S(1, RED, [{t: "AUTOMAÇÃO.", k: "right"}], {sound: "mouse-click", vol: 0.5}),
  S(1, CREAM, [{t: "SISTEMAS.", acc: true, k: "left"}], {sound: "mouse-click", vol: 0.5, flash: true}),
  S(1, BLACK, [{t: "INTEGRAÇÕES.", k: "glitch"}], {sound: "mouse-click", vol: 0.5}),
  S(1, RED, [{t: "DADOS.", k: "zoom"}], {sound: "mouse-click", vol: 0.5}),

  S(2, CREAM, [{t: "e o que", small: true, k: "left"}, [{t: "MUDA", k: "right", at: 3, s: 310}, {t: "?", k: "drop", at: 11, acc: true, s: 310}]], {flash: true}),
  S(2, BLACK, [{t: "MENOS", k: "left"}, {t: "RETRABALHO.", acc: true, k: "right", at: 6}], {sound: "whip", vol: 0.5, gOut: true}),
  S(2, RED, [{t: "informação", small: true, k: "left"}, {t: "UMA VEZ.", k: "zoom", at: 3}], {flash: true}),
  S(2, BLACK, [{t: "decisão com", small: true, k: "up"}, {t: "DADOS.", acc: true, k: "glitch", at: 3}], {sound: "ding", vol: 0.55, gOut: true}),

  {h: 3, bg: BLACK, sound: "whip", vol: 0.5, render: (bg) => <Counter bg={bg} />},

  // 8M no lugar dos projetos
  {h: 3, bg: BLACK, sound: "whip", vol: 0.55, render: (bg) => <Stat bg={bg} />},
  S(3, CREAM, [{t: "de", small: true, k: "left"}, {t: "RESULTADO", k: "right", at: 3}, {t: "GERADO.", acc: true, k: "zoom", at: 11, a: "flex-end"}], {sound: "ding", vol: 0.55, flash: true}),
  S(3, RED, [{t: "clientes no brasil e na", small: true, k: "left"}, {t: "EUROPA.", k: "zoom", at: 4, crop: true}], {sound: "ding", vol: 0.55}),

  S(4, BLACK, [{t: "qual gargalo trava a sua", small: true, k: "left"}, [{t: "OPERAÇÃO", k: "glitch", at: 4, s: 175}, {t: "?", k: "drop", at: 14, acc: true, s: 175}]], {gOut: true}),
  {h: 5, bg: BLACK, sound: "whoosh", render: (bg) => <Comment bg={bg} />},
  {h: 4, bg: C.orange, sound: "ding", vol: 0.45, flash: true, render: () => <EndCard />},
];

const f = (h: number) => Math.round(h * 15);
export const VIRAL_DURATION = BEATS.reduce((a, b) => a + f(b.h), 0);

export const Viral: React.FC<{voice?: string}> = ({voice}) => {
  const frame = useCurrentFrame();
  let from = 0;
  return (
    <AbsoluteFill style={{background: BLACK}}>
      {BEATS.map((b, i) => {
        const el = (
          <Sequence key={i} from={from} durationInFrames={f(b.h)} name={`${i + 1}`}>
            <Scene b={b} d={f(b.h)} />
          </Sequence>
        );
        from += f(b.h);
        return el;
      })}
      <Audio src={staticFile("sfx/bed.mp3")} volume={(fr) => 0.42 * interpolate(fr, [VIRAL_DURATION - 45, VIRAL_DURATION], [1, 0], clamp)} />
      {voice ? <Audio src={staticFile(voice)} volume={1} /> : null}
      <div style={{position: "absolute", left: SIDE, top: 100, opacity: frame > VIRAL_DURATION - f(4) - 2 ? 0 : 0.95, mixBlendMode: "difference", fontFamily: inter}}>
        <Logo size={46} dark={false} />
      </div>
      <div style={{position: "absolute", left: 0, top: 0, height: 8, width: `${(frame / VIRAL_DURATION) * 100}%`, background: RED}} />
    </AbsoluteFill>
  );
};
