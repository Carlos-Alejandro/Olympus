# Olympus Cross Training

Landing page oficial de Olympus Cross Training. Presenta el gimnasio, fortalece su presencia digital y atrae nuevos clientes.

**Estado:** landing completa en estructura y diseño. Faltan precios, el nombre del coach y fotos propias en la portada, «nosotros», «entrenamiento», «instalaciones» y contacto.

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
| `npm run build` | Comprobación de tipos, build de producción y HTML con contenido en `dist/` |
| `npm run preview` | Vista previa local del build |

## Tecnologías

React 19, TypeScript 6, Vite 8, Tailwind CSS 4, Lucide React, Motion y ESLint 10. Las versiones exactas están en `package-lock.json`.

## Arquitectura

Arquitectura orientada a secciones: cada sección de la landing es independiente y usa componentes compartidos.

```
src/
├── app/App.tsx         Composición principal
├── assets/fonts/       Archivo (variable) y su licencia OFL
├── assets/images/      Fotos del gimnasio y de referencia
├── assets/logo/        Emblema, nombre y favicon en SVG
├── components/layout/  Encabezado, menú y pie de página
├── components/ui/      Button, Container, Logo, Section, PhotoFrame y Pending
├── hooks/              Scroll inicial y pasos de las secciones fijas
├── data/               Contenido, un archivo por sección
├── sections/           hero, about, programs, facilities, community, coaches, schedule, memberships, contact
├── styles/globals.css  Tailwind, estilos base y tokens
├── lib/head.ts         Etiquetas para compartir y para buscadores
├── types/content.ts    Tipos compartidos del contenido
├── entry-server.tsx    HTML para el build
└── main.tsx            Punto de entrada
```

Las responsabilidades de cada carpeta y las reglas de desarrollo están en [AGENTS.md](AGENTS.md).

## Contenido pendiente

Los datos sin confirmar están en `null` o vacíos en `src/data/` y la página los muestra con una etiqueta de borde discontinuo. Al completarlos, la etiqueta desaparece. Los campos `pending` marcan listas provisionales: elimínalos cuando el contenido sea definitivo. No debe quedar ninguna etiqueta al publicar.

| Archivo | Falta |
| --- | --- |
| `programs.ts` | Sustituir las fotos de referencia |
| `facilities.ts` | Confirmar zonas y añadir fotografías |
| `memberships.ts` | Confirmar planes y precios |
| `coaches.ts` | Nombre y especialidad |
| `site.ts` | Dominio (`url`) |

## Decisiones técnicas

- **Tailwind CSS v4 mediante `@tailwindcss/vite`.** La configuración va en CSS con `@theme`; no necesita `tailwind.config.js` ni PostCSS.
- **`AGENTS.md` como única fuente de reglas.** `CLAUDE.md` lo importa, así no pueden divergir.
- **`strict` explícito en TypeScript.** No depende del valor por defecto del compilador.
- **Movimiento reducido en los estilos globales.** `MotionConfig` y `useReducedMotion` cubren las de Motion.
- **Espera a la tipografía.** `main.tsx` monta la página cuando carga Archivo, con un máximo de 3 segundos. Con la fuente del sistema el titular ocupa más líneas y la portada salta.
- **Horarios.** `data/schedule.ts` guarda el horario de apertura publicado en Google. El gimnasio confirmó que hay clase cada hora de lunes a viernes, la última a las 8 p. m.
- **Logotipo.** Vectorizado a partir de la imagen original. `Logo` lo usa como máscara CSS para teñirlo con cualquier color de la paleta.
- **Animaciones.** La entrada de la hero es CSS. Las ligadas al scroll usan Motion con `LazyMotion` para cargar solo lo necesario.
- **Fuente alojada en el proyecto.** Archivo es un solo archivo variable de 100 kB, sin peticiones a terceros ni dependencias. Se precarga en `index.html`.
- **Paleta cerrada.** Los colores por defecto de Tailwind están anulados para que solo se use la paleta aprobada.
- **Fotos ligeras en celular.** `*-small.webp` son las mismas fotos a menor ancho; el navegador elige con `srcSet`. `about-*-portrait.webp` recorta los lados que no se ven en pantallas verticales, sin bajar la resolución. Al cambiar una foto, regenera también su versión ligera.
- **HTML con contenido.** `npm run build` escribe la landing en `dist/index.html` con `src/entry-server.tsx` y `scripts/prerender.mjs`, sin dependencias nuevas. Así la leen los buscadores que no ejecutan JavaScript. En el navegador, `main.tsx` la sustituye al montar la página.
- **Vista previa y buscadores.** `src/lib/head.ts` genera la ficha del negocio (schema.org) y, cuando hay dominio en `site.url`, las etiquetas con la dirección y la imagen `public/compartir.jpg`. Esas direcciones deben ser absolutas: sin dominio no se publican y el build avisa.

## Fotografías de referencia

`coach.webp`, `mural.webp` y `community-*.webp` son del gimnasio: solo se recortaron, pasaron a blanco y negro y ajustaron en contraste y nitidez. Las de la tabla son provisionales y no lo muestran. Proceden de Unsplash, con [licencia gratuita](https://unsplash.com/license) que permite uso comercial. Se recortaron y pasaron a blanco y negro.

| Archivo | Autoría |
| --- | --- |
| `about-varied.webp` | [Ryan De Hamer](https://unsplash.com/photos/WIPIAJW2-P8) |
| `about-movement.webp` | [Victor Freitas](https://unsplash.com/photos/vqDAUejnwKw) |
| `about-scaled.webp` | [Victor Freitas](https://unsplash.com/photos/usNAh-a1kgc) |
| `hero-desktop.webp` | [Sven Mieke](https://unsplash.com/photos/woman-lifting-barbell-jO6vBWX9h9Y) |
| `hero-mobile.webp` | [Sven Mieke](https://unsplash.com/photos/woman-lifting-barbell-jO6vBWX9h9Y) |
| `program-strength.webp` | [HamZa NOUASRIA](https://unsplash.com/photos/a-person-holding-a-kettle-in-a-gym-IlKTS8NCR7U) |
| `program-weightlifting.webp` | [Cindy Koops](https://unsplash.com/photos/grayscale-photo-of-man-lifting-barbell-NBCuJtqgGX8) |
| `program-gymnastics.webp` | [Sushil Ghimire](https://unsplash.com/photos/woman-doing-workout-nLQ-BEkvjZE) |
| `program-conditioning.webp` | [Sum Sum](https://unsplash.com/photos/diverse-group-of-people-giving-high-fives-in-a-gym-E86EapzRN6Y) |
| `facility-floor.webp` | [Ambitious Studio* Rick Barrett](https://unsplash.com/photos/person-in-black-leather-shoes-standing-on-gray-asphalt-road-g_bglWB48JA) |
| `facility-barbell.webp` | [Rodrigo Rodrigues WOLF Λ R T](https://unsplash.com/photos/a-close-up-of-a-barbell-weight-on-a-gym-floor-feR_xwPVfmI) |
| `facility-rings.webp` | [Ricardo Henri](https://unsplash.com/photos/a-building-with-a-bunch-of-ropes-hanging-from-its-ceiling-T8oxamjfNKQ) |
| `contact.webp` | [Herbert Goetsch](https://unsplash.com/photos/time-lapse-photography-of-persons-hand-with-powder-jybQOCm2jXo) |
