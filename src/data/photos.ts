import aboutMovement from '../assets/images/about-movement.webp'
import aboutScaled from '../assets/images/about-scaled.webp'
import aboutVaried from '../assets/images/about-varied.webp'
import coach from '../assets/images/coach.webp'
import communityCrew from '../assets/images/community-crew.webp'
import communityCrewSmall from '../assets/images/community-crew-small.webp'
import communityFamily from '../assets/images/community-family.webp'
import communityFamilySmall from '../assets/images/community-family-small.webp'
import communityTeam from '../assets/images/community-team.webp'
import communityTeamSmall from '../assets/images/community-team-small.webp'
import contact from '../assets/images/contact.webp'
import contactSmall from '../assets/images/contact-small.webp'
import facilityBarbell from '../assets/images/facility-barbell.webp'
import facilityBarbellSmall from '../assets/images/facility-barbell-small.webp'
import facilityFloor from '../assets/images/facility-floor.webp'
import facilityFloorSmall from '../assets/images/facility-floor-small.webp'
import facilityRings from '../assets/images/facility-rings.webp'
import facilityRingsSmall from '../assets/images/facility-rings-small.webp'
import mural from '../assets/images/mural.webp'
import programConditioning from '../assets/images/program-conditioning.webp'
import programGymnastics from '../assets/images/program-gymnastics.webp'
import programStrength from '../assets/images/program-strength.webp'
import programWeightlifting from '../assets/images/program-weightlifting.webp'
import type { Photo } from '../types/content.ts'

/** Ancho que ocupa cada foto de la comunidad. */
const communitySizes = '(min-width: 1024px) 38vw, (min-width: 640px) 70vw, 84vw'

export const photos = {
  // Propias del gimnasio
  coach: { src: coach, alt: 'El coach de Olympus flexiona los brazos frente al emblema pintado en la pared', width: 1400, height: 1076 },
  communityTeam: {
    src: communityTeam, alt: 'Nueve integrantes con la playera de Olympus', width: 1600, height: 1010,
    srcSet: `${communityTeamSmall} 840w, ${communityTeam} 1600w`,
    sizes: communitySizes,
  },
  communityFamily: {
    src: communityFamily, alt: 'Grupo de atletas al terminar la clase, frente al mural del gimnasio', width: 1200, height: 800,
    srcSet: `${communityFamilySmall} 840w, ${communityFamily} 1200w`,
    sizes: communitySizes,
  },
  communityCrew: {
    src: communityCrew, alt: 'Cinco atletas bajo el emblema de Olympus pintado en la pared', width: 1200, height: 806,
    srcSet: `${communityCrewSmall} 840w, ${communityCrew} 1200w`,
    sizes: communitySizes,
  },
  mural: { src: mural, alt: 'Mural del gimnasio con guerreros y un oso', width: 1800, height: 335 },
  // De archivo: se sustituyen por fotos propias antes de publicar
  aboutVaried: { src: aboutVaried, alt: 'Pesa rusa, balón medicinal y cuerda sobre un cajón', width: 1800, height: 1200 },
  aboutMovement: { src: aboutMovement, alt: 'Persona levantando una barra cargada del suelo', width: 1800, height: 1200 },
  aboutScaled: { src: aboutScaled, alt: 'Discos montados en el extremo de una barra', width: 1800, height: 1200 },
  programStrength: { src: programStrength, alt: 'Persona a punto de levantar una pesa rusa del suelo', width: 1000, height: 750 },
  programWeightlifting: { src: programWeightlifting, alt: 'Atleta con una barra cargada sobre los hombros', width: 1000, height: 750 },
  programGymnastics: { src: programGymnastics, alt: 'Atleta sostenida en las anillas', width: 1000, height: 750 },
  programConditioning: { src: programConditioning, alt: 'Grupo de entrenamiento chocando las manos', width: 1000, height: 750 },
  facilityFloor: {
    src: facilityFloor, alt: 'Pesas rusas sobre el suelo de un gimnasio', width: 1600, height: 1067,
    srcSet: `${facilityFloorSmall} 900w, ${facilityFloor} 1600w`,
    sizes: '(min-width: 1024px) 60vw, (min-width: 640px) 100vw, 27rem',
  },
  facilityBarbell: {
    src: facilityBarbell, alt: 'Disco montado en una barra apoyada en el suelo', width: 900, height: 1200,
    srcSet: `${facilityBarbellSmall} 480w, ${facilityBarbell} 900w`,
    sizes: '(min-width: 1024px) 32rem, (min-width: 640px) 50vw, 14rem',
  },
  facilityRings: {
    src: facilityRings, alt: 'Anillas y cuerdas colgadas del techo de una nave', width: 900, height: 1200,
    srcSet: `${facilityRingsSmall} 480w, ${facilityRings} 900w`,
    sizes: '(min-width: 1024px) 32rem, (min-width: 640px) 50vw, 14rem',
  },
  contact: {
    src: contact, alt: '', width: 1600, height: 1067,
    srcSet: `${contactSmall} 960w, ${contact} 1600w`,
    sizes: '(min-width: 1024px) 60vw, 100vw',
  },
} satisfies Record<string, Photo>
