// Registry modul: SATU-SATUNYA pintu masuk features/ dan app/ ke isi mata pelajaran.
// Urutan di sini adalah urutan tampil di layar "Pilih mata pelajaran".
import type { Engine, EngineId, GradeId, Lesson, ModuleDef, Subject } from '../shared/core'
import { GRADES } from '../shared/core'
import { registerArt } from '../shared/art-kit'
import { slideEngine } from '../shared/engines/slide'
import { arabModule } from './arab'
import { tahsinModule } from './tahsin'
import { matematikaModule } from './matematika'
import { paiModule } from './pai'
import { pknModule } from './pkn'
import { inggrisModule } from './inggris'
import { indonesiaModule } from './indonesia'
import { senirupaModule } from './senirupa'
import { informatikaModule } from './informatika'
import { pjokModule } from './pjok'
import { plbjModule } from './plbj'

export const MODULES: ModuleDef[] = [
  arabModule,
  tahsinModule,
  matematikaModule,
  paiModule,
  pknModule,
  inggrisModule,
  indonesiaModule,
  senirupaModule,
  informatikaModule,
  pjokModule,
  plbjModule,
]

for (const m of MODULES) registerArt(m.id, m.art)

/** Semua engine penyaji: "slide" (bawaan, shared) ditambah engine yang dibawa modul (mis. "face" milik Inggris). */
export const ENGINES = { slide: slideEngine, ...Object.assign({}, ...MODULES.map((m) => m.engines ?? {})) } as Record<EngineId, Engine>

/** Mapel yang punya bab untuk kelas tertentu. */
export function subjectsFor(grade: GradeId): Subject[] {
  return MODULES.filter((m) => m.grades[grade]).map((m) => ({ id: m.id, name: m.name, color: m.color, Icon: m.Icon, babs: m.grades[grade] ?? [] }))
}

/** Kelas yang sudah berisi konten. */
export const AVAILABLE_GRADES: GradeId[] = GRADES.filter((g) => MODULES.some((m) => m.grades[g]))

/** Semua pelajaran di semua kelas. hash harus unik secara global. */
export const LESSONS: Lesson[] = AVAILABLE_GRADES.flatMap((g) => subjectsFor(g).flatMap((s) => s.babs.flatMap((b) => (b.lesson ? [b.lesson] : []))))

export function findLesson(hash: string): { lesson: Lesson; grade: GradeId; subject: Subject } | undefined {
  for (const grade of AVAILABLE_GRADES)
    for (const subject of subjectsFor(grade))
      for (const b of subject.babs) if (b.lesson?.hash === hash) return { lesson: b.lesson, grade, subject }
  return undefined
}
