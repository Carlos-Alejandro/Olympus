import { useLayoutEffect } from 'react'

/**
 * Coloca la página antes del primer pintado: en la sección del enlace o, si no hay, arriba.
 *
 * El contenido se monta con JavaScript, después de que el navegador intente restaurar el scroll.
 * Sin esto, al recargar se ve la portada y luego un salto a la posición anterior.
 */
export function useInitialScroll() {
  useLayoutEffect(() => {
    // El modo se guarda al salir: `manual` evita la restauración en la próxima carga
    const disableRestoration = () => {
      history.scrollRestoration = 'manual'
    }
    // Se reactiva con el primer clic, no al cargar: el navegador aún podría aplicar la restauración pendiente.
    // Así funcionan «atrás» y «adelante» entre secciones, y el desplazamiento suave de los enlaces.
    const enableNavigation = () => {
      history.scrollRestoration = 'auto'
      document.documentElement.dataset.smoothScroll = ''
    }

    disableRestoration()
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })

    window.addEventListener('click', enableNavigation, { capture: true })
    window.addEventListener('pagehide', disableRestoration)
    return () => {
      window.removeEventListener('click', enableNavigation, { capture: true })
      window.removeEventListener('pagehide', disableRestoration)
    }
  }, [])
}
