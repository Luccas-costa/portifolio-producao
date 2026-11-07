/* eslint-disable prettier/prettier */
"use client";

import React from "react";
import { Terrain } from "@lucasmarkes/hairline/react";
import ProcessStage from "./process-stage";

export default function ProcessStepLaunch() {
  return (
    <ProcessStage
      number="04"
      label="Lançamento e evolução"
      title="Da homologação à produção."
      mutedTitle="Melhorias orientadas por dados."
      description="Antes de colocar a solução no ar, valido os cenários importantes. Depois acompanho o funcionamento real e continuo evoluindo o que traz resultado para a empresa."
      deliverable="Solução publicada, monitorada e em evolução."
      points={[
        {
          title: "Testar e publicar",
          detail: "Validação de fluxos, erros, desempenho e implantação.",
        },
        {
          title: "Acompanhar a operação",
          detail: "Diagnóstico de incidentes, suporte técnico e estabilidade.",
        },
        {
          title: "Medir e melhorar",
          detail: "Indicadores, redução de custos e evolução contínua.",
        },
      ]}
      illustration={
        <Terrain
          theme="dark"
          intensity={0.65}
          play
          label="Terreno de pilares interativos representando crescimento e evolução"
          className="w-full"
        />
      }
    />
  );
}
