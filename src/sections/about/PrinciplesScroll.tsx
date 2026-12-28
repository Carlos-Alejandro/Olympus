import { useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Container } from '../../components/ui/Container.tsx'
import type { Principle } from '../../data/about.ts'
import { useScrollStep } from '../../hooks/useScrollStep.ts'

interface StepProps {
  principle: Principle
  index: number
  /** Principio en pantalla. */
  step: number
}

/** Fotografía a sangre que barre la anterior de derecha a izquierda. */
function Scene({ principle, index, step }: StepProps) {
  const isShown = index <= step

  return (
    <div
      className={`absolute inset-0 overflow-hidden bg-background transition-[clip-path] duration-1200 ease-in-out-smooth ${isShown ? '[clip-path:inset(0%_0%_0%_0%)]' : '[clip-path:inset(0%_0%_0%_100%)]'}`}
    >
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet={principle.portrait} width={960} height={1200} />
        <img
          {...principle.photo}
          alt=""
          loading="lazy"
          className={`size-full object-cover object-[70%_50%] transition-[scale] duration-2000 ease-out-expo ${isShown ? 'scale-100' : 'scale-125'}`}
        />
      </picture>
      {/* Misma luz que la hero, y sombra para que el texto se lea sobre cualquier foto */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_40%,var(--color-accent),transparent_60%)] opacity-80 mix-blend-color" />
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 via-55% to-background/75 lg:via-background/15" />
      <div className="absolute inset-0 hidden bg-linear-to-r from-background/70 to-transparent to-60% md:block" />
    </div>
  )
}

function Caption({ principle, index, step }: StepProps) {
  const isActive = index === step
  // El que entra espera a que salga el anterior
  const titleState = isActive ? 'translate-y-0 delay-350' : index < step ? '-translate-y-[115%]' : 'translate-y-[115%]'

  return (
    <li className="col-start-1 row-start-1 flex flex-col justify-end gap-4 md:landscape:flex-row md:landscape:items-end md:landscape:justify-between md:landscape:gap-12">
      <h3 className="shrink-0 overflow-hidden text-[clamp(2.75rem,min(14vw,17svh),12rem)] leading-none tracking-tight md:landscape:max-w-[50vw] lg:landscape:max-w-[62vw] md:landscape:text-[clamp(2.75rem,min(8.5vw,17svh),12rem)]">
        {/* El margen superior deja sitio a las tildes dentro de la máscara */}
        <span className={`block pt-[0.16em] transition-[translate] duration-900 ease-in-out-smooth ${titleState}`}>
          {principle.title}
        </span>
      </h3>
      <p
        className={`max-w-[46ch] text-base leading-relaxed transition-opacity md:landscape:max-w-[34ch] lg:pb-2 lg:text-xl lg:leading-relaxed ${isActive ? 'delay-700 duration-700' : 'opacity-0 duration-300'}`}
      >
        {principle.description}
      </p>
    </li>
  )
}

function ProgressBar({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const scaleX = useTransform(() => Math.min(1, Math.max(0, progress.get() - index)))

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

/** Escena fija en pantalla: el scroll elige el principio y el cambio se reproduce solo, siempre completo. */
export function PrinciplesScroll({ heading, principles }: PrinciplesScrollProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const { step, progress } = useScrollStep(trackRef, principles.length)

  return (
    <div ref={trackRef} className="relative h-[280svh]">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20 pb-24 md:pb-6 lg:pt-28 lg:pb-10">
        <div aria-hidden="true" className="absolute inset-0">
          {principles.map((principle, index) => (
            <Scene key={principle.title} principle={principle} index={index} step={step} />
          ))}
        </div>
        <Container>
          <div className="relative">{heading}</div>
        </Container>
        <div className="relative mt-auto">
          <Container>
            <ul className="grid md:pr-14 lg:pr-0">
              {principles.map((principle, index) => (
                <Caption key={principle.title} principle={principle} index={index} step={step} />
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
