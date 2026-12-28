import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { site } from '../../data/site.ts'
import { Logo } from '../ui/Logo.tsx'

const REPEATS = 6

/** Cinta con el lema que se desliza al ritmo del scroll. Decorativa: el lema se lee en «comunidad». */
export function SloganBand() {
  const bandRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ['start end', 'end start'] })
  const x = useTransform(() => `${scrollYProgress.get() * -35}%`)

  return (
    <div ref={bandRef} aria-hidden="true" className="overflow-hidden bg-accent py-3 text-background lg:py-4">
      <m.div style={reducedMotion ? undefined : { x }} className="flex w-max items-center">
        {Array.from({ length: REPEATS }, (_, index) => (
          <div key={index} className="flex items-center">
            <p className="text-4xl leading-none font-black whitespace-nowrap uppercase [font-stretch:62%] lg:text-6xl">
              {site.slogan}
            </p>
            <Logo part="emblem" className="mx-6 h-10 lg:mx-10 lg:h-16" />
          </div>
        ))}
      </m.div>
    </div>
  )
}
