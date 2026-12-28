import { Pending } from '../../components/ui/Pending.tsx'
import { PhotoFrame } from '../../components/ui/PhotoFrame.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { coaches } from '../../data/coaches.ts'

export function Coaches() {
  return (
    <Section id="coaches" title={coaches.title} intro={coaches.intro} pending={coaches.pending}>
      <ul className="grid gap-10 sm:grid-cols-3 sm:gap-4 lg:gap-6">
        {coaches.items.map(({ id, name, specialty, photo }, index) => (
          <li key={id} className="flex flex-col items-start gap-3">
            <PhotoFrame photo={photo} order={index} className="aspect-4/5" />
            {name ? <h3 className="mt-2 text-heading">{name}</h3> : <Pending>Nombre por confirmar</Pending>}
            {specialty && <p className="text-lg text-muted">{specialty}</p>}
          </li>
        ))}
      </ul>
    </Section>
  )
}
