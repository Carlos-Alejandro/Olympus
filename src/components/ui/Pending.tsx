interface PendingProps {
  children?: string
}

/** Marca visible para contenido provisional. No debe quedar ninguna al publicar. */
export function Pending({ children = 'Por confirmar' }: PendingProps) {
  return (
    <span className="inline-block rounded-sm border border-dashed border-current px-2 py-1 text-sm leading-tight font-semibold">
      {children}
    </span>
  )
}
