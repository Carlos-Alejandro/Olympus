import { AtSign, Mail, MapPin } from 'lucide-react'
import { Button } from '../../components/ui/Button.tsx'
import { Pending } from '../../components/ui/Pending.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon.tsx'
import { contact } from '../../data/contact.ts'
import { site } from '../../data/site.ts'

const icons = { address: MapPin, email: Mail, social: AtSign }

export function Contact() {
  return (
    <div className="relative overflow-hidden bg-accent">
      <img
        {...contact.photo}
        loading="lazy"
        className="h-64 w-full object-cover mix-blend-multiply sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-1/2 lg:mask-l-from-50% xl:w-3/5"
      />
      <Section id="contacto" title={contact.title} intro={contact.intro} tone="transparent">
        <div className="flex flex-col items-start gap-12 lg:w-1/2">
          <Button
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            variant="inverse"
            className="w-full sm:w-auto lg:min-h-16 lg:px-8 lg:text-xl"
          >
            <WhatsAppIcon className="size-6" />
            {site.whatsapp.number}
          </Button>
          <dl className="grid w-full gap-8 sm:grid-cols-3">
            {contact.channels.map(({ id, label, value, href }) => {
              const Icon = icons[id]

              return (
                <div key={id} className="flex flex-col items-start gap-3">
                  <dt className="flex items-center gap-2 text-lg font-bold">
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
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
        </div>
      </Section>
    </div>
  )
}
