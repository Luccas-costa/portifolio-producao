/* eslint-disable prettier/prettier */
"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const items = [
  { label: "Projetos", href: "#projetos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Método", href: "#metodo" },
  { label: "Contato", href: "#contato" },
];
type Rect = { left: number; top: number; width: number; height: number };

export default function BubbleNav() {
  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverRect, setHoverRect] = useState<Rect | null>(null);
  const [activeRect, setActiveRect] = useState<Rect | null>(null);
  function getRect(el: HTMLElement): Rect {
    const navRect = navRef.current!.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    return {
      left: rect.left - navRect.left,
      top: rect.top - navRect.top,
      width: rect.width,
      height: rect.height,
    };
  }
  useEffect(() => {
    const el = linkRefs.current[activeIndex];
    if (el) setActiveRect(getRect(el));
  }, [activeIndex]);
  return (
    <div
      ref={navRef}
      className="relative mx-auto w-fit max-w-[95vw] rounded-full border border-neutral-600 bg-gradient-to-b from-[#141414] to-[#242424] p-[4px] shadow-[inset_7px_0_7px_black]"
    >
      {activeRect && (
        <motion.div
          className="absolute z-20 rounded-full bg-gradient-to-b from-[#f2f2f2] to-[#b3b3b3] shadow-[inset_0_1.5px_5px_#fff]"
          animate={activeRect}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      {hoverRect && (
        <motion.div
          className="absolute z-10 rounded-full bg-gradient-to-b from-[#3f3f3f] to-[#212121] shadow-[inset_0_1.5px_5px_#ffffff29]"
          animate={hoverRect}
          transition={{ duration: 0.2 }}
        />
      )}
      <nav
        className="relative z-30 flex text-white"
        onMouseLeave={() => setHoverRect(null)}
      >
        {items.map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            ref={(el) => {
              linkRefs.current[index] = el;
            }}
            onClick={() => setActiveIndex(index)}
            onMouseEnter={() => {
              const el = linkRefs.current[index];
              if (el) setHoverRect(getRect(el));
            }}
            className={`relative px-3 py-3 text-xs transition-colors sm:px-6 sm:text-base lg:px-8 lg:py-3.5 lg:text-[21px] ${activeIndex === index ? "text-black" : "text-white"}`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
