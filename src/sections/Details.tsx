import { animate, useInView, useReducedMotion } from 'motion/react'
import { ArmchairIcon, BedIcon, SparkleIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { CTA, CTA_HREF, details } from '@/data/content'

const ICONS = [BedIcon, SparkleIcon, ArmchairIcon]

/* Blade runs the full height, handle sits in the middle and reaches over the soap. */
function Squeegee() {
  return (
    <>
      <div className="absolute inset-y-0 -left-[3px] w-[5px] bg-[#10252c]" />
      <div className="absolute inset-y-0 left-[2px] w-[15px] bg-[linear-gradient(90deg,#8fa5ad,#f7fbfc_38%,#c9d8dd_62%,#7d949d)] shadow-[6px_0_22px_rgb(4_56_74/0.35)]" />
      <svg viewBox="0 0 190 96" className="absolute top-1/2 left-[9px] h-[96px] w-[190px] -translate-y-1/2 drop-shadow-[0_14px_16px_rgb(4_56_74/0.4)] max-sm:w-[150px] max-sm:h-[76px]">
        <defs>
          <linearGradient id="sq-m" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f7fbfc" /><stop offset=".5" stopColor="#c3d3d9" /><stop offset="1" stopColor="#7f969f" /></linearGradient>
          <linearGradient id="sq-g" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#1fa0bf" /><stop offset=".45" stopColor="#0a7390" /><stop offset="1" stopColor="#054b60" /></linearGradient>
        </defs>
        <path d="M0 8 C22 14 32 30 48 38 L66 38 L66 58 L48 58 C32 66 22 82 0 88 Z" fill="url(#sq-m)" />
        <rect x="58" y="32" width="130" height="32" rx="16" fill="url(#sq-g)" />
        <path d="M74 38 H164" stroke="#fff" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
        <path d="M112 41v14M122 41v14M132 41v14M142 41v14" stroke="#04384a" strokeOpacity=".55" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </>
  )
}

function SqueegeePane({ image, alt }: { image: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [v, setV] = useState(4)
  const seen = useInView(box, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()
  const touched = useRef(false)
  useEffect(() => {
    if (!seen || touched.current) return
    if (reduce) { setV(64); return }
    const c = animate(4, 64, { duration: 1.9, delay: 0.3, ease: [0.45, 0, 0.1, 1], onUpdate: (n) => { if (!touched.current) setV(n) } })
    return () => c.stop()
  }, [seen, reduce])
  const base = import.meta.env.BASE_URL
  return (
    <div ref={box} className="relative h-[min(88vw,400px)] overflow-hidden rounded-[34px] bg-mist shadow-[0_40px_80px_-40px_rgb(4_56_74/0.55)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-full lg:min-h-[470px]">
      <img src={image} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div aria-hidden className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${v}%)` }}>
        <img src={image} alt="" loading="lazy" className="absolute inset-0 size-full scale-105 object-cover blur-[11px]" />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,rgb(205_240_246/0.6),rgb(126_203_217/0.52))]" />
        <img src={`${base}img/suds.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-right opacity-95" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0" style={{ left: `${v}%` }}><Squeegee /></div>
      <input type="range" min={2} max={98} value={Math.round(v)} aria-label="Wipe the glass clean" onChange={(e) => { touched.current = true; setV(+e.target.value) }} className="wipe absolute inset-0 size-full cursor-ew-resize appearance-none rounded-[34px] bg-transparent" style={{ touchAction: 'pan-y' }} />
    </div>
  )
}

export function Details() {
  const [i, setI] = useState(0)
  return (
    <section aria-labelledby="details-h" className="py-[clamp(3.5rem,5.5vw,5.25rem)]">
      <div className="wrap grid gap-x-14 gap-y-6 lg:grid-cols-[1fr_1.12fr] lg:gap-y-5">
        <div className="lg:self-end">
          <h2 id="details-h" className="lg:text-[clamp(2.1rem,3vw,2.75rem)]">You Notice It Before You Put Your Bag Down</h2>
          <p className="mt-4 max-w-[36em] lg:leading-[1.55]">The pillows are full again. The linens line up with the edge of the bed. The chairs are back in place and the counters catch the light. We finish each room the way a good hotel would, and we do it around the way you live.</p>
        </div>
        <SqueegeePane key={i} image={details[i].image} alt={details[i].title} />
        <div className="flex flex-col lg:self-start">
          <div className="grid gap-1.5">
            {details.map((d, k) => {
              const Icon = ICONS[k]
              const on = k === i
              return (
                <button key={d.title} type="button" aria-pressed={on} onClick={() => setI(k)} className={`flex min-h-[60px] items-center gap-4 rounded-[20px] p-2 pr-5 text-left leading-snug font-semibold transition-[background-color,box-shadow] duration-200 ${on ? 'bg-white shadow-[0_18px_40px_-22px_rgb(4_56_74/0.55)]' : 'hover:bg-mist'}`}>
                  <span className={`grid size-11 shrink-0 place-items-center rounded-2xl transition-colors duration-200 ${on ? 'bg-water text-white' : 'bg-mist text-water'}`}><Icon size={25} weight="duotone" aria-hidden /></span>
                  {d.title}
                </button>
              )
            })}
          </div>
          <a href={CTA_HREF} className="btn mt-5 max-sm:w-full lg:w-fit">{CTA}</a>
        </div>
      </div>
    </section>
  )
}
