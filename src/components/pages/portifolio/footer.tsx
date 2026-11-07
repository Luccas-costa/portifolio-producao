/* eslint-disable prettier/prettier */
"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRightIcon, ArrowUpIcon } from "@phosphor-icons/react";
import fonts from "@/styles/globals/fonts.module.css";

export default function Footer() {
  const [hora, setHora] = useState("");
  useEffect(() => {
    const atualizarHora = () =>
      setHora(
        new Intl.DateTimeFormat("pt-BR", {
          timeZone: "America/Sao_Paulo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    atualizarHora();
    const interval = setInterval(atualizarHora, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      id="contato"
      className={`relative left-1/2 isolate z-20 w-screen -translate-x-1/2 overflow-hidden bg-white text-[#1b1b1b] ${fonts.geist}`}
      style={{ backgroundColor: "#F4F4F4", color: "#1b1b1b" }}
    >
      <div className="mx-auto flex max-w-[1500px] flex-col gap-7 border-t border-black/10 px-5 pb-10 pt-12 sm:gap-10 sm:pb-12 sm:pb-16 sm:pt-14 sm:pt-20 md:px-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className={`${fonts.geistmono} text-sm text-[#f63a22]`}>
            Próxima ideia
          </span>
          <h2 className="mt-5 max-w-full text-[clamp(2.25rem,9vw,3.5rem)] font-medium leading-[1.09] tracking-[-0.055em] sm:text-[clamp(2.7rem,5.5vw,6.2rem)]">
            <span className="sm:hidden">
              Tem uma ideia?
              <br />
              <span className="text-black/30">Vamos criar juntos.</span>
            </span>
            <span className="hidden sm:inline">
              Tem um desafio?
              <br />
              <span className="text-black/30">Vamos construir a solução.</span>
            </span>
          </h2>
        </div>
        <a
          href="https://wa.me/5512996100607"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[54px] w-full items-center justify-center gap-4 self-start rounded-full bg-[#1b1b1b] px-7 font-medium text-white transition-colors hover:bg-[#f63a22] sm:min-h-[60px] sm:w-auto lg:self-end"
        >
          Entrar em contato{" "}
          <ArrowUpRightIcon
            size={21}
            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>
      </div>
      <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-4 border-t border-black/10 px-5 py-6 text-xs text-black/55 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 sm:py-7 sm:text-sm md:px-12">
        <div>
          Lucas Costa © {new Date().getFullYear()} · Feito com código, design e
          propósito.
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-7">
          <span>Brasil · {hora || "--:--"}</span>
          <a
            className="transition-colors hover:text-[#f63a22]"
            href="mailto:lucaspcosta70@gmail.com"
          >
            E-mail
          </a>
          <a
            className="transition-colors hover:text-[#f63a22]"
            href="tel:+5512996100607"
          >
            Telefone
          </a>
          <a
            className="inline-flex items-center gap-1 transition-colors hover:text-[#f63a22]"
            href="#inicio"
          >
            Voltar ao topo <ArrowUpIcon size={14} />
          </a>
        </div>
      </div>
      {/* Nome em SVG textual: ocupa 100vw sem depender da imagem antiga do footer. */}
      <div
        aria-label="Lucas"
        className="relative w-screen translate-x-[-12px] overflow-hidden px-0 leading-none"
      >
        <svg
          viewBox="0 0 1000 235"
          preserveAspectRatio="none"
          className="block h-auto w-screen"
          role="img"
          aria-label="LUCAS"
          xmlns="http://www.w3.org/2000/svg"
        >
          <text
            x="0"
            y="209"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="250"
            fontWeight="900"
            letterSpacing="-15"
            fill="#1b1b1b"
          >
            LUCAS
          </text>
        </svg>
      </div>
    </footer>
  );
}
