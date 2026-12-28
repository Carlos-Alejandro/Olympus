import { PhotoFrame } from '../../components/ui/PhotoFrame.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { facilities } from '../../data/facilities.ts'

export function Facilities() {
  return (
    <Section id="instalaciones" title={facilities.title} pending={facilities.pending} tone="surface">
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {facilities.items.map(({ name, photo }, index) => (
          <li key={name} className="flex flex-col gap-4 first:sm:col-span-2">
            <PhotoFrame photo={photo} order={index} className="h-72 sm:h-96 lg:h-[clamp(28rem,36vw,44rem)]" />
            <h3 className="text-heading">{name}</h3>
          </li>
        ))}
      </ul>
    </Section>
  )
}
