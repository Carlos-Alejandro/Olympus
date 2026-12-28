import { site } from '../../data/site.ts'

/** Nombre en texto hasta contar con el logotipo oficial. */
export function Wordmark() {
  return (
    <a
      href="#inicio"
      className="flex min-h-11 items-center text-2xl font-black tracking-wide uppercase [font-stretch:62%]"
    >
      {site.name}
    </a>
  )
}
