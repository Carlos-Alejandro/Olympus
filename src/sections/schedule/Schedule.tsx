import { Button } from '../../components/ui/Button.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { WhatsAppIcon } from '../../components/ui/WhatsAppIcon.tsx'
import { schedule } from '../../data/schedule.ts'
import { whatsappLink } from '../../data/site.ts'
import { addMinutes } from '../../lib/time.ts'
import { ClassTimer } from './ClassTimer.tsx'

export function Schedule() {
  const { title, description, classMinutes, whatsappMessage, photo, pending, days } = schedule

  return (
    <div className="relative overflow-hidden bg-surface">
      {/* `screen` funde el negro de la fotografía con el fondo de la sección */}
      <img
        {...photo}
        loading="lazy"
        className="absolute top-0 right-0 h-full w-full object-cover object-top opacity-35 mix-blend-screen mask-b-from-40% lg:w-3/5 lg:opacity-80 lg:mask-l-from-40% lg:mask-b-from-70%"
      />
      <Section id="horarios" title={title} intro={description} pending={pending} tone="overlay">
        <div className="flex flex-col items-start gap-8">
          <ClassTimer minutes={classMinutes} />
          <Button
            href={whatsappLink(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <WhatsAppIcon className="size-5" />
            Preguntar horarios
          </Button>
          {days.length > 0 && (
            <dl className="w-full border-b border-muted/30">
              {days.map(({ day, classes }) => (
                <div
                  key={day}
                  className="flex min-h-18 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-muted/30 py-4"
                >
                  <dt className="text-heading font-black uppercase [font-stretch:62%]">{day}</dt>
                  <dd className="flex flex-wrap gap-x-6 gap-y-1 text-lg font-bold tabular-nums">
                    {classes.map((start) => (
                      <span key={start}>
                        <time>{start}</time> a <time>{addMinutes(start, classMinutes)}</time>
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Section>
    </div>
  )
}
