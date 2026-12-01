// Adapted from 21st.dev/@olewandowski1/components/comparison-2
import { CheckIcon, HouseLineIcon, MinusIcon, SparkleIcon, WashingMachineIcon } from '@phosphor-icons/react'
import { CTA, CTA_HREF, compare, strengths } from '@/data/content'
import { Bubbles } from './Bubbles'

const ICONS = [HouseLineIcon, SparkleIcon, WashingMachineIcon]
export function Compare() {
  return (
    <section aria-labelledby="compare-h" className="band relative overflow-hidden">
      <div className="wrap">
        <h2 id="compare-h" className="mx-auto max-w-[17em] text-center">Why Homeowners Choose Pure&nbsp;Lush Over a Quick Online Booking</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
          {strengths.map((s, i) => {
            const Icon = ICONS[i]
            return (
              <li key={s.title} className="rounded-[30px] border border-[#d9eef3] bg-white p-6 shadow-[0_24px_50px_-34px_rgb(4_56_74/0.6)] lg:p-7">
                <span aria-hidden className="grid size-15 place-items-center rounded-[20px] bg-mist text-water"><Icon size={34} weight="duotone" /></span>
                <h3 className="mt-5 text-[1.18rem] leading-tight text-balance font-[650] tracking-tight">{s.title}</h3>
                <p className="mt-2.5 text-slate">{s.text}</p>
              </li>
            )
          })}
        </ul>
        <div className="pool relative mt-5 rounded-[38px] p-3 sm:p-6 lg:p-8">
          <Bubbles items={[{ x: '96%', y: '-5%', s: 110, hide: true }, { x: '-3%', y: '84%', s: 140, hide: true }]} />
          <div className="relative grid gap-3 lg:grid-cols-[1.15fr_1fr] lg:gap-5">
            <div className="rounded-[30px] bg-water p-6 text-white shadow-[0_30px_60px_-30px_rgb(4_56_74/0.8)] sm:p-9">
              <img src={`${import.meta.env.BASE_URL}brand/logo-light.svg`} alt="Pure Lush" width="200" height="59" className="h-auto w-[170px]" />
              <ul className="mt-7 grid gap-5">{compare.map((r) => (<li key={r.topic} className="flex gap-4"><span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-white text-water"><CheckIcon size={19} weight="bold" aria-hidden /></span><span><strong className="block font-[650]">{r.topic}</strong>{r.us}</span></li>))}</ul>
              <a href={CTA_HREF} className="btn mt-8 w-full bg-white text-water hover:bg-mist">{CTA}</a>
            </div>
            <div className="glass rounded-[30px] p-6 sm:p-9">
              <h3 className="flex min-h-[50px] items-center text-xl font-[650]">Typical Online Booking</h3>
              <ul className="mt-7 grid gap-5 text-slate">{compare.map((r) => (<li key={r.topic} className="flex gap-4"><span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl bg-white/70"><MinusIcon size={19} aria-hidden /></span><span><strong className="block font-[650] text-ink">{r.topic}</strong>{r.them}</span></li>))}</ul>
            </div>
          </div>
        </div>
        <p className="mt-5 text-center text-[0.95rem] text-slate">Based on common features of online booking services. Services vary by company.</p>
      </div>
    </section>
  )
}
