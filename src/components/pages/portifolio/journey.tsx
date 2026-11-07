/* eslint-disable prettier/prettier */
"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Dumbbell,
  GraduationCap,
  Lightbulb,
  Trophy,
} from "lucide-react";
import fonts from "@/styles/globals/fonts.module.css";
import animated from "@/styles/globals/animated.module.css";

const chapters = {
  hackathon: {
    number: "01",
    eyebrow: "CRIATIVIDADE",
    title: "Uma ideia em movimento.",
    headline: "Um desafio, uma equipe e um MVP.",
    body: "No hackathon da Link School, participei da criação de uma proposta que gamificava a geração residencial de energia solar e transformava excedentes em dinheiro via Pix, em vez de apenas créditos na conta de luz.",
    mobileBody:
      "No hackathon da Link School, criamos um MVP que transformava excedentes de energia solar em recompensas via Pix.",
    fact: "Hackathon Link School · MVP de energia solar",
    icon: Lightbulb,
  },
  robotica: {
    number: "02",
    eyebrow: "RESOLUÇÃO DE PROBLEMAS",
    title: "Testar. Ajustar. Tentar.",
    headline: "Alguns desafios só se resolvem na prática.",
    body: "Participei de uma competição de robótica no Inatel e terminei em 4º lugar. Uma experiência que reforçou meu interesse em tecnologia aplicada e solução de problemas fora das telas.",
    mobileBody:
      "Conquistei o 4º lugar em uma competição de robótica no Inatel, aplicando tecnologia e resolução de problemas.",
    fact: "Competição de robótica no Inatel · 4º lugar",
    icon: Trophy,
  },
  constancia: {
    number: "03",
    eyebrow: "CONSTÂNCIA",
    title: "Evolução é rotina.",
    headline: "Disciplina também se desenvolve fora do computador.",
    body: "Pratico jiu-jitsu desde os 5 anos e sou faixa azul com quatro graus. Também pratico triatlo. São experiências que exigem comprometimento, paciência e evolução contínua.",
    mobileBody:
      "Pratico jiu-jitsu desde os 5 anos (faixa azul, 4 graus) e triatlo. Os dois exigem disciplina e constância.",
    fact: "Jiu-jitsu · faixa azul, 4 graus · triatlo",
    icon: Dumbbell,
  },
} as const;

type Chapter = keyof typeof chapters;

function TypedLabel({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  return (
    <div className="flex w-full justify-center">
      <div className="relative inline-block">
        <span
          aria-hidden="true"
          className={`${fonts.geistmono} invisible block whitespace-nowrap font-medium`}
        >
          {label}
        </span>
        <div
          ref={ref}
          className={`${fonts.geistmono} ${animated.typewriter} ${visible ? animated["typewriter-animate3"] : ""} absolute left-0 top-0 whitespace-nowrap font-medium text-[#f63a22]`}
        >
          {label}
        </div>
      </div>
    </div>
  );
}

export default function Journey() {
  const [active, setActive] = useState<Chapter>("hackathon");
  const reduced = useReducedMotion();
  const selected = chapters[active];
  const SelectedIcon = selected.icon;
  return (
    <section
      id="trajetoria"
      className="relative w-full min-w-0 bg-white px-4 pb-12 text-[#1b1b1b] sm:px-8 sm:pb-16 sm:pb-24 md:px-[60px] lg:pb-28"
    >
      <div className="mx-auto w-full border-t border-black/10 pt-14 sm:pt-20">
        <TypedLabel label="Trajetória" />
        <div className="mt-7 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-[830px] text-[clamp(2.05rem,8.8vw,3.6rem)] font-medium leading-[1.1] tracking-[-0.05em] sm:text-[clamp(2.4rem,5vw,5rem)]">
            Nem tudo se aprende{" "}
            <span className="text-black/25">escrevendo código.</span>
          </h2>
          <p className="max-w-[310px] text-base leading-relaxed text-black/50">
            Projetos, competições e esportes que contam outras partes da minha
            história.
          </p>
        </div>

        <div className="mt-8 grid min-w-0 gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-[0.74fr_1.26fr]">
          <div className="flex min-w-0 snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-2xl border border-black/10 lg:grid lg:grid-rows-3 lg:overflow-hidden">
            {(Object.keys(chapters) as Chapter[]).map((key, index) => (
              <button
                type="button"
                key={key}
                onClick={() => setActive(key)}
                aria-pressed={active === key}
                className={`group relative flex min-h-[94px] w-[220px] min-w-0 shrink-0 snap-start items-center gap-3 px-4 py-4 text-left transition-colors sm:w-[260px] sm:gap-5 sm:px-7 lg:min-h-[116px] lg:w-auto lg:shrink lg:py-6 ${index < 2 ? "border-r border-black/10 lg:border-b lg:border-r-0" : ""} ${active === key ? "bg-[#fff6f4]" : "bg-white hover:bg-[#f8f8f8]"}`}
              >
                <span
                  className={`${fonts.geistmono} text-sm ${active === key ? "text-[#f63a22]" : "text-black/30"}`}
                >
                  {chapters[key].number}
                </span>
                <div className="flex-1">
                  <div
                    className={`${fonts.geistmono} text-[10px] tracking-[0.09em] ${active === key ? "text-[#f63a22]" : "text-black/35"}`}
                  >
                    {chapters[key].eyebrow}
                  </div>
                  <div className="mt-1 text-sm font-medium leading-snug sm:mt-2 sm:text-base lg:text-xl">
                    {chapters[key].title}
                  </div>
                </div>
                <ArrowUpRight
                  size={18}
                  className={
                    active === key
                      ? "text-[#f63a22]"
                      : "text-black/20 group-hover:text-[#f63a22]"
                  }
                />
                {active === key && (
                  <motion.div
                    layoutId="journey-active"
                    className="absolute inset-y-0 left-0 w-[3px] bg-[#f63a22]"
                  />
                )}
              </button>
            ))}
          </div>
          <div className="relative min-h-[280px] min-w-0 overflow-hidden rounded-2xl border border-black/10 bg-[#f5f5f5] px-5 py-7 sm:min-h-[360px] sm:px-9 sm:py-8 lg:px-12 lg:py-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-24 size-72 rounded-full border border-black/[0.055]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-1 -top-10 size-44 rounded-full border border-black/[0.055]"
            />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -9 }}
                transition={{ duration: 0.24 }}
                className="relative flex h-full flex-col"
              >
                <div className="flex items-center justify-between">
                  <span className={`${fonts.geistmono} text-xs text-[#f63a22]`}>
                    CAPÍTULO {selected.number}
                  </span>
                  <span className="flex size-12 items-center justify-center rounded-xl border border-black/10 bg-white">
                    <SelectedIcon
                      size={23}
                      className="text-[#f63a22]"
                      strokeWidth={1.6}
                    />
                  </span>
                </div>
                <h3 className="mt-6 max-w-[600px] text-[clamp(1.6rem,7vw,2.2rem)] font-medium leading-[1.1] tracking-[-0.045em] sm:mt-7 sm:text-[clamp(1.8rem,3vw,3rem)]">
                  {selected.headline}
                </h3>
                <p className="mt-4 max-w-[620px] text-sm leading-[1.65] text-black/60 sm:mt-5 sm:text-base sm:leading-[1.8]">
                  <span className="sm:hidden">{selected.mobileBody}</span>
                  <span className="hidden sm:inline">{selected.body}</span>
                </p>
                <div className="mt-auto border-t border-black/10 pt-5 text-xs text-black/45 sm:text-sm">
                  {selected.fact}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="mt-4 flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-black/10 bg-white px-4 py-5 sm:mt-5 sm:flex-row sm:items-center sm:gap-5 sm:px-8 sm:py-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl border border-black/10 bg-[#f5f5f5]">
              <GraduationCap size={23} strokeWidth={1.6} />
            </div>
            <div>
              <div className="text-base font-medium">
                Ciência de Dados Aplicada · UNIFEI
              </div>
              <div className="mt-1 text-sm text-black/45">
                Python, estatística, análise de dados e IA
              </div>
            </div>
          </div>
          <span className={`${fonts.geistmono} text-xs text-black/40`}>
            PREVISÃO DE CONCLUSÃO: DEZ/2029
          </span>
        </div>
      </div>
    </section>
  );
}
