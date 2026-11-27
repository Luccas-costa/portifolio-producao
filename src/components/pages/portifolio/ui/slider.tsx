'use client'

import React from 'react'
import fonts from '@/styles/globals/fonts.module.css'

const rows = [
  [
    'Qual é o usuário ideal?',
    'Sua equipe precisará de treinamento?',
    'Como se define o sucesso?',
    'Qual é o objetivo principal do novo site?',
    'Que problema estamos resolvendo?',
    'Qual o principal diferencial competitivo?',
  ],
  [
    'Que tipo de informação os usuários estão procurando?',
    'Há algum site que você admire?',
    'Como se define o sucesso?',
    'Quais são os principais concorrentes?',
    'Como será medido o ROI do projeto?',
    'Existem integrações necessárias?',
  ],
  [
    'Quais são os principais concorrentes?',
    'Como você descreveria sua marca em 3 palavras?',
    'Quem estará envolvido nas aprovações ou revisões?',
    'Qual é o orçamento disponível para o projeto?',
    'Qual o tom de voz da marca?',
  ],
  [
    'Qual é o objetivo principal do novo site?',
    'Como você quer que os usuários se sintam?',
    'Existem diferentes tipos de usuários?',
    'Qual é o prazo de entrega esperado?',
    'Quais são as métricas de conversão?',
  ],
]

const MarqueeRow = ({
  items,
  direction = 'left',
  speed = '40s',
}: {
  items: string[]
  direction?: 'left' | 'right'
  speed?: string
}) => {
  const duplicatedItems = [...items, ...items, ...items, ...items]

  return (
    <div
      className='flex w-max'
      style={{ animation: `scroll-${direction} ${speed} linear infinite` }}
    >
      {duplicatedItems.map((item, idx) => (
        <div
          key={idx}
          className={`${fonts.geist} mx-2 flex-shrink-0 cursor-pointer rounded-[3rem] border border-white/10 bg-transparent px-[1rem] py-[0.5rem] text-sm text-white/40 transition-all duration-300 hover:border-[#812A1F] hover:bg-[#812A1F] hover:text-black`}
        >
          {item}
        </div>
      ))}
    </div>
  )
}

export default function InfiniteSlider() {
  return (
    // Atualizado o mask-image para esconder 280px exatos e aplicar um fade de 70px (até 350px)
    // Em ui/slider.tsx (InfiniteSlider)

    <section className='relative flex w-full flex-col gap-3 overflow-hidden pb-6 pt-10 [mask-image:linear-gradient(to_right,transparent_0px,transparent_280px,black_350px,black_calc(100%-350px),transparent_calc(100%-280px),transparent_100%)]'>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes scroll-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
        `,
        }}
      />

      <MarqueeRow items={rows[0]} direction='left' speed='250s' />
      <MarqueeRow items={rows[1]} direction='right' speed='270s' />
      <MarqueeRow items={rows[2]} direction='left' speed='260s' />
      <MarqueeRow items={rows[3]} direction='right' speed='280s' />
    </section>
  )
}
