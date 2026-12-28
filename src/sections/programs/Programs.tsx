import * as m from 'motion/react-m'
import { useState } from 'react'
import { Section } from '../../components/ui/Section.tsx'
import { programs } from '../../data/programs.ts'

/**
 * Lista de programas. En escritorio, la fila señalada se rellena y cambia la fotografía grande;
 * en móvil cada fila lleva su miniatura.
 */
export function Programs() {
  const [active, setActive] = useState(0)

  return (
    <Section id="programas" title={programs.title} pending={programs.pending}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
        <ul className="border-b border-muted/30">
          {programs.items.map(({ name, description, photo }, index) => {
            const isActive = index === active

            return (
              <m.li
                key={name}
                onPointerEnter={() => setActive(index)}
                initial={{ opacity: 0, x: -48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.9, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-4 border-t border-muted/30 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6 lg:grid-cols-1 lg:gap-2 lg:py-[clamp(0.5rem,1.6svh,1.5rem)]"
              >
                {photo && (
                  <img {...photo} loading="lazy" className="aspect-square w-full rounded-md object-cover sm:aspect-4/3 lg:hidden" />
                )}
                <div
                  className={`flex flex-col gap-1.5 transition-transform duration-700 ease-out-expo xl:flex-row xl:items-center xl:justify-between xl:gap-8 ${isActive ? 'lg:translate-x-4' : ''}`}
                >
                  <h3 className="relative w-fit shrink-0 text-[clamp(1.75rem,0.75rem+5vw,3.5rem)] leading-none lg:text-[clamp(3rem,min(4.4vw,7.5svh),6rem)]">
                    <span className="text-outline max-lg:hidden">{name}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 transition-[clip-path] duration-700 ease-out-expo max-lg:hidden ${isActive ? '[clip-path:inset(-10%_-2%_-10%_0)]' : '[clip-path:inset(-10%_100%_-10%_0)]'}`}
                    >
                      {name}
                    </span>
                    <span className="lg:hidden">{name}</span>
                  </h3>
                  <p className="max-w-[46ch] text-base leading-normal text-muted xl:max-w-[32ch]">{description}</p>
                </div>
              </m.li>
            )
          })}
        </ul>
        <div aria-hidden="true" className="relative overflow-hidden rounded-md max-lg:hidden">
          {programs.items.map(
            ({ name, photo }, index) =>
              photo && (
                <img
                  key={name}
                  {...photo}
                  alt=""
                  loading="lazy"
                  className={`absolute inset-0 size-full object-cover transition-[clip-path,scale] duration-900 ease-out-expo ${index <= active ? 'scale-100 [clip-path:inset(0)]' : 'scale-115 [clip-path:inset(100%_0_0_0)]'}`}
                />
              ),
          )}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_15%,var(--color-accent),transparent_70%)] opacity-90 mix-blend-color" />
        </div>
      </div>
    </Section>
  )
}
