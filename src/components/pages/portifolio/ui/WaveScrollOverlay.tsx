/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  MotionValue,
} from 'framer-motion'

interface WaveScrollOverlayProps {
  breakpoints: number[]
}

export default function WaveScrollOverlay({
  breakpoints,
}: WaveScrollOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentStep, setCurrentStep] = useState(1)

  // ADICIONADO: Estado para guardar a altura do container pai em pixels
  const [containerHeight, setContainerHeight] = useState(0)

  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })

  useMotionValueEvent(scrollY, 'change', () => {
    if (!containerRef.current) return
    const relativeScroll =
      -containerRef.current.getBoundingClientRect().top + window.innerHeight / 2

    let step = 1
    for (let i = breakpoints.length - 1; i >= 0; i--) {
      if (relativeScroll >= breakpoints[i]) {
        step = i + 1
        break
      }
    }
    setCurrentStep(step)
  })

  // ADICIONADO: Mede a altura exata do componente pai
  useEffect(() => {
    if (!containerRef.current) return

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerHeight(entry.contentRect.height)
      }
    })

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-50"
    >
      <motion.div className="h-full w-full overflow-hidden">
        <ScrollIndicator
          currentStep={currentStep}
          scrollYProgress={scrollYProgress}
          containerHeight={containerHeight} // Passando a altura
        />
      </motion.div>
    </div>
  )
}

function ScrollIndicator({
  currentStep,
  scrollYProgress,
  containerHeight,
}: {
  currentStep: number
  scrollYProgress: MotionValue<number>
  containerHeight: number
}) {
  const totalTicks =
    containerHeight > 0 ? Math.floor((containerHeight - 160) / 14) : 80
  const ticks = Array.from({ length: totalTicks })

  return (
    <div className="absolute left-4 top-0 flex h-full flex-col items-start gap-[12px] py-4">
      <div className="relative flex h-full flex-col items-start gap-[12px]">
        <IndicatorLabel
          scrollYProgress={scrollYProgress}
          currentStep={currentStep}
          totalTicks={totalTicks} // ADICIONADO AQUI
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
  scrollYProgress: MotionValue<number>
}) {
  const position = index / (total - 1)

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    mass: 0.4,
  })

  const distance = useTransform(smoothProgress, (p) => Math.abs(p - position))

  const width = useTransform(
    distance,
    [0, 0.015, 0.03, 0.045, 0.06],
    ['95px', '42px', '38px', '35px', '30x'],
  )

  const backgroundColor = useTransform(
    distance,
    [0, 0.015, 0.03, 0.045, 0.06],
    ['#ff3b1a', '#c13a28', '#8a3832', '#4a3536', '#2c2c2c'],
  )

  const tickOpacity = useTransform(distance, [0, 0.06], [1, 0.4])

  return (
    <motion.div
      style={{
        width,
        backgroundColor,
        opacity: tickOpacity,
      }}
      className="h-[2px] origin-left rounded-full"
    />
  )
}

function IndicatorLabel({
  scrollYProgress,
  currentStep,
  totalTicks, // ADICIONADO AQUI
}: {
  scrollYProgress: MotionValue<number>
  currentStep: number
  totalTicks: number // ADICIONADO AQUI
}) {
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    mass: 0.4,
  })

  // ADICIONADO: A distância exata em pixels do primeiro ao último tracinho.
  // Multiplicamos por 14 porque são 12px de gap + 2px da própria barra.
  const maxDistance = (totalTicks - 1) * 14

  // ATUALIZADO: Vai de 0px até a distância exata em pixels (em vez de 100%)
  const top = useTransform(smoothProgress, [0, 1], ['0px', `${maxDistance}px`])

  return (
    <motion.div
      style={{ top }}
      // Trocamos o translate-y-1/2 por um ajuste fino para centralizar com a barra de 2px
      className="absolute left-[100px] flex -translate-y-[calc(50%-1px)] items-center gap-3 whitespace-nowrap text-sm font-medium text-[#ff3b1a]"
    >
      <span>Step {currentStep}</span>
    </motion.div>
  )
}
