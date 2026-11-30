import { AnimatePresence, motion } from 'motion/react'
import { leave, soft } from '../lib/motion'
import { Art } from './registry'

/** Panel ilustrasi dengan transisi. Slide dengan awalan "pose" berbagi satu kunci supaya pose berganti halus. */
export function ArtStage({ art }: { art: string }) {
  const group = art.startsWith('pose') ? 'pose' : art
  return (
    <AnimatePresence mode="wait" initial>
      <motion.div
        key={group}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0, transition: soft }}
        exit={{ opacity: 0, transition: leave }}
        style={{ height: '100%', aspectRatio: '4 / 5', flex: 'none' }}
      >
        <Art k={art} />
      </motion.div>
    </AnimatePresence>
  )
}
