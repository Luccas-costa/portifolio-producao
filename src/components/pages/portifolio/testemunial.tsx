/* eslint-disable prettier/prettier */
"use client";
import React, { useState } from "react";

const COLORS = ["#F59794", "#F2B880", "#F2E394", "#C1E1C1", "#F2B5D4"];
export default function Testemunials() {
  const [color, setColor] = useState("#F59794");
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => {
        setColor(COLORS[Math.floor(Math.random() * COLORS.length)]);
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex w-full min-w-0 flex-col items-center justify-center border border-black/10 text-[#1b1b1b] transition-all duration-300 md:flex-row"
      style={{
        borderColor: hovered ? color : undefined,
        backgroundColor: hovered ? `${color}25` : undefined,
      }}
    >
      <div className="hidden group-hover:block">
        <CardAnimation
          color={color}
          className="left-1/2 top-[-25px] translate-x-[-50%]"
          text="2"
          position="bottom-[-4px]"
        />
        <CardAnimation
          color={color}
          className="bottom-[-25px] left-1/2 translate-x-[-50%]"
          text="-2"
          position="top-[-4px]"
        />
        <CardAnimation
          color={color}
          className="left-[-8px] top-[-25px]"
          text="1"
          position="bottom-[-4px]"
        />
        <CardAnimation
          color={color}
          className="bottom-[-25px] left-[-8px]"
          text="-3"
          position="top-[-4px]"
        />
        <CardAnimation
          color={color}
          className="right-[-8px] top-[-25px]"
          text="-3"
          position="bottom-[-4px]"
        />
        <CardAnimation
          color={color}
          className="bottom-[-25px] right-[-8px]"
          text="1"
          position="top-[-4px]"
        />
      </div>
      <div className="flex w-full flex-col items-center gap-3 px-4 py-7 text-center sm:gap-5 sm:px-6 sm:py-10 md:w-1/2 md:px-12 md:py-16">
        <div className="text-sm uppercase tracking-widest text-black/35">
          LaudyCardio / Tempo
        </div>
        <div className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
          15 → 3 min
        </div>
        <div className="max-w-[340px] text-black/60">
          IA apoiando a leitura de ECG e a elaboração de laudos, com menos
          etapas manuais.
        </div>
      </div>
      <div
        className="flex w-full flex-col items-center gap-3 border-t border-black/10 px-4 py-7 text-center sm:gap-5 sm:px-6 sm:py-10 md:w-1/2 md:border-l md:border-t-0 md:px-12 md:py-16"
        style={{
          borderLeftColor: hovered ? color : undefined,
          borderLeftStyle: hovered ? "dashed" : "solid",
        }}
      >
        <div className="text-sm uppercase tracking-widest text-black/35">
          BVCore / Eficiência
        </div>
        <div className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
          R$ 14 mil/mês
        </div>
        <div className="max-w-[340px] text-black/60">
          Economia estimada com extração inteligente de dados e automação de
          processos.
        </div>
      </div>
    </div>
  );
}

export const CardAnimation = ({
  className,
  text,
  position,
  color,
}: {
  className?: string;
  text: string;
  position: string;
  color: string;
}) => (
  <div
    className={`absolute flex size-4 items-center justify-center rounded-sm ${className}`}
    style={{ backgroundColor: color }}
  >
    <div className="z-40 text-xxs font-semibold">{text}</div>
    <div
      className={`absolute h-[8px] w-[8px] rotate-45 ${position}`}
      style={{ backgroundColor: color }}
    />
  </div>
);
