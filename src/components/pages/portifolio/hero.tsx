/* eslint-disable prettier/prettier */
"use client";

import React from "react";
import GradientStripsBG from "./GradientBarsBg";
import { Navbar } from "./navbar";
import MouseAnimated from "@/assets/mouse-animated";
import fonts from "@/styles/globals/fonts.module.css";
import { ArrowDownIcon, ArrowDownRightIcon } from "@phosphor-icons/react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className={`${fonts.geist} relative h-[100svh] min-h-[650px] w-full overflow-hidden bg-[#070B0C] text-white sm:min-h-[720px]`}
    >
      <div className="absolute inset-x-4 top-4 z-50 sm:inset-x-6 md:left-1/2 md:right-auto md:top-5 md:-translate-x-1/2">
        <Navbar />
      </div>
      <div className="relative isolate h-full w-full overflow-hidden rounded-b-[36px] sm:rounded-b-[60px] md:rounded-b-[100px]">
        <div className="absolute bottom-0 z-10 h-[54svh] w-full sm:h-[70vh]">
          <GradientStripsBG
            content={{ stylePreset: "soft", gradientFrom: 0, gradientTo: 100 }}
            layout={{
              shape: "valley",
              direction: "bottom-to-top",
              numBars: 13,
              angleSpread: 0,
            }}
            styleGroup={{
              backgroundColor: "#070B0C",
              showGlow: true,
              showNoise: false,
            }}
            states={{ animationStyle: "pulse", animationDuration: 5 }}
          />
        </div>
      </div>
      {/* Apenas mobile: uma película escura garante contraste entre os textos
          e as barras verdes. O gradiente original permanece visível embaixo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[80%] bg-gradient-to-b from-[#070B0C] from-[7%] via-[#070B0C]/95 via-[58%] to-transparent sm:hidden"
      />

      <div className="pointer-events-none absolute left-1/2 top-[49%] z-40 flex w-[calc(100%_-_2.25rem)] max-w-[1100px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 px-1 text-center sm:w-[94vw] md:top-1/2 md:-translate-y-[65%]">
        <div className="mt-2 max-w-full rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[11px] leading-tight text-white/85 shadow-sm shadow-black/20 backdrop-blur-md sm:bg-[radial-gradient(ellipse_at_center,_rgba(96,224,147,0.1),_rgba(255,255,255,0.22))] sm:px-5 sm:text-sm md:mt-[70px] md:border-2 md:text-base">
          Software & Inteligência Artificial
        </div>
        <h1 className="mt-5 w-full bg-white/90 bg-clip-text text-[clamp(2rem,8.6vw,3.1rem)] font-bold leading-[1.11] tracking-[-0.045em] text-transparent sm:mt-8 sm:text-[clamp(2.6rem,6vw,4.7rem)]">
          Sua ideia, uma solução.
          <br />
          <span className="bg-gradient-to-r from-[#60E093]/50 to-[#60E093] bg-clip-text text-transparent">
            Tecnologia que gera impacto.
          </span>
        </h1>
        <p className="mt-3 max-w-[345px] px-1 text-[13px] leading-[1.65] text-white/75 sm:mt-4 sm:max-w-[650px] sm:px-2 sm:text-base md:text-lg">
          <span className="sm:hidden">
            Criando sistemas sob medida e soluções com IA para automatizar
            processos, reduzir custos e transformar ideias em produtos.
          </span>
          <span className="hidden sm:inline">
            Desenvolvendo sistemas personalizados e soluções com IA para
            automatizar processos, reduzir custos e transformar desafios reais
            em produtos digitais.
          </span>
        </p>
        <div className="pointer-events-auto mt-6 flex w-full flex-col items-center justify-center gap-2.5 sm:flex-row md:mt-5 md:w-auto md:gap-10">
          <a
            href="https://wa.me/5512996100607"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-[52px] w-full max-w-[260px] items-center justify-between gap-3 rounded-full bg-white px-2 text-black transition-all duration-150 ease-out active:scale-[0.97] sm:h-[60px] sm:w-[200px]"
          >
            <div className="size-[42px] rounded-full bg-neutral-900 sm:size-[50px]" />
            <div className="absolute flex h-[42px] w-[42px] items-center justify-center rounded-full bg-neutral-900 transition-all duration-300 ease-out sm:h-[50px] sm:w-[50px] sm:group-hover:w-[184px]">
              <ArrowDownRightIcon size={20} color="white" weight="regular" />
            </div>
            <div className="flex-1 pr-6 text-center font-semibold text-neutral-900">
              Contate-me
            </div>
          </a>
          <a
            href="#projetos"
            className="group relative flex items-center gap-1 rounded-full px-4 py-2"
          >
            <span className="relative">
              Ver projetos
              <span className="absolute -bottom-[2px] left-0 h-[1px] w-0 bg-white transition-all duration-200 ease-out group-hover:w-full" />
            </span>
            <ArrowDownIcon size={18} color="white" weight="bold" />
          </a>
        </div>
      </div>
      <a
        href="#projetos"
        aria-label="Rolar até os projetos"
        className="absolute bottom-5 left-1/2 z-40 hidden -translate-x-1/2 sm:block"
      >
        <MouseAnimated size={52} />
      </a>
    </section>
  );
}
