import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { indonesiaArt } from './art'
import { BERLATIH_LESSON, SEHAT_LESSON } from './content/kelas-1'

export const indonesiaModule: ModuleDef = {
  id: 'indonesia',
  name: 'Bahasa Indonesia',
  color: '#E8634F',
  Icon,
  grades: {
    1: [
      { id: 'sehat', title: 'Aku Menjaga Kesehatan', desc: SEHAT_LESSON.desc, lesson: SEHAT_LESSON },
      { id: 'berlatih', title: 'Berlatih Supaya Bisa', desc: BERLATIH_LESSON.desc, lesson: BERLATIH_LESSON },
    ],
  },
  art: indonesiaArt,
}
