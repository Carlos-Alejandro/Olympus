import { site } from '../../data/site.ts'
import { WhatsAppIcon } from '../ui/WhatsAppIcon.tsx'

/** Acceso a WhatsApp siempre visible en la esquina inferior. */
export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir a Olympus CrossFit por WhatsApp (abre otra pestaña)"
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-10 flex size-14 items-center justify-center rounded-full bg-accent text-background ring-3 ring-background transition-[scale,background-color] duration-300 ease-out-expo hover:scale-108 hover:bg-foreground lg:size-16"
    >
      <WhatsAppIcon className="size-7 lg:size-8" />
    </a>
  )
}
