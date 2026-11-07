/* eslint-disable prettier/prettier */
"use client";
import React, { useRef } from "react";
import { Bolinhas } from "./ui/bolinhas";
import { useInView } from "framer-motion";
import fonts from "@/styles/globals/fonts.module.css";
import animated from "@/styles/globals/animated.module.css";
import TeamIcon from "./ui/team-icon";
import BadgeIcon from "./ui/badge-icon";
import EyeIcon from "./ui/eye-icon";
import HighIcon from "./ui/high-icon";
import PalletIcon from "./ui/pallet-icon";
import KmIcon from "./ui/km-icon";

export default function Benefitis() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section
      id="solucoes"
      className="relative h-full w-full border-y border-[#2c2c2c]"
    >
      <div className="absolute z-40 hidden h-[26px] w-[1px] translate-y-[-13px] bg-white sm:block" />
      <div className="absolute z-40 hidden h-[1px] w-[20px] bg-white sm:block" />
      <div className="absolute right-0 z-40 hidden h-[26px] w-[1px] translate-y-[-13px] bg-white sm:block" />
      <div className="absolute right-0 z-40 hidden h-[1px] w-[20px] bg-white sm:block" />
      <div className="absolute bottom-0 z-40 hidden h-[26px] w-[1px] translate-y-[13px] bg-white sm:block" />
      <div className="absolute bottom-0 z-40 hidden h-[1px] w-[20px] bg-white sm:block" />
      <div className="absolute bottom-0 right-0 z-40 hidden h-[26px] w-[1px] translate-y-[13px] bg-white sm:block" />
      <div className="absolute bottom-0 right-0 z-40 hidden h-[1px] w-[20px] bg-white sm:block" />
      <div className="my-12 flex flex-col gap-5 px-4 sm:my-20 sm:px-6 md:my-[115px] md:px-[60px]">
        <div className="flex w-full justify-center">
          <div className="relative inline-block align-top">
            <span
              aria-hidden="true"
              className={`${fonts.geistmono} invisible block whitespace-nowrap font-medium`}
            >
              Soluções
            </span>
            <div
              ref={ref}
              className={`${fonts.geistmono} ${animated.typewriter} ${isInView ? animated["typewriter-animate3"] : ""} absolute left-0 top-0 whitespace-nowrap font-medium text-[#f63a22]`}
            >
              Soluções
            </div>
          </div>
        </div>
        <div className="max-w-[900px] text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-tight text-white">
          <span className="text-white/40">Não basta criar software.</span> Ele
          precisa resolver um problema{" "}
          <span className="text-white/40">de verdade.</span>
        </div>
        <div className="pt-3 sm:pt-[3rem]">
          <div
            className="relative rounded-[1rem] border border-white/10 bg-white/10"
            style={{ boxShadow: "0 1px 2px #00000012" }}
          >
            <div className="hidden sm:contents" aria-hidden="true">
              <Bolinhas />
            </div>
            <div
              className={`${fonts.geistmono} absolute right-5 top-[-0.5rem] z-10 flex rotate-[4deg] items-center justify-center gap-2 rounded-[4px] border border-black/10 bg-[#f63a22] px-[6px] py-[2px] text-white transition-all duration-300 hover:rotate-0 md:right-[3.5rem]`}
            >
              <div className="size-[6px] rounded-full border-[0.5px] border-white/10 bg-white/40 shadow-sm shadow-black/10" />
              <div>Feito sob medida</div>
              <div className="size-[6px] rounded-full border-[0.5px] border-white/10 bg-white/40 shadow-sm shadow-black/10" />
            </div>
            <div className="absolute bottom-0 left-1/3 z-40 hidden h-[20px] w-[1px] bg-white sm:block" />
            <div className="absolute bottom-0 left-1/3 z-40 hidden h-[1px] w-[26px] translate-x-[-13px] bg-white sm:block" />
            <div className="absolute right-1/3 top-0 z-40 hidden h-[20px] w-[1px] bg-white sm:block" />
            <div className="absolute right-1/3 top-0 z-40 hidden h-[1px] w-[26px] translate-x-[13px] bg-white sm:block" />
            <div className="grid grid-cols-1 md:grid-cols-3">
              <div className="flex flex-col border-white/10 md:border-r">
                <Card
                  title="Sistemas personalizados"
                  description="Produtos desenhados para sua operação, com fluxos, integrações e regras de negócio próprios."
                  borderbottom
                  icon={TeamIcon}
                />
                <Card
                  title="Experiência que simplifica"
                  description="Interfaces intuitivas e responsivas que tornam processos complexos mais fáceis de usar."
                  icon={PalletIcon}
                />
              </div>
              <div className="flex flex-col border-white/10 md:border-r">
                <Card
                  title="Automação com IA"
                  description="Leitura de documentos, apoio à análise, validações e menos tarefas repetitivas."
                  borderbottom
                  icon={EyeIcon}
                />
                <Card
                  title="Experiência em produção"
                  description="Atuação em sistemas reais, com suporte, evolução contínua e resolução de incidentes."
                  icon={HighIcon}
                />
              </div>
              <div className="flex flex-col">
                <Card
                  title="Integrações completas"
                  description="APIs, serviços financeiros, bancos de dados e ferramentas conectadas em um fluxo único."
                  borderbottom
                  icon={KmIcon}
                />
                <Card
                  title="Impacto mensurável"
                  description="Projetos orientados por eficiência: menos tempo por tarefa, menos erros e economia operacional."
                  icon={BadgeIcon}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface CardProps {
  title: string;
  description: string;
  borderbottom?: boolean;
  icon: React.ElementType;
}
export const Card = ({
  title,
  description,
  borderbottom,
  icon: Icon,
}: CardProps) => (
  <div
    className={`flex min-h-0 flex-col items-start justify-between gap-3 border-b border-white/10 px-5 py-5 sm:min-h-52 sm:gap-5 sm:px-6 sm:py-8 md:min-h-64 md:gap-7 md:border-b-0 md:px-8 xl:px-12 ${borderbottom ? "md:border-b md:border-white/10" : ""}`}
  >
    <div className="flex size-[3rem] items-center justify-center rounded-[0.5rem] border border-white/10 bg-white/10">
      <Icon size={32} />
    </div>
    <div>
      <div className="text-lg font-medium text-white sm:text-xl">{title}</div>
      <div className="mt-1 text-sm leading-relaxed text-white/60 sm:text-base">
        {description}
      </div>
    </div>
  </div>
);
