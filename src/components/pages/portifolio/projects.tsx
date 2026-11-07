/* eslint-disable prettier/prettier */
"use client";

import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import imagel from "../../../../public/portifolio/laudyF.png";
import images from "../../../../public/portifolio/testesyscare.png";
import React, { useRef } from "react";
import Display from "./display";
import fonts from "@/styles/globals/fonts.module.css";
import animated from "@/styles/globals/animated.module.css";
import styles from "@/styles/globals/gradients.module.css";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Infos from "./infos";
import Impact from "./impact";
import Stack from "./stack";
import Journey from "./journey";
import Footer from "./footer";

export default function Projects() {
  const typeWriterRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(typeWriterRef, { once: true });

  const displayRef = useRef<HTMLDivElement>(null);
  const darkSectionRef = useRef<HTMLDivElement>(null);

  // 1) Transição original: do branco para o preto,
  // ao sair do Display.
  const { scrollYProgress } = useScroll({
    target: displayRef,
    offset: ["end 10%", "end 0%"],
  });

  // 2) Mesma transição invertida:
  // ao terminar a seção escura, antes de Resultados.
  // Não interfere no WaveScrollOverlay.
  const { scrollYProgress: returnToLightProgress } = useScroll({
    target: darkSectionRef,
    offset: ["end 10%", "end 0%"],
  });

  // CORREÇÃO TYPESCRIPT:
  // Os valores retornados são números entre 0 e 1.
  // A tipagem explícita evita o erro "unknown".
  const darkness = useTransform(
    [scrollYProgress, returnToLightProgress],
    ([enterDark, exitDark]: number[]) => enterDark * (1 - exitDark),
  );

  // Preserva exatamente as cores originais.
  const backgroundColor = useTransform(
    darkness,
    [0, 1],
    ["#f4f4f4", "#1B1B1B"],
  );

  const overlayOpacity = darkness;

  return (
    <>
      <motion.main
        style={{ backgroundColor }}
        className="relative flex h-full w-full flex-col items-center overflow-hidden px-3 sm:px-5 md:px-8 2xl:px-[270px]"
      >
        <motion.div
          className={`pointer-events-none absolute inset-0 z-0 ${styles.bgLines}`}
          style={{ opacity: overlayOpacity }}
        />

        <div className="relative z-10 flex w-full flex-col items-center">
          <section
            id="projetos"
            className="w-full min-w-0 pt-16 sm:pt-28 md:pt-[140px]"
          >
            <h2 className="max-w-full text-[clamp(2.25rem,9vw,3.8rem)] font-medium leading-[1.06] tracking-[-0.055em] text-black sm:text-[clamp(3rem,7vw,7rem)]">
              Soluções sob medida.{" "}
              <span className="text-[#C9C9C9]">Resultados que importam.</span>
            </h2>

            <div className="mt-6 w-full sm:mt-10">
              <p className="max-w-[580px] text-sm leading-relaxed text-black/50 sm:text-lg md:text-2xl">
                <span className="sm:hidden">
                  Desenvolvo produtos digitais, integrações e automações sob
                  medida — da ideia à produção.
                </span>

                <span className="hidden sm:inline">
                  Transformando desafios de empresas em produtos digitais,
                  integrações e automações inteligentes. Do planejamento à
                  produção.
                </span>
              </p>
            </div>

            <div className="mt-7 hidden w-full justify-end sm:flex">
              <div className="inline-block">
                <div
                  ref={typeWriterRef}
                  className={`${fonts.geistmono} ${animated.typewriter} ${
                    isInView ? animated["typewriter-animate"] : ""
                  } text-end text-base font-semibold text-green-600 md:text-lg`}
                >
                  800 usuários diários · 50.000+ pacientes na base
                </div>
              </div>
            </div>

            <div className="mt-7 flex w-full flex-col justify-between gap-5 sm:mt-5 sm:gap-8 lg:flex-row lg:items-center">
              <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-wrap sm:items-center sm:gap-4 lg:flex-row">
                <a
                  href="https://wa.me/5512996100607"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-[52px] w-full items-center justify-center overflow-hidden rounded-full border border-[#747474] bg-gradient-to-b from-[#282828] to-[#1D1D1D] font-medium text-white transition-all duration-300 sm:h-[55px] sm:w-[200px]"
                >
                  <span className="absolute top-[14px] flex items-center justify-center gap-2 transition-all duration-300 group-hover:top-[-24px]">
                    Vamos conversar
                    <ArrowRightIcon size={16} color="white" />
                  </span>

                  <span className="absolute bottom-[-22px] transition-all duration-300 group-hover:bottom-[14px]">
                    Iniciar um projeto
                  </span>
                </a>

                <a
                  href="#resultados"
                  className="flex h-[52px] items-center justify-center rounded-full border border-zinc-400/40 bg-white px-5 font-medium text-neutral-900 transition-colors duration-200 hover:bg-zinc-100 sm:h-[55px]"
                >
                  Ver resultados
                </a>
              </div>

              <div className="hidden h-auto max-w-[300px] items-center gap-4 opacity-80 sm:flex sm:h-[70px] sm:max-w-[400px] sm:gap-6">
                <Image
                  src={imagel}
                  width={140}
                  height={100}
                  alt="Projeto LaudyCardio"
                />

                <Image
                  src={images}
                  width={160}
                  height={100}
                  alt="Projeto SysCare"
                />
              </div>
            </div>
          </section>

          <div ref={displayRef} className="w-full">
            <Display />
          </div>

          {/* Observa a borda final da área escura
              sem afetar os steps internos. */}
          <div ref={darkSectionRef} className="w-full">
            <Infos />
          </div>

          {/* A animação de fundo acontece no main.
              A folha de Resultados até Trajetória
              permanece branca durante o scroll. */}
          <div className="relative w-full min-w-0 shrink-0 border-x border-b border-zinc-400/30 bg-white md:w-[71.8vw]">
            <Impact />
            <Stack />
            <Journey />
          </div>
        </div>
      </motion.main>

      {/* Footer ocupa toda a largura da viewport. */}
      <Footer />
    </>
  );
}
