# Olympus CrossFit

Landing page oficial de Olympus CrossFit. Presenta el gimnasio, fortalece su presencia digital y atrae nuevos clientes.

**Estado:** landing completa en estructura y diseño. Faltan datos reales del gimnasio, fotografías y logotipo.

## Requisitos

- Node.js y npm. Probado con Node.js 24.21.0 y npm 11.19.0.

## Puesta en marcha

```bash
npm ci
npm run dev
```

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con Vite DevTools |
| `npm run lint` | Análisis estático con ESLint |
| `npm run typecheck` | Comprobación de tipos |
| `npm run build` | Comprobación de tipos y build de producción en `dist/` |
| `npm run preview` | Vista previa local del build |

## Tecnologías

React 19, TypeScript 6, Vite 8, Tailwind CSS 4, Lucide React, Motion y ESLint 10. Las versiones exactas están en `package-lock.json`.

## Arquitectura

Arquitectura orientada a secciones: cada sección de la landing es independiente y usa componentes compartidos.

```
src/
├── app/App.tsx         Composición principal
├── assets/fonts/       Archivo (variable) y su licencia OFL
├── assets/images/      Renders 3D de barra y discos
├── components/layout/  Encabezado, menú y pie de página
├── components/ui/      Button, Container, Section, PhotoFrame y Pending
├── data/               Contenido, un archivo por sección
├── sections/           hero, about, programs, facilities, coaches, schedule, memberships, contact
├── styles/globals.css  Tailwind, estilos base y tokens
├── types/content.ts    Tipos compartidos del contenido
└── main.tsx            Punto de entrada
```

Las demás carpetas (`hooks/`, `lib/`) se crean con su primer archivo real. Sus responsabilidades y las reglas de desarrollo están en [AGENTS.md](AGENTS.md).

## Contenido pendiente

Los datos sin confirmar están en `null` o vacíos en `src/data/` y la página los muestra con una etiqueta de borde discontinuo. Al completarlos, la etiqueta desaparece. Los campos `pending` marcan listas provisionales: elimínalos cuando el contenido sea definitivo. No debe quedar ninguna etiqueta al publicar.

| Archivo | Falta |
| --- | --- |
| `programs.ts` | Confirmar programas |
| `facilities.ts` | Confirmar zonas y añadir fotografías |
| `coaches.ts` | Nombres, especialidades y fotografías |
| `schedule.ts` | Horas de clase |
| `memberships.ts` | Confirmar planes y precios |
| `contact.ts` | Dirección, teléfono, correo y redes |

## Decisiones técnicas

- **Tailwind CSS v4 mediante `@tailwindcss/vite`.** La configuración va en CSS con `@theme`; no necesita `tailwind.config.js` ni PostCSS.
- **`AGENTS.md` como única fuente de reglas.** `CLAUDE.md` lo importa, así no pueden divergir.
- **`strict` explícito en TypeScript.** No depende del valor por defecto del compilador.
- **Movimiento reducido en los estilos globales.** `MotionConfig` y `useReducedMotion` cubren las de Motion.
- **Animaciones.** La entrada de la hero es CSS. Las ligadas al scroll usan Motion con `LazyMotion` para cargar solo lo necesario.
- **Imágenes de barra y discos.** Son renders 3D propios, no fotografías del gimnasio. Se pueden sustituir por fotos reales.
- **Fuente alojada en el proyecto.** Archivo es un solo archivo variable de 100 kB, sin peticiones a terceros ni dependencias. Se precarga en `index.html`.
- **Paleta cerrada.** Los colores por defecto de Tailwind están anulados para que solo se use la paleta aprobada.
- **Favicon vacío.** Se mantiene hasta contar con el logotipo oficial.
