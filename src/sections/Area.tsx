import { useInView } from 'motion/react'
import { lazy, Suspense, useCallback, useRef, useState } from 'react'
import { ArrowRightIcon } from '@phosphor-icons/react'
import { CTA, CTA_HREF, PHONE, PHONE_HREF } from '@/data/content'
import { COUNTIES, MAP_H, MAP_W, RIVER } from '@/data/map'

const ServiceMap = lazy(() => import('./ServiceMap'))
const STATES = [
  { name: 'Pennsylvania', tone: 'pa', counties: ['Philadelphia', 'Bucks', 'Montgomery', 'Delaware'] },
  { name: 'New Jersey', tone: 'nj', counties: ['Burlington', 'Camden', 'Gloucester'] },
]

/* Shown while the street map loads, and kept if it cannot load. */
function StaticMap({ active }: { active: string | null }) {
  return (
    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden className="absolute inset-y-0 right-0 h-full w-full p-6 lg:w-[60%]">
      {COUNTIES.map((c) => <path key={c.name} d={c.d} fill={c.state === 'PA' ? '#0a7390' : '#12907c'} fillOpacity={active && active !== c.name ? 0.45 : 1} stroke="#fff" strokeWidth="4" strokeLinejoin="round" />)}
      <path d={RIVER} fill="none" stroke="#d8f3ff" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export function Area() {
  const box = useRef<HTMLDivElement>(null)
  const near = useInView(box, { once: true, margin: '500px 0px' })
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [active, setActive] = useState<string | null>(null)
  const ready = useCallback(() => setState('ready'), [])
  const fail = useCallback(() => setState((s) => (s === 'ready' ? s : 'failed')), [])
  const pick = useCallback((n: string) => setActive((a) => (a === n ? null : n)), [])
  return (
    <section aria-labelledby="area-h" className="pt-[clamp(3.5rem,6vw,6rem)] pb-[clamp(3.5rem,6vw,6rem)]">
      <div className="wrap">
        <div className="relative lg:h-[612px]">
          <div ref={box} role="region" aria-label="Map of the seven counties Pure Lush serves around the Delaware River" className="pool relative h-[min(96vw,420px)] overflow-hidden rounded-[34px] border-4 border-white shadow-[0_40px_80px_-40px_rgb(4_56_74/0.55)] lg:absolute lg:inset-0 lg:h-full lg:rounded-[40px]">
            {state !== 'ready' && <StaticMap active={active} />}
            {near && state !== 'failed' && <Suspense fallback={null}><div className={`absolute inset-0 transition-opacity duration-500 ${state === 'ready' ? '' : 'opacity-0'}`}><ServiceMap active={active} onPick={pick} onReady={ready} onFail={fail} /></div></Suspense>}
          </div>
          <div className="glass relative z-10 mx-3 -mt-12 rounded-[30px] p-6 sm:p-8 lg:absolute lg:inset-y-6 lg:left-6 lg:mx-0 lg:mt-0 lg:flex lg:w-[440px] lg:flex-col lg:justify-center">
            <h2 id="area-h" className="text-[clamp(2rem,3vw,2.6rem)]">We Clean on Both Sides of the River</h2>
            <div className="mt-6 grid gap-5">
              {STATES.map((s) => (
                <div key={s.name}>
                  <h3 className="flex items-center gap-2.5 font-bold"><span aria-hidden className={`size-3.5 rounded-full ${s.tone === 'pa' ? 'bg-water' : 'bg-[#12907c]'}`} />{s.name} Counties</h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {s.counties.map((c) => {
                      const on = active === c
                      const tone = s.tone === 'pa' ? (on ? 'bg-water border-water text-white' : 'hover:border-water') : on ? 'bg-[#0f6b5d] border-[#0f6b5d] text-white' : 'hover:border-[#0f6b5d]'
                      return <button key={c} type="button" aria-pressed={on} aria-label={`${c} County`} onClick={() => pick(c)} className={`min-h-11 rounded-2xl border px-3.5 font-semibold transition-colors duration-200 ${on ? '' : 'border-rule bg-white'} ${tone}`}>{c}</button>
                    })}
                  </div>
                </div>
              ))}
            </div>
            <a href={CTA_HREF} className="btn mt-7 w-full">{CTA}<ArrowRightIcon size={19} aria-hidden /></a>
            <p className="mt-5 text-[0.98rem] leading-snug">Not sure if we reach you? Call <a href={PHONE_HREF} className="font-semibold whitespace-nowrap text-[#075a72] underline underline-offset-4">{PHONE}</a> and we will tell you.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
