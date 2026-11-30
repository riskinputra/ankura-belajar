// Gaya "soft flat": bentuk membulat tanpa garis tepi, 2 sampai 3 nada per benda, bayangan berwarna, pastel hangat.
// Resep dan daftar periksa ada di .agents/skills/illustration-style/SKILL.md. Nilai di sini diambil dari karakter referensi di assets/characters.

/** Warna kunci wajah dan bayangan lantai (dari karakter referensi). */
export const SOFT = {
  skin: { base: '#FAB792', shade: '#F3A080', light: '#FFCAAA' },
  blush: '#F58F83',
  lip: '#822339',
  tongue: '#E76D78',
  eye: '#262A3D',
  hair: { dark: '#32243F', mid: '#5A3B2E', light: '#F8F6ED' },
  /** Bayangan lantai: elips lavender di bawah kaki atau benda. */
  floor: '#B4ADCE',
  /** Netral lavender untuk bidang putih dan bayangannya. */
  white: { base: '#F7F5FC', shade: '#D8DDF2', deep: '#C9CCE6' },
} as const

type Hsl = [number, number, number]

function toHsl(hex: string): Hsl {
  const h6 = hex.length === 4 ? '#' + [...hex.slice(1)].map((c) => c + c).join('') : hex
  const n = parseInt(h6.slice(1), 16)
  const r = ((n >> 16) & 255) / 255
  const g = ((n >> 8) & 255) / 255
  const b = (n & 255) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const d = max - min
  if (d === 0) return [0, 0, l]
  const s = d / (1 - Math.abs(2 * l - 1))
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  h = (h * 60 + 360) % 360
  return [h, s, l]
}

function fromHsl([h, s, l]: Hsl): string {
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]
  const f = (v: number) => Math.round((v + m) * 255).toString(16).padStart(2, '0')
  return `#${f(r)}${f(g)}${f(b)}`.toUpperCase()
}

/** Nada bayangan: sedikit lebih gelap, hue bergeser sedikit, saturasi turun sedikit (bukan abu-abu). Warna pucat (putih/krem) bergeser lebih jauh ke lavender. */
export function shadeOf(hex: string): string {
  const [h, s, l] = toHsl(hex)
  const pale = s < 0.3 || l > 0.9
  return fromHsl([(h - (pale ? 18 : 5) + 360) % 360, Math.max(0, s - (pale ? 0 : 0.07)), Math.max(0, l - 0.07)])
}

/** Nada sorot: lebih terang dan sedikit lebih lembut. */
export function lightOf(hex: string): string {
  const [h, s, l] = toHsl(hex)
  return fromHsl([h, Math.max(0, s - 0.05), Math.min(0.97, l + 0.08)])
}

/** { base, shade, light } dari satu warna dasar: cara membuat 3 nada tanpa mengarang hex baru. */
export function tones(base: string) {
  return { base, shade: shadeOf(base), light: lightOf(base) }
}

/** Campur dua warna hex: t = 0 hasil a, t = 1 hasil b. */
export function mix(a: string, b: string, t: number): string {
  const p = (h0: string) => {
    const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0
    return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  }
  const [x, y] = [p(a), p(b)]
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
}
