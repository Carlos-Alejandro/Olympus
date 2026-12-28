import * as m from 'motion/react-m'
import type { PointerEvent } from 'react'
import { Button } from '../../components/ui/Button.tsx'
import { Pending } from '../../components/ui/Pending.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon.tsx'
import { memberships } from '../../data/memberships.ts'
import { site, whatsappLink } from '../../data/site.ts'

/** Guarda la posición del cursor en la tarjeta para que la luz lo siga. */
function followLight(event: PointerEvent<HTMLLIElement>) {
  const card = event.currentTarget
  const { left, top } = card.getBoundingClientRect()
  card.style.setProperty('--x', `${event.clientX - left}px`)
  card.style.setProperty('--y', `${event.clientY - top}px`)
}

export function Memberships() {
  return (
    <Section id="membresias" title={memberships.title} pending={memberships.pending}>
      <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {memberships.plans.map(({ name, description, price }, index) => (
          <m.li
            key={name}
            onPointerMove={followLight}
            initial={{ opacity: 0, y: 64 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group relative overflow-hidden rounded-md border border-muted/20 bg-surface p-5 lg:p-7"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(26rem_circle_at_var(--x,50%)_var(--y,0%),var(--color-accent),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-25"
            />
            <div className="relative flex h-full flex-col gap-3">
              <h3 className="text-heading xl:text-[clamp(2.5rem,3.2vw,5rem)]">{name}</h3>
              <p className="max-w-[34ch] text-lg leading-relaxed">{description}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3 lg:flex-col lg:items-stretch">
                <p className="text-3xl font-bold tabular-nums">
                  {price ?? <Pending>Precio por confirmar</Pending>}
                </p>
                <Button
                  href={whatsappLink(`Hola, quiero información sobre la membresía «${name}» de ${site.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  className="max-lg:min-h-11 max-lg:px-3 max-lg:text-sm"
                  aria-label={`Preguntar por WhatsApp por la membresía ${name}`}
                >
                  <WhatsAppIcon className="size-5" />
                  Preguntar
                </Button>
              </div>
            </div>
          </m.li>
        ))}
      </ul>
    </Section>
  )
}
