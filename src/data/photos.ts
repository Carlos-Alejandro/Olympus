import aboutMovement from '../assets/images/about-movement.webp'
import aboutScaled from '../assets/images/about-scaled.webp'
import aboutVaried from '../assets/images/about-varied.webp'
import coach from '../assets/images/coach.webp'
import communityCrew from '../assets/images/community-crew.webp'
import communityFamily from '../assets/images/community-family.webp'
import communityTeam from '../assets/images/community-team.webp'
import contact from '../assets/images/contact.webp'
import facilityBarbell from '../assets/images/facility-barbell.webp'
import facilityFloor from '../assets/images/facility-floor.webp'
import facilityRings from '../assets/images/facility-rings.webp'
import mural from '../assets/images/mural.webp'
import programCrossfit from '../assets/images/program-crossfit.webp'
import programFundamentals from '../assets/images/program-fundamentals.webp'
import programGymnastics from '../assets/images/program-gymnastics.webp'
import programWeightlifting from '../assets/images/program-weightlifting.webp'
import schedule from '../assets/images/schedule.webp'
import type { Photo } from '../types/content.ts'

export const photos = {
  // Propias del gimnasio
  coach: { src: coach, alt: 'El coach de Olympus flexiona los brazos frente al emblema pintado en la pared', width: 1400, height: 1076 },
  communityTeam: { src: communityTeam, alt: 'Nueve integrantes con la playera de Olympus', width: 1600, height: 1010 },
  communityFamily: { src: communityFamily, alt: 'Grupo de atletas al terminar la clase, frente al mural del gimnasio', width: 1200, height: 800 },
  communityCrew: { src: communityCrew, alt: 'Cinco atletas bajo el emblema de Olympus pintado en la pared', width: 1200, height: 806 },
  mural: { src: mural, alt: 'Mural del gimnasio con guerreros y un oso', width: 1800, height: 335 },
  // De archivo: se sustituyen por fotos propias antes de publicar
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
  schedule: { src: schedule, alt: 'Atleta con una barra sobre los hombros', width: 1100, height: 1400 },
  contact: { src: contact, alt: '', width: 1600, height: 1067 },
} satisfies Record<string, Photo>
