import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { pjokArt } from './art'
import { KECIL_LESSON, MANIP_LESSON } from './content/kelas-1'

export const pjokModule: ModuleDef = {
  id: 'pjok',
  name: 'PJOK',
  color: '#6C8CE8',
  Icon,
  grades: {
    1: [
      { id: 'manipulatif', title: 'Gerak Manipulatif', desc: MANIP_LESSON.desc, lesson: MANIP_LESSON },
      { id: 'bola-kecil', title: 'Permainan Bola Kecil', desc: KECIL_LESSON.desc, lesson: KECIL_LESSON },
    ],
  },
  art: pjokArt,
}
