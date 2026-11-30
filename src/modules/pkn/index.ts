import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { pknArt } from './art'
import { ATURAN } from './content/kelas-1'

export const pknModule: ModuleDef = {
  id: 'pkn',
  name: 'Pendidikan Pancasila',
  color: '#8E6CE0',
  Icon,
  grades: {
    1: [{ id: 'aturan', title: 'Aturan di Lingkungan Keluarga', desc: ATURAN.desc, lesson: ATURAN }
    ],
  },
  art: pknArt,
}
