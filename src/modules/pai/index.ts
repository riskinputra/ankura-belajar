import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { paiArt } from './art'
import { ADAM, NUH, SHOLAT } from './content/kelas-1'

export const paiModule: ModuleDef = {
  id: 'pai',
  name: 'Pendidikan Agama Islam',
  color: '#1FA38A',
  Icon,
  grades: {
    1: [
      { id: 'sholat', title: 'Sholat', desc: 'Nama dan rakaat, gerakan, dan bacaan shalat', lesson: SHOLAT },
      { id: 'adam', title: 'Kisah Nabi Adam', desc: 'Penciptaan Adam, Iblis, Hawa, dan pohon khuldi', lesson: ADAM },
      { id: 'nuh', title: 'Kisah Nabi Nuh', desc: 'Dakwah 950 tahun, kaum yang menolak, dan bahtera', lesson: NUH },
    ],
  },
  art: paiArt,
}
