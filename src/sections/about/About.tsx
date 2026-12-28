import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { Container } from '../../components/ui/Container.tsx'
import { about } from '../../data/about.ts'
import { LoadedBar } from './LoadedBar.tsx'

const ranges: [number, number][] = [
  [0, 0.2],
  [0.32, 0.52],
  [0.64, 0.84],
]

interface PrincipleProps {
  title: string
  description: string
  index: number
  progress: MotionValue<number>
}

function Principle({ title, description, index, progress }: PrincipleProps) {
  const [start] = ranges[index]
  const isFirst = index === 0
  const isLast = index === ranges.length - 1
  const end = isLast ? 0.95 : ranges[index + 1][0]
  const opacity = useTransform(
    progress,
    [start + 0.02, start + 0.08, end - 0.02, end + 0.03],
    [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0],
  )
  const y = useTransform(progress, [start, start + 0.1], [isFirst ? 0 : 40, 0])

  return (
    <m.li style={{ opacity, y }} className="col-start-1 row-start-1 flex flex-col gap-3">
      <h3 className="text-title text-accent">{title}</h3>
      <p className="max-w-[46ch] text-lg leading-relaxed">{description}</p>
    </m.li>
  )
}

/** Sección fija en pantalla: cada principio carga un disco en la barra. */
export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const loaded = useTransform(() => 1)

  return (
    <section
      ref={sectionRef}
      id="nosotros"
      aria-labelledby="nosotros-title"
      className={`bg-surface ${reducedMotion ? '' : 'h-[380svh]'}`}
    >
      <div
        className={`flex flex-col justify-between gap-8 overflow-hidden pt-20 pb-6 lg:pt-24 ${reducedMotion ? '' : 'sticky top-0 h-svh'}`}
      >
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
            <div className="flex flex-col gap-4">
              <h2 id="nosotros-title" className="text-heading xl:text-title">
                {about.title}
              </h2>
              <p className="max-w-[46ch] text-base leading-relaxed text-muted lg:text-lg">{about.intro}</p>
            </div>
            {reducedMotion ? (
              <ul className="flex flex-col gap-6">
                {about.principles.map(({ title, description }) => (
                  <li key={title} className="flex flex-col gap-2">
                    <h3 className="text-heading text-accent">{title}</h3>
                    <p className="max-w-[46ch] text-lg leading-relaxed">{description}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="grid">
                {about.principles.map((principle, index) => (
                  <Principle key={principle.title} {...principle} index={index} progress={scrollYProgress} />
                ))}
              </ul>
            )}
          </div>
        </Container>
        <LoadedBar progress={reducedMotion ? loaded : scrollYProgress} ranges={ranges} />
      </div>
    </section>
  )
}
