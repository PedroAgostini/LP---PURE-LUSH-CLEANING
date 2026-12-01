// Adapted from 21st.dev/@felipemenezes098/components/hero-12
import { StarIcon } from '@phosphor-icons/react'
import { Bubbles } from './Bubbles'
import { EstimateForm } from './EstimateForm'

export function Hero() {
  const base = import.meta.env.BASE_URL
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#3f8d98] text-white">
      <picture>
        <source media="(max-width: 1023px)" srcSet={`${base}img/window-sm.webp`} />
        <img src={`${base}img/window.webp`} alt="" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover object-[86%_50%] brightness-[1.14] saturate-[1.15] lg:object-center" />
      </picture>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#03485c]/75 via-[#03485c]/55 to-[#03485c]/10 lg:bg-gradient-to-r lg:from-[#035a72]/80 lg:via-[#035a72]/50 lg:via-45% lg:to-transparent lg:to-75%" />
      <Bubbles items={[{ x: '43%', y: '17%', s: 92, hide: true }, { x: '52%', y: '74%', s: 58, hide: true }, { x: '5%', y: '82%', s: 120, hide: true }, { x: '31%', y: '9%', s: 34, hide: true }, { x: '95%', y: '12%', s: 150, hide: true }, { x: '86%', y: '15%', s: 54 }, { x: '78%', y: '30%', s: 26 }]} />
      <div className="wrap grid gap-7 pt-[104px] pb-24 lg:min-h-svh lg:grid-cols-[1fr_480px] lg:items-center lg:gap-16 lg:pt-[128px] lg:pb-24">
        <div>
          <h1 className="max-w-[11.5em] text-[clamp(2.05rem,5vw,4.5rem)]">Philadelphia House Cleaning With the Touches of a Fine Hotel</h1>
          <p className="mt-4 max-w-[33em] text-base leading-normal text-white lg:mt-6 lg:text-[1.2rem] lg:leading-relaxed">Pure Lush is a family run team caring for homes across Greater Philadelphia and South Jersey. Tell us about yours and we will contact you within one business day about your free estimate.</p>
          <p className="glass-clear mt-7 hidden w-fit items-center gap-3 rounded-2xl px-5 py-3 lg:flex"><span aria-hidden className="flex gap-0.5 text-[#ffd98a]">{[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} size={20} weight="fill" />)}</span><span><strong>5.0 on Google</strong> from 63 reviews</span></p>
        </div>
        <EstimateForm />
      </div>
    </section>
  )
}
