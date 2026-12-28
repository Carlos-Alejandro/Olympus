import type { PendingValue } from '../types/content.ts'

interface Plan {
  name: string
  description: string
  price: PendingValue
}

export const memberships: { title: string; pending?: string; plans: Plan[] } = {
  title: 'Membresías',
  pending: 'Planes provisionales',
  plans: [
    { name: 'Clase suelta', description: 'Para entrenar un día puntual.', price: null },
    { name: 'Mensual', description: 'Para entrenar de forma constante, mes a mes.', price: null },
    { name: 'Personalizado', description: 'Para trabajar un objetivo concreto con un coach.', price: null },
  ],
}
