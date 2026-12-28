import aboutMovement from '../assets/images/about-movement.webp'
import aboutScaled from '../assets/images/about-scaled.webp'
import aboutVaried from '../assets/images/about-varied.webp'
import coach1 from '../assets/images/coach-1.webp'
import coach2 from '../assets/images/coach-2.webp'
import coach3 from '../assets/images/coach-3.webp'
import contact from '../assets/images/contact.webp'
import facilityBarbell from '../assets/images/facility-barbell.webp'
import facilityFloor from '../assets/images/facility-floor.webp'
import facilityRings from '../assets/images/facility-rings.webp'
import programCrossfit from '../assets/images/program-crossfit.webp'
import programFundamentals from '../assets/images/program-fundamentals.webp'
import programGymnastics from '../assets/images/program-gymnastics.webp'
import programWeightlifting from '../assets/images/program-weightlifting.webp'
import schedule from '../assets/images/schedule.webp'
import type { Photo } from '../types/content.ts'

/** Fotografías de archivo, no son del gimnasio. Se sustituyen por fotos propias antes de publicar. */
export const photos = {
  aboutVaried: { src: aboutVaried, alt: 'Pesa rusa, balón medicinal y cuerda sobre un cajón', width: 1800, height: 1200 },
  aboutMovement: { src: aboutMovement, alt: 'Persona levantando una barra cargada del suelo', width: 1800, height: 1200 },
  aboutScaled: { src: aboutScaled, alt: 'Discos montados en el extremo de una barra', width: 1800, height: 1200 },
  programFundamentals: { src: programFundamentals, alt: 'Persona a punto de levantar una pesa rusa del suelo', width: 1000, height: 750 },
  programCrossfit: { src: programCrossfit, alt: 'Grupo de entrenamiento chocando las manos', width: 1000, height: 750 },
  programWeightlifting: { src: programWeightlifting, alt: 'Atleta con una barra cargada sobre los hombros', width: 1000, height: 750 },
  programGymnastics: { src: programGymnastics, alt: 'Atleta sostenida en las anillas', width: 1000, height: 750 },
  facilityFloor: { src: facilityFloor, alt: 'Pesas rusas sobre el suelo de un gimnasio', width: 1600, height: 1067 },
  facilityBarbell: { src: facilityBarbell, alt: 'Disco montado en una barra apoyada en el suelo', width: 900, height: 1200 },
  facilityRings: { src: facilityRings, alt: 'Anillas y cuerdas colgadas del techo de una nave', width: 900, height: 1200 },
  coach1: { src: coach1, alt: 'Persona de espaldas con una barra sobre los hombros', width: 900, height: 1125 },
  coach2: { src: coach2, alt: 'Persona con una mancuerna en cada mano, sin mostrar el rostro', width: 900, height: 1125 },
  coach3: { src: coach3, alt: 'Persona de espaldas levantando una barra', width: 900, height: 1125 },
  schedule: { src: schedule, alt: 'Atleta con una barra sobre los hombros', width: 1100, height: 1400 },
  contact: { src: contact, alt: '', width: 1600, height: 1067 },
} satisfies Record<string, Photo>
