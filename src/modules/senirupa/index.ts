import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { senirupaArt } from './art'
import { ALAT_LESSON } from './content/kelas-1'

export const senirupaModule: ModuleDef = {
  id: 'senirupa',
  name: 'Seni Rupa',
  color: '#B58AE0',
  Icon,
  grades: {
    1: [{ id: 'alat', title: 'Alat dan Bahan di Sekitar Kita', desc: ALAT_LESSON.desc, lesson: ALAT_LESSON }
    ],
  },
  art: senirupaArt,
}
