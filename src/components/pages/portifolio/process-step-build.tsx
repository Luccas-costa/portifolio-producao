/* eslint-disable prettier/prettier */
"use client";

import React from "react";
import { Keyboard } from "@lucasmarkes/hairline/react";
import ProcessStage from "./process-stage";

export default function ProcessStepBuild() {
  return (
    <ProcessStage
      number="03"
      label="Desenvolvimento e inteligência artificial"
      title="Tecnologia de ponta a ponta."
      mutedTitle="IA com propósito."
      description="Conecto interfaces, APIs, bancos de dados e automações. Utilizo IA para acelerar a engenharia e também como parte do produto quando ela reduz trabalho manual e erros."
      deliverable="Funcionalidades integradas, testáveis e prontas para uso."
      points={[
        {
          title: "Construir",
          detail: "Front-end, back-end, banco de dados e regras do negócio.",
        },
        {
          title: "Integrar IA",
          detail:
            "Modelos e APIs para documentos, análises e automações úteis.",
        },
        {
          title: "Revisar continuamente",
          detail:
            "Código testado e decisões técnicas verificadas, com supervisão humana.",
        },
      ]}
      illustration={
        <Keyboard
          theme="dark"
          intensity={0.65}
          play
          label="Teclado interativo para representar desenvolvimento de software"
          className="w-full"
        />
      }
    />
  );
}
