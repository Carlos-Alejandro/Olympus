import { contact } from '../data/contact.ts'
import { schedule } from '../data/schedule.ts'
import { site } from '../data/site.ts'

const SHARE_IMAGE = { path: '/compartir.jpg', width: 1200, height: 630 }
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/** Dirección pública de la página y de la imagen para compartir. Vacío hasta tener dominio: deben ser absolutas. */
function urlTags(url: string) {
  return [
    `<link rel="canonical" href="${url}/" />`,
    `<meta property="og:url" content="${url}/" />`,
    `<meta property="og:image" content="${url}${SHARE_IMAGE.path}" />`,
    `<meta property="og:image:width" content="${SHARE_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${SHARE_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="Emblema de ${site.name}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
}

/** Ficha del negocio para buscadores (schema.org), con los mismos datos que muestra la página. */
function businessData() {
  const { street, postalCode, city, region } = site.address

  return {
    '@context': 'https://schema.org',
    '@type': 'ExerciseGym',
    name: site.name,
    slogan: site.slogan,
    telephone: site.whatsapp.international,
    address: {
      '@type': 'PostalAddress',
      streetAddress: street,
      postalCode,
      addressLocality: city,
      addressRegion: region,
      addressCountry: 'MX',
    },
    openingHoursSpecification: schedule.openingHours.flatMap(({ weekdays, regular }) =>
      regular
        ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: weekdays.map((day) => DAYS[day]), ...regular }]
        : [],
    ),
    sameAs: contact.channels.filter(({ id }) => id === 'social').flatMap(({ links }) => links.map(({ href }) => href)),
    ...(site.url && { url: `${site.url}/`, image: `${site.url}${SHARE_IMAGE.path}` }),
  }
}

/** Etiquetas de `<head>` que salen de `data/`. Las escribe el build. */
export function headTags() {
  const json = JSON.stringify(businessData()).replaceAll('<', '\\u003c')

  return [...(site.url ? urlTags(site.url) : []), `<script type="application/ld+json">${json}</script>`].join('\n    ')
}
