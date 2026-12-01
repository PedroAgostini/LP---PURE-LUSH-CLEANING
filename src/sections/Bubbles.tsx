type B = { x: string; y: string; s: number; d?: number; hide?: boolean }
export function Bubbles({ items }: { items: B[] }) {
  return <>{items.map((b, i) => <span key={i} aria-hidden className={`bubble ${b.hide ? 'max-md:hidden' : ''}`} style={{ left: b.x, top: b.y, width: b.s, height: b.s, animationDelay: `${-(b.d ?? i * 2)}s`, animationDuration: `${9 + (i % 4) * 2}s` }} />)}</>
}
