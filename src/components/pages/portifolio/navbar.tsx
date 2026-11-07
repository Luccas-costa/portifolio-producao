/* eslint-disable prettier/prettier */
"use client";

import * as React from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const EMAIL = "lucascosta70@gmail.com";
const WHATSAPP = "https://wa.me/5512996100607";

const projects = [
  {
    title: "LaudyCardio",
    href: "#case-laudycardio",
    description:
      "Healthtech, IA aplicada a ECG e redução de 80% no tempo do laudo.",
  },
  {
    title: "BVCore",
    href: "#case-bvcore",
    description: "Gestão clínica, automação e economia mensal estimada.",
  },
  {
    title: "Outros projetos",
    href: "#projetos-detalhes",
    description: "SysCare, Mundo Madame e Teko-Bag.",
  },
];

const contact = [
  {
    title: "E-mail",
    href: `mailto:${EMAIL}`,
    description:
      "Vamos conversar sobre seu projeto ou uma oportunidade profissional.",
  },
  {
    title: "Telefone / WhatsApp",
    href: WHATSAPP,
    description: "Entre em contato diretamente pelo WhatsApp.",
  },
  {
    title: "Resultados",
    href: "#resultados",
    description: "Conheça resultados de automação e inteligência artificial.",
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const mobileLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Projetos", href: "#projetos-detalhes" },
    { label: "Soluções", href: "#solucoes" },
    { label: "Método", href: "#metodo" },
    { label: "Resultados", href: "#resultados" },
    { label: "Sobre mim", href: "#sobre" },
    { label: "Contato", href: WHATSAPP },
  ];

  return (
    <>
      {/* NAVBAR MOBILE */}
      <div className="relative z-[80] flex w-full items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#171b1b]/95 p-2.5 shadow-xl backdrop-blur-xl md:hidden">
        <a
          href="#inicio"
          className="flex min-h-11 items-center px-3 text-base font-semibold tracking-tight text-white"
          onClick={() => setMobileOpen(false)}
        >
          Lucas<span className="text-[#60E093]">.</span>
        </a>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            aria-controls="lucas-mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex size-11 items-center justify-center rounded-xl bg-white text-[#151515]"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* MENU MOBILE */}
      {mobileOpen && (
        <nav
          id="lucas-mobile-nav"
          aria-label="Menu principal"
          className="absolute inset-x-0 top-[calc(100%+8px)] z-[80] overflow-hidden rounded-2xl border border-white/15 bg-[#171b1b]/95 p-2 shadow-2xl backdrop-blur-xl md:hidden"
        >
          {mobileLinks.map(({ label, href }) => {
            const isExternal = href.startsWith("https://");

            return (
              <a
                key={href}
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center justify-between rounded-xl px-4 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 focus-visible:bg-white/10"
              >
                {label}
                <ArrowUpRight size={15} className="text-white/40" />
              </a>
            );
          })}
        </nav>
      )}

      {/* NAVBAR DESKTOP */}
      <div className="hidden md:block">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link href="#inicio">Início</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* PROJETOS */}
            <NavigationMenuItem className="hidden md:flex">
              <NavigationMenuTrigger>Projetos</NavigationMenuTrigger>

              <NavigationMenuContent>
                <ul className="grid w-[420px] gap-2 p-3 md:w-[520px] md:grid-cols-2 lg:w-[620px]">
                  {projects.map((item) => (
                    <ListItem
                      key={item.title}
                      title={item.title}
                      href={item.href}
                    >
                      {item.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link href="#solucoes">Soluções</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link href="#metodo">Método</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link href="#sobre">Sobre</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* CONTATO */}
            <NavigationMenuItem className="hidden md:flex">
              <NavigationMenuTrigger>Contato</NavigationMenuTrigger>

              <NavigationMenuContent>
                <ul className="grid w-[420px] gap-2 p-3 md:w-[520px] md:grid-cols-2 lg:w-[620px]">
                  {contact.map((item) => (
                    <ListItem
                      key={item.title}
                      title={item.title}
                      href={item.href}
                    >
                      {item.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & {
  title: string;
  href: string;
}) {
  const isExternal = href.startsWith("https://");

  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="block rounded-lg p-3 transition-colors hover:bg-white/10"
        >
          <div className="text-sm font-medium text-white">{title}</div>

          <p className="line-clamp-2 text-sm text-white/60">{children}</p>
        </a>
      </NavigationMenuLink>
    </li>
  );
}
