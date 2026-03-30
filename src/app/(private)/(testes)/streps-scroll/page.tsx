/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

export default function ScrollSpyPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  const steps = [1, 2, 3, 4]
  const [currentStep, setCurrentStep] = useState(1)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const stepId = entry.target.getAttribute('data-step')
          if (stepId) setCurrentStep(Number(stepId))
        }
      })
    }

    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
    })

    document.querySelectorAll('.step-section').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative bg-[#111111] font-sans text-white"
    >
      <ScrollIndicator
        currentStep={currentStep}
        scrollYProgress={scrollYProgress}
      />

      <main>
        {steps.map((step) => (
          <section
            key={step}
            data-step={step}
            className="step-section flex h-screen flex-col items-center justify-center border-b border-[#222]"
          >
            <h1 className="text-5xl font-bold tracking-tighter">
              Conteúdo do Step {step}
            </h1>
            <p className="mt-4 max-w-md text-center text-gray-400">
              Vá descendo a página e repare no indicador lateral.
            </p>
          </section>
        ))}
      </main>
    </div>
  )
}

function ScrollIndicator({
  currentStep,
  scrollYProgress,
}: {
  currentStep: number
  scrollYProgress: any
}) {
  const totalTicks = 80
  const ticks = Array.from({ length: totalTicks })

  return (
    // Mudamos 'absolute' para 'fixed' e 'h-full' para 'h-screen'
    <div className="fixed right-10 top-0 z-50 flex h-screen flex-col items-end py-20">
      <div className="relative flex flex-col items-end gap-[12px]">
        <IndicatorLabel
          scrollYProgress={scrollYProgress}
          currentStep={currentStep}
        />

        {ticks.map((_, i) => (
          <Tick
            key={i}
            index={i}
            total={totalTicks}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </div>
  )
}

function Tick({
  index,
  total,
  scrollYProgress,
}: {
  index: number
  total: number
  scrollYProgress: any
}) {
  const position = index / (total - 1)

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    mass: 0.4,
  })

  // distância da barra até o centro da onda
  const distance = useTransform(smoothProgress, (p) => {
    return Math.abs(p - position)
  })

  // largura das barras
  const width = useTransform(
    distance,
    [0, 0.015, 0.03, 0.045, 0.06],
    [
      '95px', // centro
      '60px', // 1ª vizinha
      '40px', // 2ª vizinha
      '38px', // 3ª vizinha
      '35px', // resto
    ],
  )

  // cor das barras
  const backgroundColor = useTransform(
    distance,
    [0, 0.015, 0.03, 0.045, 0.06],
    [
      '#ff3b1a', // vermelho
      '#d93a23',
      '#a33a2f',
      '#5a3636',
      '#2a2a2a', // cinza
    ],
  )

  const opacity = useTransform(distance, [0, 0.06], [1, 0.4])

  return (
    <motion.div
      style={{
        width,
        backgroundColor,
        opacity,
      }}
      className="h-[2px] origin-right rounded-full"
    />
  )
}

function IndicatorLabel({
  scrollYProgress,
  currentStep,
}: {
  scrollYProgress: any
  currentStep: number
}) {
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    mass: 0.4,
  })

  const top = useTransform(smoothProgress, [0, 1], ['0%', '100%'])

  return (
    <motion.div
      style={{ top }}
      className="absolute right-[100px] flex -translate-y-1/2 items-center gap-3 whitespace-nowrap text-sm font-medium text-[#ff3b1a]"
    >
      <span>Step {currentStep}</span>
    </motion.div>
  )
}
