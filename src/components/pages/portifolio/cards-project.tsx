/* eslint-disable prettier/prettier */
"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ArrowDownRightIcon, ArrowRightIcon } from "@phosphor-icons/react";
import {
  Hub,
  Exploded,
  Riffle,
  Terminal,
  Branches,
  Plot,
} from "@lucasmarkes/hairline/react";
import fonts from "@/styles/globals/fonts.module.css";
import animated from "@/styles/globals/animated.module.css";

/**
 * A antiga seção Work foi transformada em uma timeline interativa.
 * Mantém a linguagem visual do portfólio: fundo branco, cantos arredondados,
 * bordas finas, tipografia grande, realces em #f63a22 e animações discretas.
 *
 * Hairline: ilustrações 5:4, não ícones de 20px.
 * npm i @lucasmarkes/hairline
 */
const steps = [
  {
    number: "01",
    title: "Imersão e diagnóstico",
    subtitle: "Entendo o desafio e defino prioridades.",
    delivery: "Diagnóstico e prioridades",
    figureLabel: "Conexões entre os processos do negócio",
  },
  {
    number: "02",
    title: "Estratégia e arquitetura",
    subtitle: "Desenho a solução e suas integrações.",
    delivery: "Plano técnico",
    figureLabel: "Camadas de um sistema digital",
  },
  {
    number: "03",
    title: "Protótipo e validação",
    subtitle: "Valido os fluxos antes de desenvolver.",
    delivery: "Protótipo validado",
    figureLabel: "Exploração de alternativas de interface",
  },
  {
    number: "04",
    title: "Desenvolvimento e IA",
    subtitle: "Construo e automatizo o que faz sentido.",
    delivery: "Solução funcional",
    figureLabel: "Ambiente de desenvolvimento de software",
  },
  {
    number: "05",
    title: "Testes e lançamento",
    subtitle: "Testo, publico e acompanho.",
    delivery: "Sistema em produção",
    figureLabel: "Versionamento, validação e publicação",
  },
  {
    number: "06",
    title: "Evolução e resultados",
    subtitle: "Meço resultados e evoluo o produto.",
    delivery: "Melhorias contínuas",
    figureLabel: "Resultados e indicadores de evolução",
  },
] as const;

const figures = [Hub, Exploded, Riffle, Terminal, Branches, Plot] as const;

// Tempo de leitura de cada etapa antes de avançar automaticamente.
const AUTO_STEP_DURATION_MS = 6500;

export default function CardsProject() {
  const [activeStep, setActiveStep] = useState(0);
  const [replayId, setReplayId] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isSectionVisible = useInView(sectionRef, { amount: 0.2 });
  const reduceMotion = useReducedMotion();

  // A contagem para quando a timeline sai da tela; o progresso é retomado ao voltar.
  const canAutoplay = isSectionVisible && !reduceMotion;
  const autoplayStyle: React.CSSProperties = {
    animationDuration: `${AUTO_STEP_DURATION_MS}ms`,
    animationTimingFunction: "linear",
    animationFillMode: "forwards",
    animationPlayState: canAutoplay ? "running" : "paused",
  };

  const chooseStep = (index: number) => {
    setActiveStep(index);
    // Mesmo clicando na etapa atual, reinicia a barra de progresso.
    setReplayId((value) => value + 1);
  };

  const goToNextStep = () => {
    setActiveStep((current) => (current + 1) % steps.length);
  };

  const Figure = figures[activeStep];
  const currentStep = steps[activeStep];

  return (
    <section
      ref={sectionRef}
      id="metodo"
      className="mt-14 w-full min-w-0 scroll-mt-20 px-3 sm:mt-[120px] sm:px-8 lg:px-12"
    >
      {/* Anima apenas a linha: não interfere no scroll ou nas transições do site. */}
      <style>{`
        @keyframes lucas-timeline-fill-vertical {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        @keyframes lucas-timeline-fill-horizontal {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
      <div className="pt-12 sm:pt-16 md:pt-24">
        <div className="flex w-full justify-center">
          <div className="relative inline-block align-top">
            <span
              aria-hidden="true"
              className={`${fonts.geistmono} invisible block whitespace-nowrap font-medium`}
            >
              Meu método
            </span>
            <div
              ref={ref}
              className={`${fonts.geistmono} ${animated.typewriter} ${isInView ? animated["typewriter-animate3"] : ""} absolute left-0 top-0 whitespace-nowrap font-medium text-[#f63a22]`}
            >
              Meu método
            </div>
          </div>
        </div>
        <div className="mt-6 flex min-w-0 flex-col justify-between gap-5 sm:gap-6 xl:flex-row xl:items-end">
          <h3 className="max-w-[880px] text-[clamp(2.1rem,9vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.055em] text-[#1b1b1b] sm:text-[clamp(2.2rem,5vw,5.4rem)]">
            Da ideia <span className="text-black/25">à solução.</span>
          </h3>
          <p className="max-w-[365px] text-base leading-relaxed text-black/50 md:text-lg">
            Seis etapas simples para transformar um desafio em um produto real.
          </p>
        </div>

        <div className="mt-8 grid min-w-0 grid-cols-1 gap-5 sm:mt-14 sm:gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
          {/* Em telas pequenas, seis opções em uma faixa rolável evitam uma
              timeline vertical longa. No desktop, a timeline original permanece. */}
          <div className="min-w-0 lg:hidden">
            <div
              role="group"
              aria-label="Etapas do meu método"
              className="-mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-1 pb-3"
            >
              {steps.map((step, index) => (
                <button
                  type="button"
                  key={step.number}
                  aria-pressed={activeStep === index}
                  onClick={() => chooseStep(index)}
                  className={`flex min-h-16 w-[145px] shrink-0 snap-start flex-col items-start justify-center gap-1 rounded-xl border px-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f63a22] ${activeStep === index ? "border-[#f63a22]/40 bg-[#fff6f4]" : "border-black/10 bg-white"}`}
                >
                  <span
                    className={`${fonts.geistmono} text-[10px] ${activeStep === index ? "text-[#f63a22]" : "text-black/35"}`}
                  >
                    {step.number} / 06
                  </span>
                  <span className="text-xs font-medium leading-tight text-[#1b1b1b]">
                    {step.title}
                  </span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`mobile-${currentStep.number}`}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-3 rounded-xl border border-black/10 bg-[#fffaf9] px-4 py-4"
              >
                <p className="text-sm leading-relaxed text-[#1b1b1b]">
                  {currentStep.subtitle}
                </p>
                <p className="mt-2 text-xs font-medium text-[#b93625]">
                  Entrega: {currentStep.delivery}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative hidden lg:block">
            <div className="flex flex-col gap-1">
              {steps.map((step, index) => {
                const selected = activeStep === index;
                return (
                  <button
                    key={step.number}
                    type="button"
                    aria-pressed={selected}
                    aria-controls="visualizacao-etapa"
                    onClick={() => chooseStep(index)}
                    className={`group relative flex w-full gap-5 rounded-xl px-1 py-4 text-left transition-colors duration-200 md:gap-6 md:px-3 ${selected ? "bg-[#f63a22]/[0.045]" : "hover:bg-black/[0.025]"}`}
                  >
                    {index < steps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-[42px] left-[26px] top-[38px] z-[1] w-px bg-black/10 md:left-[34px]"
                      >
                        {index < activeStep ? (
                          // Trechos já percorridos permanecem preenchidos.
                          <span className="absolute inset-0 bg-[#f63a22]" />
                        ) : selected ? (
                          // O trecho atual cresce de cima para baixo até a próxima bolinha.
                          <span
                            key={`connector-${activeStep}-${replayId}`}
                            className="absolute inset-0 origin-top bg-[#f63a22]"
                            style={{
                              ...autoplayStyle,
                              animationName: "lucas-timeline-fill-vertical",
                            }}
                          />
                        ) : null}
                      </span>
                    )}
                    <span
                      className={`relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-colors duration-200 ${selected ? "border-[#f63a22] bg-[#f63a22] text-white" : index < activeStep ? "border-[#f63a22] bg-white text-[#f63a22]" : "border-black/15 bg-white text-black/45 group-hover:border-[#f63a22]/60"}`}
                    >
                      {step.number}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1 pt-[1px]">
                      <span
                        className={`text-lg font-medium tracking-tight transition-colors md:text-[22px] ${selected ? "text-[#1b1b1b]" : "text-black/65"}`}
                      >
                        {step.title}
                      </span>
                      <span className="text-sm leading-relaxed text-black/45 md:text-base">
                        {step.subtitle}
                      </span>
                    </span>
                    <ArrowRightIcon
                      size={19}
                      className={`mt-2 shrink-0 transition-all ${selected ? "translate-x-0 text-[#f63a22]" : "-translate-x-2 text-black/20 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <aside
            id="visualizacao-etapa"
            className="min-w-0 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="overflow-hidden rounded-[1rem] border border-black/10 bg-[#f8f8f8] shadow-[0_8px_28px_rgba(0,0,0,0.035)]">
              <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 text-xs font-medium uppercase tracking-[0.13em] text-black/40 sm:px-7">
                <span>Etapa {currentStep.number} / 06</span>
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-[#f63a22]" />{" "}
                  Interativo
                </span>
              </div>
              {/* Barra discreta sincronizada com a linha da timeline.
                  Ela controla a passagem automática, inclusive da etapa 06 para a 01. */}
              <div
                className="h-[2px] w-full overflow-hidden bg-black/5"
                aria-hidden="true"
              >
                <span
                  key={`autoplay-${activeStep}-${replayId}`}
                  className="block h-full w-full origin-left bg-[#f63a22]"
                  style={{
                    ...autoplayStyle,
                    animationName: "lucas-timeline-fill-horizontal",
                  }}
                  onAnimationEnd={goToNextStep}
                />
              </div>
              <div className="relative mx-auto w-full max-w-[560px] p-2 sm:p-7">
                <div className="pointer-events-none absolute inset-x-[20%] top-[40%] h-[20%] rounded-full bg-[#f63a22]/[0.035] blur-3xl" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.number}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    style={
                      {
                        "--hairline-plate": "#f8f8f8",
                        "--hairline-hi": "#f63a22",
                        "--hairline-edge": "#444444",
                        "--hairline-mid": "#8c8c8c",
                        "--hairline-lo": "#d8d8d8",
                        "--hairline-stroke": "1.05",
                      } as React.CSSProperties
                    }
                  >
                    <Figure
                      theme="light"
                      intensity={0.65}
                      play
                      label={currentStep.figureLabel}
                      className="w-full"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="border-t border-black/10 bg-white px-4 py-4 sm:px-7 sm:py-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p
                      className={`${fonts.geistmono} text-[11px] uppercase tracking-wide text-black/40`}
                    >
                      Entrega
                    </p>
                    <h4 className="mt-1 text-base font-medium text-[#1b1b1b] sm:text-xl">
                      {currentStep.delivery}
                    </h4>
                  </div>
                  <ArrowDownRightIcon size={24} color="#f63a22" />
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-7 flex flex-col gap-5 border-t border-black/10 py-7 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:py-8">
          <p className="max-w-[580px] text-sm leading-relaxed text-black/50">
            Cada projeto tem seu ritmo. Adapto essas etapas à sua necessidade.
          </p>
          <a
            href="https://wa.me/5512996100607"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 self-start rounded-full bg-[#1b1b1b] px-6 text-sm font-medium text-white transition-colors hover:bg-[#f63a22] sm:w-auto"
          >
            Conversar sobre minha ideia <ArrowRightIcon size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
