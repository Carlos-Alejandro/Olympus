import type { ComponentPropsWithRef } from 'react'

interface ButtonOwnProps {
  variant?: 'primary' | 'secondary' | 'inverse'
}

type ButtonAsLink = ButtonOwnProps & ComponentPropsWithRef<'a'> & { href: string }
type ButtonAsButton = ButtonOwnProps & ComponentPropsWithRef<'button'> & { href?: never }

const base =
  'inline-flex min-h-13 cursor-pointer items-center justify-center gap-2.5 rounded-md border-2 px-6 py-2 text-center text-base font-bold tracking-wide uppercase transition-colors disabled:cursor-not-allowed disabled:opacity-50'

const variants = {
  primary:
    'border-accent bg-accent text-background enabled:hover:border-foreground enabled:hover:bg-foreground [a]:hover:border-foreground [a]:hover:bg-foreground',
  secondary: 'border-muted text-foreground enabled:hover:border-foreground [a]:hover:border-foreground',
  /** Para fondos `accent`. */
  inverse:
    'border-background bg-background text-foreground focus-visible:outline-background enabled:hover:bg-surface [a]:hover:bg-surface',
}

/** Botón de la identidad. Con `href` renderiza un enlace; sin él, un `<button>`. */
export function Button({ variant = 'primary', className = '', ...props }: ButtonAsLink | ButtonAsButton) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (props.href !== undefined) {
    return <a {...props} className={classes} />
  }

  return <button type="button" {...props} className={classes} />
}
