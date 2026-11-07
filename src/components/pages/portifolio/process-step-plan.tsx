/* eslint-disable prettier/prettier */
"use client";

import React from "react";
import { Rebuild } from "@lucasmarkes/hairline/react";
import ProcessStage from "./process-stage";

export default function ProcessStepPlan() {
  return (
    <ProcessStage
      number="02"
      label="Arquitetura e planejamento"
      title="Uma direção clara."
      mutedTitle="Antes de escrever código."
      description="Com o diagnóstico em mãos, defino uma arquitetura que respeita o negócio, suas integrações e os dados que o software precisa tratar."
      deliverable="Mapa técnico, prioridades e protótipo para validação."
      points={[
        {
          title: "Estruturar a solução",
          detail: "Fluxos, regras de negócio, integrações e modelo de dados.",
        },
        {
          title: "Escolher as tecnologias",
          detail:
            "Uma stack adequada ao problema, sem complexidade desnecessária.",
        },
        {
          title: "Validar a proposta",
          detail: "Prototipagem e ajustes antes da implementação em escala.",
        },
      ]}
      illustration={
        <Rebuild
          theme="dark"
          intensity={0.65}
          play
          label="Dependências e módulos conectados em uma arquitetura"
          className="w-full"
        />
      }
    />
  );
}
