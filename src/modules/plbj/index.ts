import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { plbjArt } from './art'
import { BANJIR, CEMILAN, TRANSPORTASI } from './content/kelas-1'

export const plbjModule: ModuleDef = {
  id: 'plbj',
  name: 'Lingkungan dan Budaya Jakarta',
  color: '#D85C8A',
  Icon,
  grades: {
    1: [
      { id: 'cemilan', title: 'Cemilan Khas Betawi', desc: CEMILAN.desc, lesson: CEMILAN },
      { id: 'transportasi', title: 'Alat Transportasi di Jakarta', desc: TRANSPORTASI.desc, lesson: TRANSPORTASI },
      { id: 'banjir', title: 'Bahaya Banjir di Jakarta', desc: BANJIR.desc, lesson: BANJIR },
    ],
  },
  art: plbjArt,
}
