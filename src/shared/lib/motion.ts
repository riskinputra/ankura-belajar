// Preset gerak tunggal. Semua animasi mengambil dari sini supaya tempo dan rasa pantulnya konsisten.
export const pop = { type: 'spring', stiffness: 420, damping: 19, mass: 0.9 } as const
export const soft = { type: 'spring', stiffness: 190, damping: 24 } as const
export const camera = { type: 'spring', stiffness: 85, damping: 19, mass: 1 } as const
export const leave = { duration: 0.14, ease: 'easeIn' } as const

export const buzz = (ms = 6) => {
  try {
    navigator.vibrate?.(ms)
  } catch {
    /* perangkat tanpa getar */
  }
}
