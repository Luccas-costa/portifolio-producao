/* eslint-disable prettier/prettier */
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowClockwiseIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  GlobeIcon,
} from "@phosphor-icons/react";
import { Expand, ExternalLink, X } from "lucide-react";
import Testemunials from "./testemunial";
import CardsProject from "./cards-project";

type Project = {
  label: string;
  title: string;
  href: string;
  screenshot: string;
  description: string;
  hostname: string;
  logo: string;
};

// Os arquivos .webp estão em /public/portifolio (incluídos no ZIP).
// Os logos locais devem ficar na mesma pasta das capturas: /public/portifolio/.
const links: Project[] = [
  {
    label: "LaudyCardio",
    title: "LaudyCardio",
    href: "https://laudycardio.com.br/hotsite",
    hostname: "laudycardio.com.br",
    logo: "/portifolio/logolaudy.png",
    screenshot: "/portifolio/laudycardio.webp",
    description: "ECG, laudos e soluções para profissionais de saúde.",
  },
  {
    label: "Onet Sistemas",
    title: "Onet Sistemas",
    href: "https://onetsistemas.com/hp/HomeHts.html",
    hostname: "onetsistemas.com",
    logo: "/portifolio/logoonet.jpg",
    screenshot: "/portifolio/onetsistemas.webp",
    description: "Tecnologia e soluções digitais para saúde pública.",
  },
  {
    label: "SysCARE",
    title: "SysCARE",
    href: "https://syscare.onetsistemas.com/acesso",
    hostname: "syscare.onetsistemas.com",
    logo: "/portifolio/logosyscare.png",
    screenshot: "/portifolio/syscare.webp",
    description: "Plataforma digital de gestão para saúde pública.",
  },
  {
    label: "BVCore",
    title: "BVCore",
    href: "https://bvcore.com.br/DashboardG",
    hostname: "bvcore.com.br",
    logo: "/portifolio/logobvcore.svg",
    screenshot: "/portifolio/bvcore.webp",
    description: "Gestão clínica, agenda, financeiro e automações.",
  },
  {
    label: "TekoBag",
    title: "TekoBag",
    href: "https://teko-bag.vercel.app/",
    hostname: "teko-bag.vercel.app",
    logo: "/portifolio/logotekobag.jpg",
    screenshot: "/portifolio/tekobag.webp",
    description: "Experiência web e apresentação digital da marca.",
  },
];

function ProjectFavicon({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <GlobeIcon
        size={16}
        weight="regular"
        className="shrink-0 text-black/50"
      />
    );
  }

  return (
    // Logos locais em /public/portifolio. O <img> funciona para PNG, JPG e SVG,
    // sem solicitar favicons de domínios externos e sem configurar remotePatterns.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={project.logo}
      width={16}
      height={16}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className="size-4 shrink-0 rounded-[3px] object-contain"
      onError={() => setFailed(true)}
    />
  );
}

export default function Display() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const active = links[activeIndex];
  const hasScreenshot =
    !!active.screenshot && !failedImages.includes(active.screenshot);

  const prev = () => {
    setPreviewOpen(false);
    setActiveIndex((index) => (index - 1 + links.length) % links.length);
  };
  const next = () => {
    setPreviewOpen(false);
    setActiveIndex((index) => (index + 1) % links.length);
  };

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewOpen]);

  return (
    <section
      id="projetos-detalhes"
      className="mt-12 flex h-full w-full min-w-0 justify-center sm:mt-[140px]"
    >
      <div className="relative h-full w-full min-w-0 border border-zinc-400/30 bg-white pb-10 shadow-lg sm:pb-16 md:w-[80vw] md:pb-[120px]">
        {/* Marcadores originais do layout */}
        <div className="absolute hidden h-[26px] w-[1px] -translate-y-[13px] bg-black sm:block" />
        <div className="absolute hidden h-[1px] w-[20px] bg-black sm:block" />
        <div className="absolute right-0 hidden h-[26px] w-[1px] -translate-y-[13px] bg-black sm:block" />
        <div className="absolute right-0 hidden h-[1px] w-[20px] bg-black sm:block" />

        <div className="relative -top-6 left-1/2 flex w-[calc(100%_-_0.75rem)] min-w-0 -translate-x-1/2 flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_8px_24px_8px_#0000001a] sm:-top-[70px] sm:w-[calc(100%_-_2rem)] sm:rounded-2xl md:-top-[90px] md:min-h-[650px] md:w-[65vw] xl:min-h-[750px]">
          {/* Abas com os logos locais enviados pelo usuário */}
          <div className="flex min-h-[48px] min-w-0 items-center bg-[#F2F2F2] px-2 sm:min-h-[50px] sm:px-5">
            <div className="hidden size-3 rounded-full bg-red-500 sm:block" />
            <div className="mx-[6px] hidden size-3 rounded-full bg-yellow-500 sm:block" />
            <div className="hidden size-3 rounded-full bg-green-500 sm:block" />
            <div className="ml-0 flex min-w-0 max-w-full gap-1.5 overflow-x-auto overscroll-x-contain py-1 sm:ml-5 sm:gap-2">
              {links.map((project, index) => (
                <button
                  key={project.hostname}
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    setPreviewOpen(false);
                  }}
                  aria-label={`Ver projeto ${project.title}`}
                  aria-pressed={activeIndex === index}
                  className={`inline-flex h-8 shrink-0 items-center gap-2 rounded-lg border px-2.5 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs ${
                    activeIndex === index
                      ? "border-black/10 bg-white text-black shadow-sm"
                      : "border-transparent text-black/55 hover:bg-white/70 hover:text-black"
                  }`}
                >
                  <ProjectFavicon project={project} />
                  <span className="whitespace-nowrap">{project.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Barra de navegação com URL verdadeira e link externo */}
          <div className="mt-2 flex min-w-0 items-center gap-2 px-2 sm:px-5">
            <button
              type="button"
              aria-label="Projeto anterior"
              onClick={prev}
              className="shrink-0"
            >
              <ArrowLeftIcon size={14} color="black" weight="bold" />
            </button>
            <button
              type="button"
              aria-label="Próximo projeto"
              onClick={next}
              className="shrink-0"
            >
              <ArrowRightIcon size={14} color="black" weight="bold" />
            </button>
            <button
              type="button"
              aria-label="Voltar ao primeiro projeto"
              onClick={() => {
                setActiveIndex(0);
                setPreviewOpen(false);
              }}
              className="shrink-0"
            >
              <ArrowClockwiseIcon size={14} color="black" weight="bold" />
            </button>
            <a
              href={active.href}
              target="_blank"
              rel="noopener noreferrer"
              title={`Abrir ${active.title} em uma nova aba`}
              className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full border border-black/10 bg-[#F2F2F2] px-3 text-xs text-black hover:bg-[#E8E8E8] sm:text-sm"
            >
              <ProjectFavicon key={active.hostname} project={active} />
              <span className="min-w-0 flex-1 truncate">
                {active.href.replace(/^https?:\/\//, "")}
              </span>
              <ExternalLink size={14} className="shrink-0 text-black/50" />
            </a>
          </div>

          {/* Proporção FIXA em TODAS as telas. object-contain = nunca corta e nunca distorce. */}
          <div className="group relative mx-auto mb-[10px] mt-2 aspect-video w-[calc(100%_-_12px)] overflow-hidden rounded-xl bg-[#F7F7F7] p-[3px] sm:w-[98%] sm:p-[4px]">
            <div className="relative size-full overflow-hidden rounded-lg bg-white">
              {hasScreenshot ? (
                <Image
                  key={active.screenshot}
                  src={active.screenshot}
                  alt={`Captura de tela do projeto ${active.title}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 65vw"
                  className="object-contain object-center"
                  onError={() =>
                    setFailedImages((old) =>
                      old.includes(active.screenshot)
                        ? old
                        : [...old, active.screenshot],
                    )
                  }
                />
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_top,_#f8f8f8,_#e7e7e7)] p-5 text-center text-black">
                  <div className="text-[clamp(1.7rem,4vw,4rem)] font-semibold tracking-tight">
                    {active.title}
                  </div>
                  <p className="max-w-[430px] text-xs text-black/55 sm:text-base">
                    {active.description}
                  </p>
                </div>
              )}
            </div>
            {hasScreenshot && (
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="absolute bottom-3 right-3 z-10 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/10 bg-white/95 px-3 text-xs font-medium text-[#171717] shadow-lg backdrop-blur sm:hidden"
                aria-label={`Ampliar imagem do projeto ${active.title}`}
              >
                <Expand size={14} /> Ampliar tela
              </button>
            )}
          </div>
          <div className="flex flex-col gap-1 px-3 pb-5 text-xs leading-relaxed text-black/55 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:text-sm">
            <p>
              <span className="font-semibold text-black/85">
                {active.title}
              </span>
              <span className="px-1.5 text-black/25">/</span>
              {active.description}
            </p>
            <a
              href={active.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-medium text-black/70 hover:text-black"
            >
              Visitar site <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {/* Identificação discreta logo abaixo do navegador */}
        <div className="relative -mt-2 px-4 pb-8 text-center sm:-mt-8 sm:pb-12 md:-mt-12">
          <p className="text-xs font-medium tracking-[0.015em] text-black/65 sm:text-sm">
            Projetos dos quais participo
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-black/35 sm:text-xs">
            Desenvolvimento e colaboração em soluções reais.
          </p>
        </div>

        <div className="relative hidden sm:block">
          <Testemunials />
          <div className="absolute z-40 hidden h-[26px] w-[1px] -translate-y-[13px] bg-black sm:block" />
          <div className="absolute z-40 hidden h-[1px] w-[20px] bg-black sm:block" />
          <div className="absolute right-0 z-40 hidden h-[26px] w-[1px] -translate-y-[13px] bg-black sm:block" />
          <div className="absolute right-0 z-40 hidden h-[1px] w-[20px] bg-black sm:block" />
        </div>
        <CardsProject />
      </div>

      {previewOpen && hasScreenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Imagem ampliada: ${active.title}`}
          className="fixed inset-0 z-[120] flex flex-col bg-[#111]/95 p-3 text-white sm:hidden"
        >
          <div className="flex items-center justify-between gap-4 pb-3 pt-[max(env(safe-area-inset-top),1rem)]">
            <span className="min-w-0 truncate text-sm font-semibold">
              {active.title}
            </span>
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              aria-label="Fechar imagem ampliada"
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10"
            >
              <X size={22} />
            </button>
          </div>
          <div className="flex flex-1 items-center overflow-auto rounded-xl border border-white/10 bg-white/5">
            <div className="min-w-[620px] px-3">
              <Image
                src={active.screenshot}
                alt={`Tela completa do projeto ${active.title}`}
                width={1919}
                height={1079}
                className="h-auto w-full rounded-lg object-contain"
              />
            </div>
          </div>
          <p className="pb-[max(env(safe-area-inset-bottom),0.8rem)] pt-3 text-center text-xs text-white/55">
            Deslize horizontalmente para explorar a tela
          </p>
        </div>
      )}
    </section>
  );
}
