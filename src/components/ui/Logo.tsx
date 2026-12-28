import emblem from '../../assets/logo/logo-emblem.svg'
import wordmark from '../../assets/logo/logo-wordmark.svg'

const parts = {
  emblem: { src: emblem, ratio: 'aspect-[535/327]' },
  wordmark: { src: wordmark, ratio: 'aspect-[486/71]' },
}

interface LogoProps {
  part: keyof typeof parts
  /** El tamaño se da con el ancho o el alto; el color, con `text-*`. */
  className?: string
}

/** Parte del logotipo oficial, teñida con el color del texto. Decorativa: el nombre accesible va aparte. */
export function Logo({ part, className = '' }: LogoProps) {
  const { src, ratio } = parts[part]

  return (
    <span
      aria-hidden="true"
      style={{ maskImage: `url("${src}")` }}
      className={`block shrink-0 bg-current mask-contain mask-center mask-no-repeat ${ratio} ${className}`}
    />
  )
}
