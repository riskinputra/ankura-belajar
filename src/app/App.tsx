import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { BabScreen, KelasScreen, MapelScreen } from '../features/launcher/Launcher'
import { Player } from '../features/player/Player'
import { Done } from '../features/done/Done'
import { Splash } from './Splash'
import { soft } from '../shared/lib/motion'
import type { GradeId, Lesson, Subject } from '../shared/core'
import { findLesson, subjectsFor } from '../modules'

type Screen = 'kelas' | 'mapel' | 'bab' | 'player' | 'selesai'

// Tautan langsung: #presentasi (Inggris), #sholat, #adam, #nuh. Tambah -N untuk mulai dari langkah ke-N, misal #sholat-5.
const deep = /^#([a-z]+)(?:-(\d+))?$/.exec(window.location.hash)
const deepHit = deep ? findLesson(deep[1]) : undefined
const deepLesson: Lesson | undefined = deepHit?.lesson
const deepStart = deepLesson && deep?.[2] ? Math.max(0, Math.min(deepLesson.steps.length - 1, Number(deep[2]) - 1)) : 0
// Splash tampil sekali saat aplikasi dibuka. Dilewati bila memakai tautan langsung (#pelajaran),
// ?nosplash, atau browser otomatis (audit, tangkapan layar). ?splash=1 memaksanya tampil.
const q = new URLSearchParams(window.location.search)
const skipSplash = q.get('splash') === '1' ? false : !!deepLesson || q.has('nosplash') || navigator.webdriver === true
const deepSubject = deepHit?.subject

export default function App() {
  const [screen, setScreen] = useState<Screen>(deepLesson ? 'player' : 'kelas')
  const [dir, setDir] = useState(1)
  const [run, setRun] = useState(0)
  const [grade, setGrade] = useState<GradeId>(deepHit?.grade ?? 1)
  const [subject, setSubject] = useState<Subject | null>(deepSubject ?? null)
  const [lesson, setLesson] = useState<Lesson | null>(deepLesson ?? null)
  const [booting, setBooting] = useState(!skipSplash)

  const go = (s: Screen, d: number) => {
    setDir(d)
    setScreen(s)
  }

  const startPlayer = (l: Lesson) => {
    try {
      void document.documentElement.requestFullscreen?.().catch(() => undefined)
    } catch {
      /* layar penuh tidak tersedia di frame ini */
    }
    setLesson(l)
    setRun((r) => r + 1)
    go('player', 1)
  }

  const leavePlayer = () => {
    try {
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined)
    } catch {
      /* diabaikan */
    }
    if (!subject) setSubject(subjectsFor(grade)[0])
    go('bab', -1)
  }

  if (booting) {
    return (
      <MotionConfig reducedMotion="user">
        <Splash onDone={() => setBooting(false)} />
      </MotionConfig>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 36 * dir }}
          animate={{ opacity: 1, x: 0, transition: soft }}
          exit={{ opacity: 0, x: -36 * dir, transition: { duration: 0.14 } }}
          style={{ minHeight: '100dvh' }}
        >
          {screen === 'kelas' && <KelasScreen
              onPick={(g) => {
                setGrade(g)
                go('mapel', 1)
              }}
            />}
          {screen === 'mapel' && (
            <MapelScreen
              grade={grade}
              onBack={() => go('kelas', -1)}
              onPick={(s) => {
                setSubject(s)
                go('bab', 1)
              }}
            />
          )}
          {screen === 'bab' && subject && <BabScreen grade={grade} subject={subject} onBack={() => go('mapel', -1)} onStart={startPlayer} />}
          {screen === 'player' && lesson && (
            <Player key={run} lesson={lesson} start={run === 0 ? deepStart : 0} onExit={leavePlayer} onDone={() => go('selesai', 1)} />
          )}
          {screen === 'selesai' && lesson && <Done lesson={lesson} onAgain={() => startPlayer(lesson)} onBack={leavePlayer} />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  )
}
