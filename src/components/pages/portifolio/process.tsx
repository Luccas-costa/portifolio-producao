'use client'
import WaveScrollOverlay from './ui/WaveScrollOverlay'
import React, { useRef } from 'react'
import { useInView } from 'framer-motion'
import fonts from '@/styles/globals/fonts.module.css'
import animated from '@/styles/globals/animated.module.css'
import InfiniteSlider from './ui/slider'
export default function Process() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  return (
    // Adicione 'relative' aqui para ancorar o overlay absoluto
    <div className="relative h-[250vh] w-full max-w-full overflow-x-hidden bg-[#1B1B1B] text-white">
      <div className="z-50">
        <WaveScrollOverlay breakpoints={[0, 800, 1500, 2200]} />
      </div>

      {/* Seu conteúdo real interativo vai aqui por cima. 
          Como o overlay tem pointer-events-none, tudo aqui será clicável! */}
      <div className="relative z-10 flex w-full max-w-full flex-col items-center gap-6 px-5 py-[120px]">
        <div className="inline-block">
          <div
            ref={ref}
            className={`${fonts.geistmono} ${animated.typewriter} ${isInView ? animated['typewriter-animate3'] : ''} font-medium text-[#f63a22]`}
          >
            Process
          </div>
        </div>
        <div className="w-full text-center text-5xl text-[3.5rem] font-medium text-white sm:w-[65%]">
          <span className="text-white/40">
            How I take you <br /> from
          </span>{' '}
          zero to launch
        </div>

        <div className="w-max-full w-full overflow-hidden">
          <InfiniteSlider />
        </div>

        <div className={`${fonts.geist} text-center text-lg text-white/60`}>
          <span className="text-white">Discover</span> what your goals are, who
          it{"'"}s for, and what <br />
          success looks like. We’ll align on what really matters <br /> before
          diving into design.
        </div>
      </div>
    </div>
  )
}
