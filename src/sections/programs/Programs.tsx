import { useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { Section } from '../../components/ui/Section.tsx'
import { programs } from '../../data/programs.ts'

interface ProgramRowProps {
  name: string
  description: string
}

/** El nombre pasa de contorno a relleno según la fila cruza la pantalla. */
function ProgramRow({ name, description }: ProgramRowProps) {
  const rowRef = useRef<HTMLLIElement>(null)
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ['start 0.85', 'end 0.5'] })
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(-10% 100% -10% 0%)', 'inset(-10% -2% -10% 0%)'])

  return (
    <li
      ref={rowRef}
      className="grid gap-4 border-t border-muted/30 py-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center lg:gap-12 lg:py-10"
    >
      <h3 className="relative w-fit text-[clamp(3.25rem,1rem+7.5vw,8rem)] leading-none">
        <span className="text-outline">{name}</span>
        <m.span aria-hidden="true" style={{ clipPath }} className="absolute inset-0 text-foreground">
          {name}
        </m.span>
      </h3>
      <p className="max-w-[46ch] text-lg leading-relaxed text-muted">{description}</p>
    </li>
  )
}

export function Programs() {
  return (
    <Section id="programas" title={programs.title} pending={programs.pending}>
      <ul className="border-b border-muted/30">
        {programs.items.map((program) => (
          <ProgramRow key={program.name} {...program} />
        ))}
      </ul>
    </Section>
  )
}
