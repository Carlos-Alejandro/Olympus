import { Image } from 'lucide-react'
import type { Photo } from '../../types/content.ts'

interface PhotoFrameProps {
  photo: Photo | null
  className?: string
}

/** Fotografía recortada a su marco. Sin foto, reserva el espacio y lo indica. */
export function PhotoFrame({ photo, className = '' }: PhotoFrameProps) {
  if (photo) {
    return <img {...photo} loading="lazy" className={`w-full rounded-md object-cover ${className}`} />
  }

  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-muted/50 text-sm text-muted ${className}`}
    >
      <Image aria-hidden="true" className="size-6" />
      Foto pendiente
    </div>
  )
}
