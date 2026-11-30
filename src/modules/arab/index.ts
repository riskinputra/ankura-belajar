import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { arabArt } from './art'
import { BERMAIN_LESSON, KELUARGA_LESSON } from './content/kelas-1'

export const arabModule: ModuleDef = {
  id: 'arab',
  name: 'Bahasa Arab',
  color: '#C9783A',
  Icon,
  grades: {
    1: [
      { id: 'keluargaku', title: 'Keluargaku', desc: KELUARGA_LESSON.desc, lesson: KELUARGA_LESSON },
      { id: 'bermain', title: 'Ayo Kita Bermain', desc: BERMAIN_LESSON.desc, lesson: BERMAIN_LESSON },
    ],
  },
  art: arabArt,
}
