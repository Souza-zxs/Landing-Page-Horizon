import React from "react";
import {Composition, Folder} from "remotion";
import {Parte1, Parte2, Parte3, PARTE_1_DURATION, PARTE_2_DURATION, PARTE_3_DURATION} from "./HorizonVideo";
import {Viral, VIRAL_DURATION} from "./Viral";
import {SolCat1, SolCat2, SolCat3, SOL_DURATIONS} from "./SolucoesVideo";

const size = {fps: 30, width: 1080, height: 1920} as const;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Viral-ComoFunciona" component={Viral} durationInFrames={VIRAL_DURATION} {...size} />
      <Folder name="Horizon">
        <Composition id="Horizon-1-Problema" component={Parte1} durationInFrames={PARTE_1_DURATION} {...size} />
        <Composition id="Horizon-2-Metodo" component={Parte2} durationInFrames={PARTE_2_DURATION} {...size} />
        <Composition id="Horizon-3-Projetos" component={Parte3} durationInFrames={PARTE_3_DURATION} {...size} />
      </Folder>
      <Folder name="Solucoes">
        <Composition id="Solucoes-1-Comercial" component={SolCat1} durationInFrames={SOL_DURATIONS[0]} {...size} />
        <Composition id="Solucoes-2-Atendimento" component={SolCat2} durationInFrames={SOL_DURATIONS[1]} {...size} />
        <Composition id="Solucoes-3-Operacao" component={SolCat3} durationInFrames={SOL_DURATIONS[2]} {...size} />
      </Folder>
    </>
  );
};
