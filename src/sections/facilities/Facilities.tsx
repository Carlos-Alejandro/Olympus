import { PhotoFrame } from '../../components/ui/PhotoFrame.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { facilities } from '../../data/facilities.ts'

export function Facilities() {
  return (
    <Section id="instalaciones" title={facilities.title} pending={facilities.pending} tone="surface">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {facilities.items.map(({ name, photo }, index) => (
          <li key={name} className="group relative first:col-span-2">
            <PhotoFrame photo={photo} order={index} className="h-60 sm:h-80 lg:h-[clamp(20rem,58svh,40rem)]" />
            <div className="absolute inset-x-0 bottom-0 rounded-b-md bg-linear-to-t from-background to-transparent p-4 pt-20 lg:p-6 lg:pt-28">
              <h3 className="text-2xl leading-none sm:text-heading">{name}</h3>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
