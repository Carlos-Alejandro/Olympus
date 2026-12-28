# Reglas del proyecto: Olympus Cross Training

Landing page oficial del gimnasio Olympus Cross Training. Este repositorio es exclusivamente para esa landing.

`CLAUDE.md` importa este archivo. Edita las reglas solo aquí.

## Requiere autorización del propietario

- Commits, push, publicación o despliegue.
- Cambios en la identidad visual aprobada (ver «Identidad visual») y diseño de secciones.
- Dependencias nuevas o actualización de versiones.
- Cambios de arquitectura o de alcance funcional.

## Límites

- Interfaz siempre en español.
- No inventes información, precios, horarios, testimonios ni datos del gimnasio. Si falta un dato, pídelo y déjalo en `null` o vacío en `data/`: la interfaz lo muestra con `components/ui/Pending.tsx`. No debe quedar ninguno al publicar.
- Cada dato o idea aparece una sola vez en la landing. Una sección sin información real no se publica: se quita hasta tenerla.
- Excepción aprobada por el propietario: membresías e instalaciones se quedan con el aviso de provisional hasta que entregue precios y fotos.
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
| `sections/<nombre>/` | Secciones independientes: hero, about, programs, facilities, community, coaches, schedule, memberships, contact |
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

## Identidad visual

Aprobada por el propietario. Los tokens viven en `src/styles/globals.css`.

| Token | Valor | Uso |
| --- | --- | --- |
| `background` | `#080808` | Fondo general y texto sobre naranja |
| `surface` | `#171717` | Tarjetas, menú y pie de página |
| `accent` | `#FF6500` | Acción principal y un acento fuerte por pantalla |
| `foreground` | `#F5F5F5` | Titulares y texto principal |
| `muted` | `#A3A3A3` | Texto secundario y bordes de botones |

- Los colores por defecto de Tailwind están anulados: `bg-red-500` y similares no existen.
- Sobre `accent`, el texto va en `background`. Nunca blanco sobre naranja: su contraste es 2.71:1.
- Tipografía Archivo, alojada en `src/assets/fonts/`. `h1`, `h2` y `h3` van en condensada, 900 y mayúsculas; el resto, en anchura normal.
- Tamaños de titulares: `text-display` para el `h1`, `text-title` para los `h2` y `text-heading` para los `h3`. `text-outline` deja solo el contorno.
- Botones con `components/ui/Button.tsx`: `primary` para la acción principal (abre WhatsApp) y `secondary` para el resto. Con `href` renderiza un enlace.
- Cada sección usa `components/ui/Section.tsx`, que aporta el `h2`, el ancla y el fondo.
- `inverse` es el botón para fondos `accent`.
- Logotipo oficial en `src/assets/logo/`, vectorizado a partir de la imagen del propietario. Se usa con `components/ui/Logo.tsx`; no lo redibujes ni lo deformes.
- `data/photos.ts` separa las fotos propias de las de archivo. La hero también es de archivo. Sustituye las de archivo antes de publicar y no uses rostros de archivo como si fueran coaches.
- Fotografías en blanco y negro; el color lo pone `accent`.

## Calidad

- Mobile First: estilos base para móvil y variantes `sm:`, `md:`, `lg:` para ampliar.
- Cada sección debe caber en una pantalla de escritorio («nosotros» y «programas» se quedan fijas mientras avanza el scroll).
- HTML semántico, un solo `h1`, jerarquía de encabezados correcta, foco visible y navegación por teclado.
- Imágenes optimizadas, con `alt`, `width` y `height`; `loading="lazy"` fuera de la primera pantalla.
- Movimiento reducido: `globals.css` cubre las animaciones CSS. Las de Motion pasan por `MotionConfig` en `App`. Los valores ligados al scroll o al cursor no, así que cada componente los desactiva con `useReducedMotion`.
- Motion se carga reducido con `LazyMotion`: usa `import * as m from 'motion/react-m'`, nunca `motion.div`. Anima solo `transform`, `opacity` y `clip-path`.
- KISS, DRY y YAGNI: la solución más simple que cumpla lo pedido.

## Antes de terminar una tarea

`npm run lint` y `npm run build` (incluye la comprobación de tipos) deben pasar sin errores.
