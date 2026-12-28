import { Pending } from '../../components/ui/Pending.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { memberships } from '../../data/memberships.ts'

export function Memberships() {
  return (
    <Section id="membresias" title={memberships.title} pending={memberships.pending}>
      <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {memberships.plans.map(({ name, description, price }) => (
          <li key={name} className="flex flex-col gap-4 rounded-md bg-surface p-6 lg:min-h-72 lg:p-8">
            <h3 className="text-heading">{name}</h3>
            <p className="text-lg leading-relaxed text-muted">{description}</p>
            <p className="mt-auto pt-4 text-3xl font-bold tabular-nums">
              {price ?? <Pending>Precio por confirmar</Pending>}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
