import { useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { PhotoFrame } from '../../components/ui/PhotoFrame.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { programs } from '../../data/programs.ts'
import type { Program } from '../../data/programs.ts'

/** El nombre pasa de contorno a relleno según la fila cruza la pantalla. */
function ProgramRow({ name, description, photo }: Program) {
  const rowRef = useRef<HTMLLIElement>(null)
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ['start 0.85', 'end 0.6'] })
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(-10% 100% -10% 0%)', 'inset(-10% -2% -10% 0%)'])

  return (
    <li
      ref={rowRef}
      className="grid gap-6 border-t border-muted/30 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:items-center md:gap-8 lg:gap-14 lg:py-10"
    >
      <PhotoFrame photo={photo} className="aspect-16/10 md:aspect-4/3" />
      <div className="flex flex-col gap-4 lg:gap-6">
        <h3 className="relative w-fit text-[clamp(3rem,1rem+7vw,10rem)] leading-none">
          <span className="text-outline">{name}</span>
          <m.span aria-hidden="true" style={{ clipPath }} className="absolute inset-0 text-foreground">
            {name}
          </m.span>
        </h3>
        <p className="max-w-[46ch] text-lg leading-relaxed text-muted lg:text-xl lg:leading-relaxed">{description}</p>
      </div>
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
