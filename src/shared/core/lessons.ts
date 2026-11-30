import type { Lesson, Notes } from './types'

export function lessonLabel(lesson: Lesson, i: number): string {
  if (lesson.engine === 'face') return lesson.steps[i].sentence.join(' ').replace(/[[\]]/g, '')
  const s = lesson.steps[i]
  return s.heading ?? s.latin ?? s.big ?? ''
}

export function lessonNotes(lesson: Lesson, i: number): Partial<Notes> {
  if (lesson.engine === 'face') return lesson.steps[i].notes ?? lesson.scenes?.[lesson.steps[i].scene]?.notes ?? {}
  return lesson.scenes[lesson.steps[i].scene].notes ?? {}
}
