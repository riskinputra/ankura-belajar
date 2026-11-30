import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { tahsinArt } from './art'
import { HARAKAT_LESSON, HIJA_LESSON } from './content/kelas-1'

export const tahsinModule: ModuleDef = {
  id: 'tahsin',
  name: 'Tahsin',
  color: '#2E9E6B',
  Icon,
  grades: {
    1: [
      { id: 'hijaiyyah', title: 'Huruf Hijaiyyah', desc: HIJA_LESSON.desc, lesson: HIJA_LESSON },
      { id: 'harakat', title: 'Mengenal Harakat', desc: HARAKAT_LESSON.desc, lesson: HARAKAT_LESSON },
    ],
  },
  art: tahsinArt,
}
