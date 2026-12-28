import { Pending } from '../../components/ui/Pending.tsx'
import { PhotoFrame } from '../../components/ui/PhotoFrame.tsx'
import { Section } from '../../components/ui/Section.tsx'
import { schedule } from '../../data/schedule.ts'

export function Schedule() {
  return (
    <Section id="horarios" title={schedule.title} pending={schedule.pending} tone="surface">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <PhotoFrame photo={schedule.photo} className="aspect-4/3 lg:aspect-auto lg:h-full" />
        <dl className="border-b border-muted/30">
          {schedule.days.map(({ day, classes }) => (
            <div
              key={day}
              className="flex min-h-18 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-muted/30 py-4 lg:min-h-22"
            >
              <dt className="text-heading font-black uppercase [font-stretch:62%]">{day}</dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1 text-lg font-bold tabular-nums">
                {classes.length > 0 ? (
                  classes.map((time) => <time key={time}>{time}</time>)
                ) : (
                  <span className="text-muted">
                    <Pending />
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
