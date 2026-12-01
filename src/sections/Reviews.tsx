// Uses the marquee from 21st.dev/@shadcnspace/components/marquee-01
import { ArrowUpRightIcon, SealCheckIcon, StarIcon } from '@phosphor-icons/react'
import { Marquee } from '@/components/ui/marquee-01-utils/marquee'
import { GOOGLE, THUMBTACK, reviews } from '@/data/content'
import { title } from '@/lib/title'
import { Bubbles } from './Bubbles'

const base = import.meta.env.BASE_URL
type Review = (typeof reviews)[number]

function Stars({ size = 18 }: { size?: number }) {
  return <span role="img" aria-label="5 out of 5 stars" className="flex gap-0.5 text-[#e0a02c]">{[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} size={size} weight="fill" aria-hidden />)}</span>
}
function Source({ name, size = 22 }: { name: string; size?: number }) {
  return name === 'Google' ? <img src={`${base}brand/google.svg`} alt="" width={size} height={size} /> : <SealCheckIcon size={size + 2} weight="fill" className="text-[#009fd9]" aria-hidden />
}
const initials = (n: string) => n.replace(/\./g, '').split(' ').map((w) => w[0]).slice(0, 2).join('')

function Card({ r }: { r: Review }) {
  return (
    <figure className="flex w-full flex-col rounded-[28px] border border-white bg-white p-6 text-ink shadow-[0_24px_44px_-28px_rgb(2_40_54/0.75)]">
      <div className="flex items-center justify-between gap-3"><Stars /><span className="rounded-xl bg-mist px-3 py-1 text-[0.85rem] font-semibold whitespace-nowrap text-[#075a72]">{title(r.tag).replace(/-/g, '\u2011')}</span></div>
      <p className="mt-4 text-[1.06rem] leading-normal">{r.text}</p>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-[#e3f1f5] pt-4">
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-water text-[0.95rem] font-bold text-white">{initials(r.name)}</span>
        <span className="flex-1 leading-tight"><strong className="block font-[650]">{r.name}</strong><span className="text-[0.92rem] text-slate">{r.source}</span></span>
        <Source name={r.source} />
      </figcaption>
    </figure>
  )
}

function Rating({ href, score, label, count, name }: { href: string; score: string; label: string; count: string; name: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="group flex items-center gap-4 rounded-[24px] bg-white p-4 transition-[background-color] duration-200 hover:bg-mist">
      <span className="grid size-14 shrink-0 place-items-center rounded-[18px] bg-mist group-hover:bg-white"><Source name={name} size={30} /></span>
      <span className="flex-1 leading-tight"><strong className="block text-[1.06rem] font-[650]">{label}</strong><span className="text-[0.95rem] text-slate">{count}</span></span>
      <span className="text-[1.9rem] leading-none font-[650] tracking-tight">{score}</span>
    </a>
  )
}

export function Reviews() {
  const a = reviews.slice(0, 3)
  const b = reviews.slice(3)
  return (
    <section aria-labelledby="reviews-h" className="relative isolate overflow-hidden bg-[#0d5c70] py-[clamp(4rem,7vw,6.5rem)] text-white">
      <img src={`${base}img/window.webp`} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover object-right" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,rgb(3_72_92/0.9),rgb(3_88_110/0.62)_60%,rgb(3_88_110/0.5))]" />
      <Bubbles items={[{ x: '3%', y: '10%', s: 120, hide: true }, { x: '34%', y: '82%', s: 64, hide: true }, { x: '92%', y: '4%', s: 90, hide: true }]} />
      <div className="wrap relative">
        <h2 id="reviews-h" className="text-center">What Clients Tell Us After We Leave</h2>
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] lg:items-center lg:gap-10">
          <div className="glass rounded-[34px] bg-white/90 p-6 text-ink sm:p-8">
            <span className="mb-6 grid size-16 place-items-center rounded-[20px] bg-white shadow-[0_14px_30px_-18px_rgb(4_56_74/0.6)]"><Source name="Google" size={36} /></span>
            <p className="flex items-end gap-4"><span className="text-[5.25rem] leading-[0.82] font-[650] tracking-[-0.05em] text-water">5.0</span><span className="pb-0.5"><Stars size={26} /><span className="mt-1.5 block leading-tight font-semibold">on Google<br />from 63 reviews</span></span></p>
            <div className="mt-6 grid gap-3">
              <Rating href={THUMBTACK} name="Thumbtack" score="4.9" label="Top Pro on Thumbtack" count="70 reviews" />
            </div>
            <a href={GOOGLE} target="_blank" rel="noopener" className="btn mt-5 w-full px-4">Read All 63 Reviews on Google<ArrowUpRightIcon size={20} aria-hidden /></a>
            <p className="mt-4 text-center text-[0.9rem] leading-snug text-slate">The cards sum up public reviews. Follow the links to read them in full.</p>
          </div>
          <ul className="sr-only motion-reduce:not-sr-only motion-reduce:grid motion-reduce:gap-4 sm:motion-reduce:grid-cols-2">{reviews.map((r) => <li key={r.name}><Card r={r} /></li>)}</ul>
          <div aria-hidden className="min-w-0 motion-reduce:hidden">
            <div className="hidden h-[600px] grid-cols-2 gap-5 overflow-hidden [mask-image:linear-gradient(transparent,#000_9%,#000_91%,transparent)] sm:grid">
              <Marquee vertical pauseOnHover repeat={4} className="h-full p-0 [--duration:34s] [--gap:1.25rem]">{a.map((r) => <Card key={r.name} r={r} />)}</Marquee>
              <Marquee vertical reverse pauseOnHover repeat={4} className="h-full p-0 [--duration:40s] [--gap:1.25rem]">{b.map((r) => <Card key={r.name} r={r} />)}</Marquee>
            </div>
            <div className="-mx-[clamp(1.1rem,4vw,3rem)] sm:hidden">
              <Marquee pauseOnHover repeat={3} className="items-stretch p-0 pb-6 [--duration:52s] [--gap:0.9rem] active:[&_.animate-marquee]:[animation-play-state:paused]">{reviews.map((r) => <div key={r.name} className="flex w-[304px] shrink-0"><Card r={r} /></div>)}</Marquee>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
