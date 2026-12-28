import { AtSign, Mail, MapPin, Phone } from 'lucide-react'
import { Pending } from '../../components/ui/Pending.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { contact } from '../../data/contact.ts'

const icons = { address: MapPin, phone: Phone, email: Mail, social: AtSign }

export function Contact() {
  return (
    <Section id="contacto" title={contact.title} intro={contact.intro} tone="accent">
      <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {contact.channels.map(({ id, label, value, href }) => {
          const Icon = icons[id]

          return (
            <div key={id} className="flex flex-col items-start gap-3">
              <dt className="flex items-center gap-2 text-lg font-bold">
                <Icon aria-hidden="true" className="size-5" />
                {label}
              </dt>
              <dd className="text-lg">
                {value === null ? (
                  <Pending />
                ) : href ? (
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline-background"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          )
        })}
      </dl>
    </Section>
  )
}
