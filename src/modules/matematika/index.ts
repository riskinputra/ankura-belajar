import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { matematikaArt } from './art'
import { BANGUN_LESSON, KURANG_LESSON } from './content/kelas-1'

export const matematikaModule: ModuleDef = {
  id: 'matematika',
  name: 'Matematika',
  color: '#3F7FB8',
  Icon,
  grades: {
    1: [
      { id: 'kurang', title: 'Pengurangan sampai 10', desc: KURANG_LESSON.desc, lesson: KURANG_LESSON },
      { id: 'bangundatar', title: 'Bangun Datar', desc: BANGUN_LESSON.desc, lesson: BANGUN_LESSON },
    ],
  },
  art: matematikaArt,
}
