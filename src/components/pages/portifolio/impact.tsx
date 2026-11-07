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
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  FileCheck2,
  HeartPulse,
  Sparkles,
} from "lucide-react";
import fonts from "@/styles/globals/fonts.module.css";
import animated from "@/styles/globals/animated.module.css";

type CaseId = "laudy" | "bvcore";

const cases = {
  laudy: {
    name: "LaudyCardio",
    label: "01 — Tempo devolvido",
    area: "Saúde digital / ECG",
    title: "De 15 para 3 minutos.",
    intro: "Uma mudança no fluxo de laudos — não só uma função nova.",
    problem:
      "Análise e elaboração de laudos com etapas manuais que consumiam tempo.",
    action:
      "Leitura assistida de ECG por IA, conectada à análise e à emissão do laudo.",
    outcome:
      "Redução aproximada de 80% no tempo por laudo, com mais agilidade no processo.",
  },
  bvcore: {
    name: "BVCore",
    label: "02 — Operação mais eficiente",
    area: "Gestão clínica / Automação",
    title: "Menos tarefas. Menos erros.",
    intro: "IA aplicada onde o trabalho manual criava atrito na operação.",
    problem:
      "Informações de exames e documentos exigiam leitura, digitação e conferência manuais.",
    action:
      "Extração de informações por IA, validação de dados e integração ao sistema de gestão.",
    outcome:
      "Economia estimada em R$ 14 mil mensais e redução de erros operacionais.",
  },
} as const;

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

function LaudyVisual({ reduced }: { reduced: boolean | null }) {
  const bars = [
    {
      title: "Antes",
      duration: "15 min",
      width: "100%",
      opacity: "bg-[#1b1b1b]/20",
      delay: 0,
    },
    {
      title: "Depois",
      duration: "3 min",
      width: "20%",
      opacity: "bg-[#f63a22]",
      delay: 0.2,
    },
  ];
  return (
    <div className="flex h-full min-w-0 flex-col justify-between gap-8 rounded-xl border border-black/10 bg-[#f6f6f6] px-4 py-6 sm:gap-10 sm:px-8 sm:py-7 md:py-10">
      <div className="flex items-center justify-between text-xs text-black/45">
        <span className={fonts.geistmono}>TEMPO POR LAUDO</span>
        <Clock3 size={17} strokeWidth={1.6} />
      </div>
      <div className="space-y-8">
        {bars.map((bar) => (
          <div key={bar.title}>
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-black/50">{bar.title}</span>
              <span className="font-medium">{bar.duration}</span>
            </div>
            <div className="h-5 w-full overflow-hidden rounded-[3px] bg-black/[0.035]">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: bar.width }}
                viewport={{ once: true }}
                transition={{
                  duration: reduced ? 0 : 0.85,
                  delay: bar.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`h-full rounded-[3px] ${bar.opacity}`}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-end justify-between gap-4 border-t border-black/10 pt-6">
        <div>
          <div className="text-[clamp(3.5rem,7vw,6rem)] font-medium leading-none tracking-[-0.075em]">
            80<span className="text-[#f63a22]">%</span>
          </div>
          <p className="mt-3 text-sm text-black/50">
            de redução no tempo estimado
          </p>
        </div>
        <div className="rounded-full border border-black/10 bg-white p-3 text-[#f63a22]">
          <HeartPulse size={22} strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}

function BvcoreVisual({ reduced }: { reduced: boolean | null }) {
  return (
    <div className="flex h-full min-w-0 flex-col justify-between gap-7 rounded-xl border border-black/10 bg-[#f6f6f6] px-4 py-6 sm:gap-8 sm:px-8 sm:py-7 md:py-10">
      <div className="flex items-center justify-between text-xs text-black/45">
        <span className={fonts.geistmono}>AUTOMAÇÃO DE EXAMES</span>
        <Sparkles size={18} strokeWidth={1.6} />
      </div>
      <div className="flex flex-col gap-3">
        {[
          { n: "01", text: "Leitura de documentos" },
          { n: "02", text: "Extração e validação com IA" },
          { n: "03", text: "Dados integrados à operação" },
        ].map((step, index) => (
          <motion.div
            key={step.n}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: reduced ? 0 : index * 0.13 }}
            className="flex items-center gap-4 rounded-lg border border-black/10 bg-white p-3.5 sm:p-4"
          >
            <span className={`${fonts.geistmono} text-xs text-[#f63a22]`}>
              {step.n}
            </span>
            <span className="flex-1 text-sm font-medium">{step.text}</span>
            {index === 2 ? (
              <Check size={17} className="text-[#f63a22]" />
            ) : (
              <ArrowRight size={16} className="text-black/25" />
            )}
          </motion.div>
        ))}
      </div>
      <div className="border-t border-black/10 pt-6">
        <div className="flex flex-wrap items-baseline gap-2 text-[clamp(2.3rem,5vw,4.6rem)] font-medium leading-none tracking-[-0.06em]">
          R$ 14 mil
          <span className="text-lg font-normal tracking-normal text-black/35">
            / mês
          </span>
        </div>
        <p className="mt-3 text-sm text-black/50">
          economia operacional estimada, com menos falhas
        </p>
      </div>
    </div>
  );
}

export default function Impact() {
  const [active, setActive] = useState<CaseId>("laudy");
  const reduced = useReducedMotion();
  const item = cases[active];

  return (
    <section
      id="resultados"
      className="relative w-full min-w-0 overflow-hidden bg-white text-[#1b1b1b]"
    >
      <div className="mx-auto w-full px-4 pb-12 pt-14 sm:px-8 sm:pb-20 sm:pt-24 md:px-[60px] md:pb-28 md:pt-28">
        <TypedLabel label="Resultados" />
        <div className="mt-6 grid min-w-0 gap-5 sm:mt-7 sm:gap-7 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
          <h2 className="max-w-[740px] text-[clamp(1.72rem,7.2vw,2.8rem)] font-medium leading-[1.09] tracking-[-0.055em] sm:text-[clamp(2rem,4.32vw,4.64rem)]">
            O resultado não é a tela.{" "}
            <span className="text-black/25">É o que muda depois dela.</span>
          </h2>
          <p className="max-w-[340px] text-sm leading-relaxed text-black/50 sm:text-base md:text-lg">
            <span className="sm:hidden">
              Dois projetos reais mostram o impacto da tecnologia no dia a dia.
            </span>
            <span className="hidden sm:inline">
              Dois problemas reais, duas maneiras de aplicar tecnologia para
              mudar uma operação.
            </span>
          </p>
        </div>

        <div className="mt-8 min-w-0 overflow-hidden rounded-2xl border border-black/10 bg-white sm:mt-14">
          <div className="grid grid-cols-2 border-b border-black/10">
            {(Object.keys(cases) as CaseId[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActive(key)}
                aria-pressed={active === key}
                className={`group relative flex min-h-[74px] min-w-0 items-center justify-between gap-2 px-3 py-4 text-left transition-colors sm:min-h-[82px] sm:gap-3 sm:px-7 sm:py-5 ${active === key ? "bg-[#fff6f4]" : "hover:bg-[#f8f8f8]"} ${key === "laudy" ? "border-r border-black/10" : ""}`}
              >
                <div>
                  <span
                    className={`${fonts.geistmono} block text-[10px] ${active === key ? "text-[#f63a22]" : "text-black/35"}`}
                  >
                    {cases[key].label}
                  </span>
                  <span className="mt-1 block break-words text-sm font-medium sm:text-xl">
                    {cases[key].name}
                  </span>
                </div>
                <ArrowUpRight
                  size={19}
                  className={
                    active === key
                      ? "text-[#f63a22]"
                      : "text-black/25 group-hover:text-[#f63a22]"
                  }
                />
                {active === key && (
                  <motion.div
                    layoutId="impact-active-indicator"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#f63a22]"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={reduced ? false : { opacity: 0, y: 13 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid min-w-0 gap-4 p-3 sm:p-4 md:gap-7 md:p-7 lg:grid-cols-[0.95fr_1.05fr]"
            >
              <div className="flex min-w-0 flex-col px-2 pb-2 pt-3 sm:px-4 md:py-4">
                <span className={`${fonts.geistmono} text-xs text-[#f63a22]`}>
                  {item.area}
                </span>
                <h3 className="mt-5 text-[clamp(1.85rem,7vw,2.7rem)] font-medium leading-[1.09] tracking-[-0.045em] sm:mt-7 sm:text-[clamp(2rem,3.8vw,3.8rem)]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-[475px] text-sm leading-relaxed text-black/55 sm:mt-5 sm:text-base">
                  {item.intro}
                </p>
                <div className="mt-5 grid gap-4 border-t border-black/10 pt-5 sm:mt-8 sm:gap-5 sm:pt-7">
                  {[
                    ["O desafio", item.problem],
                    ["O que construí", item.action],
                    ["O que mudou", item.outcome],
                  ].map(([label, description], index) => (
                    <div
                      key={label}
                      className="grid min-w-0 grid-cols-1 gap-1 sm:grid-cols-[100px_1fr] sm:gap-4"
                    >
                      <span
                        className={`${fonts.geistmono} pt-0.5 text-[11px] ${index === 2 ? "text-[#f63a22]" : "text-black/40"}`}
                      >
                        {label}
                      </span>
                      <p className="max-w-[450px] text-sm leading-relaxed text-black/70">
                        {description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              {active === "laudy" ? (
                <LaudyVisual reduced={reduced} />
              ) : (
                <BvcoreVisual reduced={reduced} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-black/40">
          <span className="flex items-center gap-2">
            <FileCheck2 size={15} /> Valores aproximados ou estimados conforme
            resultados dos projetos.
          </span>
          <a
            href="#metodo"
            className="inline-flex items-center gap-2 font-medium text-black/70 transition-colors hover:text-[#f63a22]"
          >
            Conheça meu método <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
