/* eslint-disable prettier/prettier */
"use client";
import WaveScrollOverlay from "./ui/WaveScrollOverlay";
import React, { useRef } from "react";
import { useInView } from "framer-motion";
import fonts from "@/styles/globals/fonts.module.css";
import animated from "@/styles/globals/animated.module.css";
import InfiniteSlider from "./ui/slider";
import ProcessStepPlan from "./process-step-plan";
import ProcessStepBuild from "./process-step-build";
import ProcessStepLaunch from "./process-step-launch";

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section
      id="processo"
      className="relative w-full max-w-full overflow-x-clip bg-[#1B1B1B] text-white"
    >
      <div className="z-50 hidden sm:block">
        <WaveScrollOverlay breakpoints={[0, 800, 1500, 2200]} />
      </div>
      <div className="relative z-10 flex w-full max-w-full flex-col items-center gap-5 px-4 pb-12 pt-16 sm:min-h-[800px] sm:gap-6 sm:px-5 sm:pb-16 sm:pt-[120px]">
        <div className="inline-block">
          <div
            ref={ref}
            className={`${fonts.geistmono} ${animated.typewriter} ${isInView ? animated["typewriter-animate3"] : ""} font-medium text-[#f63a22]`}
          >
            Processo
          </div>
        </div>
        <div className="w-full text-center text-[clamp(1.9rem,7vw,2.6rem)] font-medium leading-tight text-white sm:w-[75%] sm:text-[clamp(2rem,4.5vw,3.5rem)]">
          <span className="text-white/40">Da ideia à operação.</span>
          <br />
          Sem atalhos na qualidade.
        </div>
        {/* O slider original exige uma largura grande. No mobile usamos uma
            apresentação própria, sem cortá-lo nem alterar a animação desktop. */}
        <div className="hidden w-full max-w-full overflow-hidden sm:block">
          <InfiniteSlider />
        </div>
        <div className="w-full max-w-[440px] sm:hidden">
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.055] p-4 shadow-[0_18px_45px_rgba(0,0,0,0.12)]">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:24px_24px] opacity-30" />
            <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
              <span
                className={`${fonts.geistmono} text-xs font-medium text-[#f63a22]`}
              >
                01 / DIAGNÓSTICO
              </span>
              <span className="flex items-center gap-1.5 text-[11px] text-white/40">
                <span className="size-1.5 rounded-full bg-[#f63a22]" />{" "}
                Descoberta
              </span>
            </div>
            <p className="relative mt-3 text-sm font-medium text-white/90">
              As perguntas certas vêm antes do código.
            </p>
            <div className="min-[380px]:grid-cols-2 relative mt-3 grid grid-cols-1 gap-2">
              {[
                "Que problema vamos resolver?",
                "Onde sua operação perde tempo?",
                "Quem vai usar a solução?",
                "Como medimos o resultado?",
              ].map((question, index) => (
                <div
                  key={question}
                  className="flex min-h-14 items-start gap-2 rounded-lg border border-white/10 bg-[#252525]/90 p-2.5"
                >
                  <span
                    className={`${fonts.geistmono} mt-0.5 shrink-0 text-[10px] text-[#f63a22]`}
                  >
                    0{index + 1}
                  </span>
                  <span className="text-xs leading-relaxed text-white/75">
                    {question}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          className={`${fonts.geist} max-w-[750px] px-1 text-center text-[13px] leading-[1.75] text-white/60 sm:text-base md:text-lg`}
        >
          <span className="sm:hidden">
            <span className="text-white">
              Entender, construir, testar e evoluir.
            </span>{" "}
            Uso IA para acelerar o desenvolvimento, sempre com revisão e foco no
            dia a dia da empresa.
          </span>
          <span className="hidden sm:inline">
            <span className="text-white">
              Entender, desenhar, construir, validar e evoluir.
            </span>{" "}
            Eu começo pelo problema do negócio, escolho as tecnologias certas e
            uso IA para acelerar o trabalho com revisão humana e testes. O
            resultado precisa funcionar no dia a dia, não só na apresentação.
          </span>
        </div>
      </div>
      <ProcessStepPlan />
      <ProcessStepBuild />
      <ProcessStepLaunch />
    </section>
  );
}
