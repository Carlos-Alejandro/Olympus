# Reglas del proyecto: Olympus CrossFit

Landing page oficial del gimnasio Olympus CrossFit. Este repositorio es exclusivamente para esa landing.

`CLAUDE.md` importa este archivo. Edita las reglas solo aquí.

## Requiere autorización del propietario

- Commits, push, publicación o despliegue.
- Diseño visual, paleta de colores, tipografía o identidad visual.
- Dependencias nuevas o actualización de versiones.
- Cambios de arquitectura o de alcance funcional.

## Límites

- Interfaz siempre en español.
- No inventes información, precios, horarios, testimonios ni datos del gimnasio. Si falta un dato, pídelo.
- Sin backend, autenticación, PWA ni base de datos.
- Sin enrutador ni estado global salvo necesidad justificada.
- No elimines archivos sin verificar antes su propósito.

## Stack

React, TypeScript, Vite, Tailwind CSS v4, Lucide React, Motion y ESLint. Las versiones están en `package.json`.

## Arquitectura orientada a secciones

| Ruta en `src/` | Responsabilidad |
| --- | --- |
| `app/` | Composición principal de la landing |
| `assets/` | Imágenes, logotipos y fuentes |
| `components/ui/` | Componentes visuales reutilizables |
| `components/layout/` | Encabezado, navegación y pie de página |
| `sections/<nombre>/` | Secciones independientes: hero, about, programs, facilities, coaches, schedule, memberships, contact |
| `data/` | Contenido centralizado del gimnasio |
| `hooks/` | Lógica reutilizable de React |
| `lib/` | Funciones auxiliares |
| `styles/` | Estilos globales y tokens de diseño |
| `types/` | Tipos compartidos |

- Crea cada carpeta cuando tenga su primer archivo real. No dejes carpetas vacías.
- Una sección no importa de otra sección. Lo compartido va a `components/`, `data/`, `hooks/` o `lib/`.
- `components/`, `data/`, `hooks/` y `lib/` no importan de `sections/` ni de `app/`.
- El contenido del gimnasio va en `data/`, no dentro de los componentes.
- Extrae un componente compartido cuando haya un uso real, no por anticipado.

## Convenciones

- Componentes en `PascalCase.tsx`, con exportación nombrada. Hooks en `useNombre.ts`. Carpetas en minúsculas.
- Identificadores en inglés; textos visibles y documentación en español.
- Importaciones relativas con extensión (`./app/App.tsx`).
- TypeScript estricto, sin `any`. Usa `import type` para tipos.
- Tailwind v4 se configura en `src/styles/globals.css` con `@theme`. No hay `tailwind.config.js`.

## Calidad

- Mobile First: estilos base para móvil y variantes `sm:`, `md:`, `lg:` para ampliar.
- HTML semántico, un solo `h1`, jerarquía de encabezados correcta, foco visible y navegación por teclado.
- Imágenes optimizadas, con `alt`, `width` y `height`; `loading="lazy"` fuera de la primera pantalla.
- Movimiento reducido: `globals.css` cubre las animaciones CSS. Las de Motion se ejecutan en JavaScript, así que requieren `<MotionConfig reducedMotion="user">` en `App` desde la primera animación.
- KISS, DRY y YAGNI: la solución más simple que cumpla lo pedido.

## Antes de terminar una tarea

`npm run lint` y `npm run build` (incluye la comprobación de tipos) deben pasar sin errores.
