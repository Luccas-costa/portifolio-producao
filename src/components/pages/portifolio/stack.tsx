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
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Workflow,
} from "lucide-react";
import fonts from "@/styles/globals/fonts.module.css";
import animated from "@/styles/globals/animated.module.css";

type Mode = "produto" | "inteligencia" | "integracoes";

const modes = {
  produto: {
    number: "01",
    title: "Produtos web",
    statement: "Da interface ao banco de dados.",
    description:
      "Construo experiências web conectadas a regras de negócio, APIs e dados. A tecnologia acompanha o produto — não o contrário.",
    mobileDescription:
      "Combino interface, APIs e dados para criar produtos que funcionam na operação.",
    nodes: [
      {
        name: "Experiência",
        detail: "React · Next.js · Tailwind",
        icon: Layers3,
      },
      { name: "Lógica e APIs", detail: "C# · ASP.NET · Node.js", icon: Code2 },
      { name: "Persistência", detail: "MySQL · SQL", icon: Database },
    ],
    tags: ["TypeScript", "JavaScript", "HTML / CSS", "Git & GitHub"],
  },
  inteligencia: {
    number: "02",
    title: "IA aplicada",
    statement: "Modelos conectados a processos reais.",
    description:
      "Integro modelos de IA com fluxos que exigem extração de dados, verificações e tratamento de resultados. Também uso IA para pesquisar, programar e depurar com revisão técnica.",
    mobileDescription:
      "Uso IA para automatizar tarefas e apoiar o desenvolvimento, sempre validando os resultados.",
    nodes: [
      { name: "Informação", detail: "Documentos · exames", icon: Database },
      {
        name: "Modelos de IA",
        detail: "Bedrock · GPT · Claude",
        icon: BrainCircuit,
      },
      {
        name: "Validação",
        detail: "Regras de negócio · revisão",
        icon: GitBranch,
      },
    ],
    tags: ["Amazon Bedrock (AWS)", "OpenAI API", "Claude API", "Python"],
  },
  integracoes: {
    number: "03",
    title: "Integrações",
    statement: "Sistemas que conversam entre si.",
    description:
      "Conecto serviços, sistemas existentes e operações do dia a dia, considerando confiabilidade, tratamento de falhas e manutenção em produção.",
    mobileDescription:
      "Integro serviços, APIs e sistemas com foco em estabilidade e manutenção.",
    nodes: [
      { name: "Entrada", detail: "APIs REST · webhooks", icon: GitBranch },
      { name: "Processamento", detail: "C# · Node.js · dados", icon: Workflow },
      { name: "Operação", detail: "SMTP · serviços externos", icon: Layers3 },
    ],
    tags: ["Postman", "Visual Studio", "VS Code", "MySQL"],
  },
} as const;

function TypedLabel({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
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
          className={`${fonts.geistmono} ${animated.typewriter} ${inView ? animated["typewriter-animate3"] : ""} absolute left-0 top-0 whitespace-nowrap font-medium text-[#f63a22]`}
        >
          {label}
        </div>
      </div>
    </div>
  );
}

export default function Stack() {
  const [active, setActive] = useState<Mode>("produto");
  const reduced = useReducedMotion();
  const selection = modes[active];
  return (
    <section
      id="tecnologias"
      className="relative w-full min-w-0 bg-white px-4 pb-12 text-[#1b1b1b] sm:px-8 sm:pb-16 sm:pb-24 md:px-[60px] lg:pb-28"
    >
      <div className="mx-auto w-full border-t border-black/10 pt-14 sm:pt-20">
        <TypedLabel label="Tecnologias" />
        <div className="mt-7 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-[850px] text-[clamp(2.05rem,8.8vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.05em] sm:text-[clamp(2.4rem,5vw,5rem)]">
            A stack não é uma lista.{" "}
            <span className="text-black/25">É como tudo se conecta.</span>
          </h2>
          <p className="max-w-[310px] text-base leading-relaxed text-black/50">
            Explore três tipos de solução e veja onde cada ferramenta entra.
          </p>
        </div>

        <div className="mt-8 min-w-0 overflow-hidden rounded-2xl border border-black/10 sm:mt-12">
          <div
            role="group"
            aria-label="Explorar conhecimentos técnicos"
            className="flex min-w-0 snap-x snap-mandatory overflow-x-auto overscroll-x-contain sm:grid sm:grid-cols-3"
          >
            {(Object.keys(modes) as Mode[]).map((key, index) => (
              <button
                key={key}
                type="button"
                aria-pressed={active === key}
                onClick={() => setActive(key)}
                className={`relative flex w-[155px] min-w-0 shrink-0 snap-start items-center justify-between gap-2 border-r border-black/10 px-3 py-4 text-left transition-colors last:border-r-0 sm:w-auto sm:shrink sm:gap-3 sm:px-6 sm:py-5 ${index < 2 ? "sm:border-r" : ""} ${active === key ? "bg-[#fff6f4]" : "bg-white hover:bg-[#f8f8f8]"}`}
              >
                <div>
                  <span
                    className={`${fonts.geistmono} text-[10px] ${active === key ? "text-[#f63a22]" : "text-black/35"}`}
                  >
                    {modes[key].number} / ESPECIALIDADE
                  </span>
                  <span className="mt-1 block text-base font-medium sm:text-lg">
                    {modes[key].title}
                  </span>
                </div>
                <ArrowUpRight
                  size={19}
                  className={
                    active === key ? "text-[#f63a22]" : "text-black/25"
                  }
                />
                {active === key && (
                  <motion.div
                    layoutId="tech-tab-line"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#f63a22]"
                  />
                )}
              </button>
            ))}
          </div>
          <div className="min-w-0 bg-[#1b1b1b] p-4 text-white sm:p-7 lg:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduced ? false : { opacity: 0, y: 13 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -9 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
                  <div className="max-w-[650px]">
                    <span
                      className={`${fonts.geistmono} text-xs text-[#f63a22]`}
                    >
                      DENTRO DO PROJETO / {selection.number}
                    </span>
                    <h3 className="mt-4 text-[clamp(1.7rem,3vw,3rem)] font-medium leading-tight tracking-[-0.035em]">
                      {selection.statement}
                    </h3>
                    <p className="mt-3 max-w-[610px] text-sm leading-relaxed text-white/60 sm:mt-4 sm:text-base">
                      <span className="sm:hidden">
                        {selection.mobileDescription}
                      </span>
                      <span className="hidden sm:inline">
                        {selection.description}
                      </span>
                    </p>
                  </div>
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#f63a22]">
                    <Workflow size={24} strokeWidth={1.5} />
                  </div>
                </div>
                <div className="relative mt-8 grid min-w-0 gap-3 sm:mt-12 sm:gap-5 md:grid-cols-3 md:gap-3">
                  <div
                    aria-hidden="true"
                    className="absolute left-[14%] right-[14%] top-[41px] hidden h-px bg-white/20 md:block"
                  />
                  {selection.nodes.map((node, index) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.name}
                        className="relative z-10 flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-[#242424] p-4 sm:gap-4 sm:p-5 md:min-h-[170px] md:flex-col md:items-start md:justify-between"
                      >
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#303030]">
                          <Icon
                            size={23}
                            strokeWidth={1.5}
                            className={
                              index === 1 ? "text-[#f63a22]" : "text-white/80"
                            }
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-white">
                            {node.name}
                          </div>
                          <div className="mt-1 text-xs leading-relaxed text-white/50">
                            {node.detail}
                          </div>
                        </div>
                        {index < selection.nodes.length - 1 && (
                          <ArrowRight
                            size={16}
                            className="ml-auto shrink-0 text-[#f63a22] md:hidden"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5 sm:mt-9 sm:pt-6">
                  <span
                    className={`${fonts.geistmono} mr-3 text-[11px] text-white/35`}
                  >
                    FERRAMENTAS
                  </span>
                  {selection.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <span
            className={`${fonts.geistmono} inline-flex items-center gap-2 text-xs text-black/40`}
          >
            Pense no problema, depois escolha a tecnologia{" "}
            <ArrowRight size={15} />
          </span>
        </div>
      </div>
    </section>
  );
}
