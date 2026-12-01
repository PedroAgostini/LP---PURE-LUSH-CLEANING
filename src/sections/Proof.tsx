// Uses the marquee from 21st.dev/@shadcnspace/components/marquee-01
import { HouseLineIcon, SealCheckIcon, ShieldCheckIcon, StarIcon } from '@phosphor-icons/react'
import { Marquee } from '@/components/ui/marquee-01-utils/marquee'

const ITEMS = [
  { icon: StarIcon, fill: true, strong: '5.0 on Google', rest: 'from 63 reviews' },
  { icon: SealCheckIcon, strong: 'Top Pro on Thumbtack', rest: 'with 4.9 from 70 reviews' },
  { icon: HouseLineIcon, strong: 'Family Run', rest: 'with Philadelphia roots since 1990' },
  { icon: ShieldCheckIcon, strong: 'Insured', rest: 'with vetted, trained teams' },
]

function Item({ icon: Icon, strong, rest, fill }: (typeof ITEMS)[number]) {
  return (
    <div className="flex shrink-0 items-center gap-4 rounded-[24px] border border-white bg-white/88 py-4 pr-7 pl-4 leading-snug shadow-[0_18px_30px_-18px_rgb(4_56_74/0.45)] backdrop-blur-xl">
      <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-mist text-water"><Icon size={30} weight={fill ? 'fill' : 'duotone'} className={fill ? 'text-gold' : ''} aria-hidden /></span>
      <span className="whitespace-nowrap"><strong className="block font-bold">{strong}</strong>{rest}</span>
    </div>
  )
}

export function Proof() {
  return (
    <section aria-label="Why people trust Pure Lush" className="relative z-10 -mt-[84px] -mb-10 overflow-hidden text-ink">
      {/* Read once by screen readers, and shown as a still list with reduced motion. */}
      <ul className="sr-only motion-reduce:not-sr-only motion-reduce:mx-auto motion-reduce:flex motion-reduce:max-w-[1360px] motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-3 motion-reduce:gap-y-4 motion-reduce:px-5 motion-reduce:py-[42px]">
        {ITEMS.map((i) => <li key={i.strong}><Item {...i} /></li>)}
      </ul>
      <div aria-hidden className="motion-reduce:hidden">
        <Marquee pauseOnHover repeat={4} className="px-0 py-[42px] [--duration:36s] [--gap:1.25rem] lg:[--duration:42s]">
          {ITEMS.map((i) => <Item key={i.strong} {...i} />)}
        </Marquee>
      </div>
    </section>
  )
}
