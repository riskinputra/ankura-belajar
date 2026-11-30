import type { ArtEntry, ArtProps } from '../core'

type ArtComponent = ArtEntry['Component']
const REGISTRY = new Map<string, { owner: string; Component: ArtComponent }>()

/** Dipanggil registry modul untuk tiap modul. Dua modul tidak boleh memakai awalan yang sama. */
export function registerArt(owner: string, entries: ArtEntry[]) {
  for (const { prefixes, Component } of entries) {
    for (const p of prefixes) {
      const held = REGISTRY.get(p)
      if (held && held.owner !== owner) throw new Error(`Awalan ilustrasi "${p}" dipakai ganda oleh "${held.owner}" dan "${owner}"`)
      REGISTRY.set(p, { owner, Component })
    }
  }
}

export const artPrefixes = () => [...REGISTRY.keys()]

/** Router ilustrasi: kunci "awalan:b:c:d" dicari di registry. Shared tidak tahu isi modul mana pun. */
export function Art({ k, viewBox = '0 0 400 500' }: { k: string; viewBox?: string }) {
  const [a, b, c, d] = k.split(':')
  const Component = REGISTRY.get(a)?.Component
  const props: ArtProps = { a, b, c, d }
  return (
    <svg viewBox={viewBox} width="100%" height="100%" role="img" aria-hidden style={{ display: 'block', overflow: 'visible' }}>
      {Component ? <Component {...props} /> : null}
    </svg>
  )
}
