import type { ModuleDef } from '../../shared/core'
import { Icon } from './Icon'
import { inggrisArt } from './art'
import { MOTHER_LESSON, PLAY_LESSON } from './content/kelas-1'
import { FACE } from './face/lesson'
import { faceEngine } from './face/engine'

export const inggrisModule: ModuleDef = {
  id: 'inggris',
  name: 'Bahasa Inggris',
  color: '#FF6A57',
  Icon,
  grades: {
    1: [
      { id: 'face', title: 'My Face and My Body', desc: FACE.desc, lesson: FACE },
      { id: 'mother', title: 'My Mother Is Kind', desc: MOTHER_LESSON.desc, lesson: MOTHER_LESSON },
      { id: 'play', title: "Let's Play", desc: PLAY_LESSON.desc, lesson: PLAY_LESSON },
    ],
  },
  art: inggrisArt,
  engines: { face: faceEngine },
}
