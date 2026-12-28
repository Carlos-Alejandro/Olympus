import { Section } from '../../components/ui/Section.tsx'
import { about } from '../../data/about.ts'

export function About() {
  return (
    <Section id="nosotros" title={about.title} intro={about.intro} tone="surface">
      <ul className="grid gap-10 lg:grid-cols-3 lg:gap-12">
        {about.principles.map(({ title, description }) => (
          <li key={title} className="flex flex-col gap-3">
            <h3 className="text-heading text-accent">{title}</h3>
            <p className="max-w-[48ch] text-lg leading-relaxed">{description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
