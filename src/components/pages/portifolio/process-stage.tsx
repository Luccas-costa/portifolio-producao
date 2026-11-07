/* eslint-disable prettier/prettier */
"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRightIcon, CheckCircleIcon } from "@phosphor-icons/react";
import fonts from "@/styles/globals/fonts.module.css";
import animated from "@/styles/globals/animated.module.css";

type ProcessStageProps = {
  number: "02" | "03" | "04";
  label: string;
  title: string;
  mutedTitle: string;
  description: string;
  deliverable: string;
  points: readonly { title: string; detail: string }[];
  illustration: React.ReactNode;
};

/**
 * Layout reutilizável dos passos escuros.
 * Não contém useScroll, useTransform ou scroll handlers: as transições da
 * página e a régua WaveScrollOverlay seguem sob responsabilidade original.
 */
export default function ProcessStage({
  number,
  label,
  title,
  mutedTitle,
  description,
  deliverable,
  points,
  illustration,
}: ProcessStageProps) {
  const labelRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(labelRef, { once: true, amount: 0.3 });

  return (
    <div
      id={`passo-${number}`}
      className="relative z-10 flex min-h-0 w-full items-center px-4 py-10 sm:min-h-[700px] sm:px-9 sm:py-16 lg:pl-28 lg:pr-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="mx-auto w-full max-w-[990px]"
      >
        <div className="mb-5 flex justify-center">
          <div className="relative inline-block align-top">
            <span
              aria-hidden="true"
              className={`${fonts.geistmono} invisible block whitespace-nowrap font-medium`}
            >
              {label}
            </span>
            <div
              ref={labelRef}
              className={`${fonts.geistmono} ${animated.typewriter} ${isInView ? animated["typewriter-animate3"] : ""} absolute left-0 top-0 whitespace-nowrap font-medium text-[#f63a22]`}
            >
              {label}
            </div>
          </div>
        </div>

        <h3 className="mx-auto max-w-[900px] text-center text-[clamp(2rem,4.1vw,3.4rem)] font-medium leading-[1.12] tracking-tight text-white">
          {title} <span className="text-white/40">{mutedTitle}</span>
        </h3>
        <p
          className={`${fonts.geist} mx-auto mt-5 max-w-[730px] text-center text-base leading-relaxed text-white/55 md:text-lg`}
        >
          {description}
        </p>

        <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 sm:mt-9 sm:gap-4 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div className="flex min-w-0 flex-col justify-between rounded-[18px] border border-white/10 bg-white/[0.045] p-4 sm:p-6 md:p-7">
            <div>
              <div className="mb-7 flex items-center justify-between">
                <span className={`${fonts.geistmono} text-xs text-[#f63a22]`}>
                  ETAPA {number} / 04
                </span>
                <ArrowUpRightIcon size={20} className="text-white/35" />
              </div>
              <div className="space-y-4 sm:space-y-6">
                {points.map((point, index) => (
                  <div key={point.title} className="flex gap-4">
                    <span
                      className={`${fonts.geistmono} shrink-0 pt-1 text-xs text-[#f63a22]`}
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <h4 className="text-base font-medium text-white">
                        {point.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-white/45">
                        {point.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex items-start gap-2 border-t border-white/10 pt-5 text-sm text-white/65">
              <CheckCircleIcon
                className="mt-0.5 shrink-0 text-[#f63a22]"
                size={17}
                weight="fill"
              />
              <span>
                <strong className="font-medium text-white">Entrega:</strong>{" "}
                {deliverable}
              </span>
            </div>
          </div>

          <div className="group relative flex min-h-[220px] min-w-0 flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[#242424] sm:min-h-[300px]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className={`${fonts.geistmono} text-xs text-white/40`}>
                VISUALIZAÇÃO / {number}
              </span>
              <span className="flex items-center gap-2 text-xs text-white/50">
                <span className="size-1.5 rounded-full bg-[#f63a22]" />{" "}
                Interativo
              </span>
            </div>
            <div
              className="relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-5"
              style={
                {
                  "--hairline-plate": "#242424",
                  "--hairline-hi": "#f63a22",
                  "--hairline-edge": "#e5e5e5",
                  "--hairline-mid": "#8a8a8a",
                  "--hairline-lo": "#454545",
                  "--hairline-stroke": "1.05",
                } as React.CSSProperties
              }
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(246,58,34,0.075),transparent_60%)]" />
              <div className="relative w-full max-w-[330px] transition-transform duration-500 sm:max-w-[420px] sm:group-hover:scale-[1.025]">
                {illustration}
              </div>
            </div>
            <div
              className={`${fonts.geistmono} border-t border-white/10 px-5 py-3 text-[11px] text-white/35`}
            >
              <span className="sm:hidden">Ilustração interativa</span>
              <span className="hidden sm:inline">
                Passe o mouse sobre a ilustração
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
