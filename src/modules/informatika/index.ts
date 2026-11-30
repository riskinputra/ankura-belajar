import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { informatikaArt } from './art'
import { BERPIKIR_LESSON, SINYAL_LESSON } from './content/kelas-1'

export const informatikaModule: ModuleDef = {
  id: 'informatika',
  name: 'Informatika',
  color: '#FFC83D',
  Icon,
  grades: {
    1: [
      { id: 'sinyal', title: 'Aku Mengenal Sinyal Komunikasi', desc: SINYAL_LESSON.desc, lesson: SINYAL_LESSON },
      { id: 'berpikir', title: 'Aku Berpikir', desc: BERPIKIR_LESSON.desc, lesson: BERPIKIR_LESSON },
    ],
  },
  art: informatikaArt,
}
