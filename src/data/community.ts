import type { Photo } from '../types/content.ts'
import { photos } from './photos.ts'
import { site } from './site.ts'

/** Fotografías del gimnasio y de su gente. */
export const community: { title: string; intro: string; mural: Photo; items: Photo[] } = {
  title: site.slogan,
  intro: 'Ellos ya entrenan en Olympus. Falta tu lugar en la foto.',
  mural: photos.mural,
  items: [photos.communityTeam, photos.communityFamily, photos.communityCrew],
}
