/* eslint-disable prettier/prettier */
"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import IndexDesktop from "home/index-desktop";
import IndexMobile from "home/index-mobile";
import IntroAnimationUse from "@/components/ui/intro/intro-animation-use";

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);
  const [isintro, setIsintro] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Função para verificar o tamanho da tela
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Adiciona o event listener no resize
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    // Remove o event listener quando o componente desmonta
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsintro(false);
      router.push("/portifolio"); // Redireciona após o tempo da animação
    }, 1500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <>
      {isintro ? (
        <IntroAnimationUse />
      ) : (
        <div className="h-screen w-screen bg-black pt-[65px] text-white">
          {isMobile ? <IndexMobile /> : <IndexDesktop />}
        </div>
      )}
    </>
  );
}
