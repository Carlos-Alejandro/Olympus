import { cubicBezier, useScroll, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Container } from '../../components/ui/Container.tsx'
import type { Principle } from '../../data/about.ts'

/** Punto del scroll en el que entra cada principio, y final del recorrido. */
const starts = [0, 0.26, 0.62]
const WIPE = 0.16
const TEXT_IN = 0.1
const TEXT_OUT = 0.07

const ease = cubicBezier(0.65, 0, 0.35, 1)

interface StepProps {
  principle: Principle
  index: number
  progress: MotionValue<number>
}

/** Fotografía a sangre que barre la anterior de derecha a izquierda. */
function Scene({ principle, index, progress }: StepProps) {
  const start = starts[index]
  const isFirst = index === 0
  const clipPath = useTransform(
    progress,
    [start, start + WIPE],
    [isFirst ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 0% 100%)', 'inset(0% 0% 0% 0%)'],
    { ease },
  )
  const scale = useTransform(progress, [start, Math.min(start + 0.5, 1)], [1.25, 1])

  return (
    <m.div style={{ clipPath }} className="absolute inset-0 overflow-hidden bg-background">
      <m.img
        {...principle.photo}
        alt=""
        loading="lazy"
        style={{ scale }}
        className="size-full object-cover object-[70%_50%]"
      />
      {/* Misma luz que la hero, y sombra para que el texto se lea sobre cualquier foto */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_40%,var(--color-accent),transparent_60%)] opacity-80 mix-blend-color" />
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 via-55% to-background/75 lg:via-background/15" />
      <div className="absolute inset-0 hidden bg-linear-to-r from-background/70 to-transparent to-60% md:block" />
    </m.div>
  )
}

function Caption({ principle, index, progress }: StepProps) {
  const start = starts[index]
  const next = starts[index + 1]
  const enter = index === 0 ? [] : [start + 0.05, start + 0.05 + TEXT_IN]
  const exit = next === undefined ? [] : [next, next + TEXT_OUT]
  const stops = [...enter, ...exit]
  const y = useTransform(progress, stops, [
    ...(enter.length ? ['115%', '0%'] : []),
    ...(exit.length ? ['0%', '-115%'] : []),
  ])
  const opacity = useTransform(progress, stops, [...(enter.length ? [0, 1] : []), ...(exit.length ? [1, 0] : [])])

  return (
    <li className="col-start-1 row-start-1 flex flex-col justify-end gap-4 md:landscape:flex-row md:landscape:items-end md:landscape:justify-between md:landscape:gap-12">
      <h3 className="shrink-0 overflow-hidden text-[clamp(2.75rem,min(14vw,17svh),12rem)] leading-none tracking-tight md:landscape:max-w-[50vw] lg:landscape:max-w-[62vw] md:landscape:text-[clamp(2.75rem,min(8.5vw,17svh),12rem)]">
        {/* El margen superior deja sitio a las tildes dentro de la máscara */}
        <m.span style={{ y }} className="block pt-[0.16em]">
          {principle.title}
        </m.span>
      </h3>
      <m.p
        style={{ opacity }}
        className="max-w-[46ch] text-base leading-relaxed md:landscape:max-w-[34ch] lg:pb-2 lg:text-xl lg:leading-relaxed"
      >
        {principle.description}
      </m.p>
    </li>
  )
}

function ProgressBar({ index, progress }: Omit<StepProps, 'principle'>) {
  const scaleX = useTransform(progress, [starts[index], starts[index + 1] ?? 1], [0, 1])

  return (
    <div className="h-1 flex-1 bg-foreground/25">
      <m.div style={{ scaleX }} className="size-full origin-left bg-accent" />
    </div>
  )
}

interface PrinciplesScrollProps {
  heading: ReactNode
  principles: Principle[]
}

/** Escena fija en pantalla: el scroll pasa de un principio al siguiente. */
export function PrinciplesScroll({ heading, principles }: PrinciplesScrollProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })
  // Valor derivado a propósito: Motion acelera el original con un rango distinto y descuadra foto y texto
  const progress = useTransform(() => scrollYProgress.get())

  return (
    <div ref={trackRef} className="relative h-[280svh]">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20 pb-24 md:pb-6 lg:pt-28 lg:pb-10">
        <div aria-hidden="true" className="absolute inset-0">
          {principles.map((principle, index) => (
            <Scene key={principle.title} principle={principle} index={index} progress={progress} />
          ))}
        </div>
        <Container>
          <div className="relative">{heading}</div>
        </Container>
        <div className="relative mt-auto">
          <Container>
            <ul className="grid md:pr-14 lg:pr-0">
              {principles.map((principle, index) => (
                <Caption key={principle.title} principle={principle} index={index} progress={progress} />
              ))}
            </ul>
            <div aria-hidden="true" className="mt-6 flex gap-2 md:pr-18 lg:mt-10 lg:pr-20">
              {principles.map(({ title }, index) => (
                <ProgressBar key={title} index={index} progress={progress} />
              ))}
            </div>
          </Container>
        </div>
      </div>
    </div>
  )
}
