import React from "react";
import {AbsoluteFill, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {Audio} from "@remotion/media";
import {loadFont} from "@remotion/google-fonts/Inter";
import {TransitionSeries, linearTiming, type TransitionPresentation} from "@remotion/transitions";
import {fade} from "@remotion/transitions/fade";
import {slide} from "@remotion/transitions/slide";
import {wipe} from "@remotion/transitions/wipe";
import {flip} from "@remotion/transitions/flip";

const {fontFamily} = loadFont("normal", {weights: ["400", "500", "600", "700"]});

export const C = {navy: "#0A1F44", deep: "#050D1F", orange: "#FF6A00", white: "#FFFFFF", paper: "#F4F6FA"};
export const FONT = fontFamily;
export const W = 1080;
export const H = 1920;
// Zona segura do Reels: o app cobre o topo e, principalmente, a base (legenda, botões).
export const SIDE = 72;
export const TOP = 250;
export const BOTTOM = 420;

export const sfx = (n: string) => staticFile(`sfx/${n}.wav`);

export const useEnter = (delay = 0, damping = 200) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping}});
};

// Efeito sonoro disparado `delay` frames depois do início da cena.
export const Sfx: React.FC<{name: string; delay?: number; volume?: number}> = ({name, delay = 0, volume = 0.5}) => (
  <Sequence from={delay} layout="none">
    <Audio src={sfx(name)} volume={volume} />
  </Sequence>
);

export const FadeUp: React.FC<{delay?: number; y?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({delay = 0, y = 50, style, children}) => {
  const p = useEnter(delay);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * y}px)`, ...style}}>{children}</div>;
};

export const Pop: React.FC<{delay?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({delay = 0, style, children}) => {
  const p = useEnter(delay, 12);
  return <div style={{opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p})`, ...style}}>{children}</div>;
};

export const Orange: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: C.orange}}>{children}</span>;

// Texto que entra palavra por palavra. `hl` = índice a partir do qual vira laranja.
export const Words: React.FC<{text: string; delay?: number; size: number; hl?: number; color?: string; weight?: number; step?: number; lh?: number}> = ({
  text,
  delay = 0,
  size,
  hl = 9999,
  color = C.white,
  weight = 600,
  step = 4,
  lh = 1.08,
}) => {
  const words = text.split(" ");
  return (
    <div style={{fontSize: size, fontWeight: weight, lineHeight: lh, letterSpacing: "-0.035em", color, display: "flex", flexWrap: "wrap", columnGap: size * 0.26}}>
      {words.map((w, i) => (
        <Word key={i} delay={delay + i * step} orange={i >= hl}>
          {w}
        </Word>
      ))}
    </div>
  );
};
const Word: React.FC<{delay: number; orange: boolean; children: React.ReactNode}> = ({delay, orange, children}) => {
  const p = useEnter(delay, 18);
  return (
    <span style={{display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * 60}px)`, color: orange ? C.orange : undefined}}>{children}</span>
  );
};

export const Logo: React.FC<{size?: number; dark?: boolean}> = ({size = 56, dark}) => (
  <div style={{display: "flex", alignItems: "center", gap: 14}}>
    <Img src={staticFile(dark ? "icon.png" : "icon-dark.png")} style={{width: size, height: size, objectFit: "contain"}} />
    <span style={{fontSize: size * 0.55, fontWeight: 600, color: dark ? C.navy : C.white, letterSpacing: "-0.02em"}}>Horizon</span>
  </div>
);

// Fundo animado: grade que desliza + brilhos laranja/azul. Compartilhado por todas as cenas.
export const Scene: React.FC<{light?: boolean; label?: string; children: React.ReactNode}> = ({light, label, children}) => {
  const frame = useCurrentFrame();
  const drift = frame * 0.6;
  const line = light ? "#0A1F4410" : "#FFFFFF0D";
  return (
    <AbsoluteFill style={{background: light ? C.paper : C.navy, fontFamily: FONT, overflow: "hidden"}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${line} 2px, transparent 2px), linear-gradient(90deg, ${line} 2px, transparent 2px)`,
          backgroundSize: "120px 120px",
          backgroundPosition: `0 ${drift}px`,
          maskImage: "linear-gradient(180deg, transparent, #000 25%, #000 70%, transparent)",
        }}
      />
      <div style={{position: "absolute", width: 1100, height: 1100, right: -450 + Math.sin(frame / 40) * 40, top: -300, background: `radial-gradient(circle, ${C.orange}${light ? "26" : "45"} 0%, transparent 62%)`}} />
      <div style={{position: "absolute", width: 1000, height: 1000, left: -480, bottom: -250 + Math.cos(frame / 50) * 40, background: `radial-gradient(circle, ${light ? "#0A1F4414" : "#1B3A7A66"} 0%, transparent 62%)`}} />
      <div style={{position: "absolute", left: SIDE, right: SIDE, top: 120, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        <Logo size={52} dark={light} />
        {label ? (
          <div style={{fontSize: 26, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: light ? "#0A1F4499" : "#FFFFFF88"}}>{label}</div>
        ) : null}
      </div>
      <AbsoluteFill style={{padding: `${TOP}px ${SIDE}px ${BOTTOM}px`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// Barra de progresso fina no topo + música + whoosh em cada corte.
export const Reel: React.FC<{
  scenes: {d: number; node: React.ReactNode; name: string}[];
  t: number;
  total: number;
  music?: number;
}> = ({scenes, t, total, music = 0.32}) => {
  const frame = useCurrentFrame();
  const presentations: TransitionPresentation<any>[] = [slide({direction: "from-bottom"}), wipe({direction: "from-left"}), slide({direction: "from-right"}), fade(), flip({direction: "from-right"}), slide({direction: "from-top"})];
  const starts: number[] = [];
  let acc = 0;
  scenes.forEach((s, i) => {
    starts.push(acc);
    acc += s.d - (i < scenes.length - 1 ? t : 0);
  });
  return (
    <AbsoluteFill style={{background: C.navy}}>
      <TransitionSeries>
        {scenes.flatMap((s, i) => {
          const out: React.ReactElement[] = [
            <TransitionSeries.Sequence key={`s${i}`} name={s.name} durationInFrames={s.d}>
              {s.node}
            </TransitionSeries.Sequence>,
          ];
          if (i < scenes.length - 1) {
            out.push(<TransitionSeries.Transition key={`t${i}`} presentation={presentations[i % presentations.length]} timing={linearTiming({durationInFrames: t})} />);
          }
          return out;
        })}
      </TransitionSeries>
      <Audio src={staticFile("sfx/bed.mp3")} volume={(f) => music * interpolate(f, [total - 60, total], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})} />
      {starts.slice(1).map((s, i) => (
        <Sequence key={i} from={s - 2} layout="none">
          <Audio src={sfx(i % 3 === 1 ? "whip" : "whoosh")} volume={0.55} />
        </Sequence>
      ))}
      <div style={{position: "absolute", left: 0, top: 0, height: 8, width: `${(frame / total) * 100}%`, background: C.orange, boxShadow: "0 0 24px #FF6A00"}} />
    </AbsoluteFill>
  );
};
