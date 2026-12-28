import type { PointerEvent } from 'react'
import { Pending } from '../../components/ui/Pending.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { memberships } from '../../data/memberships.ts'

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
        {memberships.plans.map(({ name, description, price }) => (
          <li
            key={name}
            onPointerMove={followLight}
            className="group relative overflow-hidden rounded-md border border-muted/20 bg-surface p-6 lg:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(26rem_circle_at_var(--x,50%)_var(--y,0%),var(--color-accent),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-25"
            />
            <div className="relative flex h-full flex-col gap-4 lg:min-h-72">
              <h3 className="text-heading">{name}</h3>
              <p className="text-lg leading-relaxed">{description}</p>
              <p className="mt-auto pt-4 text-3xl font-bold tabular-nums">
                {price ?? <Pending>Precio por confirmar</Pending>}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
