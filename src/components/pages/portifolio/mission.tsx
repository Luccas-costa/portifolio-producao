/* eslint-disable prettier/prettier */
"use client";
import React, { useRef } from "react";
import { useInView } from "framer-motion";
import { ArrowRightIcon, Plus } from "@phosphor-icons/react";
import fonts from "@/styles/globals/fonts.module.css";
import animated from "@/styles/globals/animated.module.css";
import { Bolinhas } from "./ui/bolinhas";

export default function Mission() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section
      id="sobre"
      className="relative mx-auto w-full max-w-[44rem] rounded-[1rem] border border-white/10 p-5 sm:p-7 md:p-12"
      style={{ background: "#ffffff0d", boxShadow: "0 1px 2px #00000012" }}
    >
      <div className="hidden sm:contents" aria-hidden="true">
        <Bolinhas />
      </div>
      <div className="flex h-full w-full min-w-0 flex-col items-start gap-4 text-white sm:gap-5">
        <div className="flex w-full justify-center">
          <div className="relative inline-block align-top">
            <span
              aria-hidden="true"
              className={`${fonts.geistmono} invisible block whitespace-nowrap font-medium`}
            >
              Sobre mim
            </span>
            <div
              ref={ref}
              className={`${fonts.geistmono} ${animated.typewriter} ${isInView ? animated["typewriter-animate3"] : ""} absolute left-0 top-0 whitespace-nowrap font-medium text-[#f63a22]`}
            >
              Sobre mim
            </div>
          </div>
        </div>
        <div className="text-[15px] leading-relaxed sm:text-base md:text-xl">
          <span className="sm:hidden">
            Aprendi programação com meu pai ainda criança, em uma família ligada
            à tecnologia e ao empreendedorismo.
            <br />
            <br />
            Hoje sou desenvolvedor full-stack, estudo Ciência de Dados na UNIFEI
            e crio soluções para saúde, gestão e e-commerce.
            <br />
            <br />
            Meu foco é construir mais que funcionalidades:
          </span>
          <span className="hidden sm:inline">
            Aprendi a programar ainda criança, com meu pai. Cresci cercado de
            tecnologia e empreendedorismo e encontrei no desenvolvimento uma
            forma de construir soluções para problemas de verdade.
            <br />
            <br />
            Hoje sou desenvolvedor full-stack e curso Ciência de Dados Aplicada
            na UNIFEI. Já trabalhei com plataformas de saúde, sistemas de gestão
            e e-commerce — sempre aproximando tecnologia, produto e negócio.
            <br />
            <br />
            Meu objetivo é ir além de entregar funcionalidades:
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {[
            "Criar softwares sob medida para cada operação",
            "Aplicar IA onde ela realmente reduz esforço e erros",
            "Construir produtos confiáveis, preparados para evoluir",
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-2 text-sm leading-relaxed sm:text-base md:text-xl"
            >
              <Plus
                className="mt-1 shrink-0"
                size={14}
                color="#f63a22"
                weight="bold"
              />
              {item}
            </div>
          ))}
        </div>
        <p className="text-sm leading-relaxed sm:text-base md:text-xl">
          <span className="sm:hidden">
            Pratico jiu-jitsu desde os 5 anos e triatlo — disciplina que levo
            para o trabalho.
          </span>
          <span className="hidden sm:inline">
            Também levo para o trabalho a disciplina do jiu-jitsu, que pratico
            desde os 5 anos, e do triatlo.
          </span>
        </p>
        <div className="hidden items-center gap-4 sm:flex">
          <div className="flex size-[3.5rem] items-center justify-center rounded-full bg-white text-lg font-bold text-[#1B1B1B]">
            LC
          </div>
          <div className="flex flex-col font-normal">
            <div>Lucas Costa</div>
            <div className="text-sm opacity-50">
              Desenvolvedor Full-stack · Ciência de Dados
            </div>
          </div>
        </div>
        <div className="min-[390px]:flex-row min-[390px]:flex-wrap min-[390px]:items-center mt-5 flex w-full flex-col items-stretch gap-3 sm:mt-[30px] sm:gap-4">
          <a
            href="https://wa.me/5512996100607"
            target="_blank"
            rel="noopener noreferrer"
            className="min-[390px]:w-[200px] group relative flex h-[55px] w-full items-center justify-center overflow-hidden rounded-full border-b border-white bg-gradient-to-b from-[#BCBCBC] to-[#F8F8F8] font-medium text-black transition-all duration-300"
          >
            <span className="absolute top-[14px] flex items-center justify-center gap-2 transition-all duration-300 group-hover:top-[-24px]">
              Fale comigo <ArrowRightIcon size={16} color="black" />
            </span>
            <span className="absolute bottom-[-22px] transition-all duration-300 group-hover:bottom-[14px]">
              Vamos criar algo
            </span>
          </a>
          <a
            href="#resultados"
            className="flex h-[55px] items-center justify-center rounded-full border border-white/10 px-5 font-medium text-white transition-colors duration-200 hover:bg-white/10"
          >
            Ver resultados
          </a>
        </div>
      </div>
    </section>
  );
}
