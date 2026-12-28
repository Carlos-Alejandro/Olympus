import { Section } from '../../components/ui/Section.tsx'
import { programs } from '../../data/programs.ts'

export function Programs() {
  return (
    <Section id="programas" title={programs.title} pending={programs.pending}>
      <ul className="border-b border-muted/30">
        {programs.items.map(({ name, description }) => (
          <li
            key={name}
            className="grid gap-3 border-t border-muted/30 py-8 lg:grid-cols-2 lg:items-center lg:gap-12"
          >
            <h3 className="text-title">{name}</h3>
            <p className="max-w-[52ch] text-lg leading-relaxed text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
