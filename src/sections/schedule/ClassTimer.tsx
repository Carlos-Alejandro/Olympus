import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { formatTimer } from '../../lib/time.ts'

interface ClassTimerProps {
  minutes: number
}

/** Cronómetro de gimnasio que avanza con el scroll hasta completar la clase. Decorativo. */
export function ClassTimer({ minutes }: ClassTimerProps) {
  const timerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: timerRef, offset: ['start 0.95', 'center 0.5'] })
  const progress = useTransform(() => (reducedMotion ? 1 : scrollYProgress.get()))
  const time = useTransform(() => formatTimer(progress.get() * minutes * 60))

  return (
    <div ref={timerRef} aria-hidden="true" className="w-fit">
      <m.p className="text-[clamp(7rem,min(34vw,30svh),18rem)] leading-[0.85] font-black tracking-tight text-accent tabular-nums [font-stretch:62%]">
        {time}
      </m.p>
      <div className="mt-4 h-1.5 bg-foreground/20 lg:mt-5">
        <m.div style={{ scaleX: progress }} className="size-full origin-left bg-accent" />
      </div>
    </div>
  )
}
