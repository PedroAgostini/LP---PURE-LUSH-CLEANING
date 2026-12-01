import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ArrowRightIcon, BathtubIcon, BedIcon, BroomIcon, CalendarCheckIcon, ChatCircleTextIcon, CheckCircleIcon, CheckIcon, CookingPotIcon, CursorClickIcon, EnvelopeSimpleIcon, PackageIcon, PhoneIcon, SparkleIcon } from '@phosphor-icons/react'
import { useRef, type ReactNode } from 'react'
import { CTA, CTA_HREF, steps } from '@/data/content'
import { Bubbles } from './Bubbles'

const img = (n: string) => `${import.meta.env.BASE_URL}img/${n}.webp`
const Photo = ({ src, children }: { src: string; children: ReactNode }) => (
  <>
    <img src={img(src)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
    {children}
  </>
)

/* Step 1: the form. */
function FormScene() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(150deg,#c9eef4,#8fd5e2)]">
      <div className="relative w-[78%] rounded-[22px] bg-white p-4 shadow-[0_22px_40px_-20px_rgb(4_56_74/0.55)]">
        <div className="grid grid-cols-3 gap-1.5">{[1, 0, 0].map((on, i) => <span key={i} className={`h-1.5 rounded-full ${on ? 'bg-water' : 'bg-[#d3e8ee]'}`} />)}</div>
        <div className="mt-3 grid grid-cols-4 gap-2 text-water">
          {[CalendarCheckIcon, SparkleIcon, BroomIcon, PackageIcon].map((I, i) => <span key={i} className={`grid aspect-square place-items-center rounded-xl ${i === 1 ? 'bg-water text-white' : 'bg-mist'}`}><I size={23} weight="duotone" /></span>)}
        </div>
        <div className="mt-2.5 h-8 rounded-xl bg-mist" />
        <CursorClickIcon size={34} weight="fill" className="absolute top-[62px] left-[44%] text-ink drop-shadow-[0_2px_3px_rgb(255_255_255/0.9)]" />
      </div>
      <span className="glass absolute right-4 bottom-3 grid size-11 place-items-center rounded-2xl text-water"><PhoneIcon size={23} weight="duotone" /></span>
    </div>
  )
}
/* Step 2: the walkthrough. */
function WalkScene() {
  return (
    <Photo src="home">
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 text-water">
        {[BedIcon, CookingPotIcon, BathtubIcon].map((I, i) => <span key={i} className="glass relative grid size-13 place-items-center rounded-2xl"><I size={27} weight="duotone" />{i < 2 && <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-water text-white"><CheckIcon size={12} weight="bold" /></span>}</span>)}
      </div>
    </Photo>
  )
}
/* Step 3: the estimate in the inbox. */
function EmailScene() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(150deg,#d6f1ea,#8fd9d1)]">
      <div className="absolute top-6 left-1/2 h-[220px] w-[68%] -translate-x-1/2 rounded-[18px] bg-white p-4 shadow-[0_22px_40px_-20px_rgb(4_56_74/0.55)] transition-transform duration-500 ease-out group-hover:-translate-y-2">
        <img src={`${import.meta.env.BASE_URL}brand/logo-dark.svg`} alt="" className="h-auto w-24" />
        <div className="mt-3.5 grid gap-2.5">{['82%', '64%', '74%'].map((w) => <span key={w} className="flex items-center gap-2"><CheckCircleIcon size={18} weight="fill" className="text-water" /><i className="h-2 rounded-full bg-[#d3e8ee]" style={{ width: w }} /></span>)}</div>
      </div>
      <span className="absolute right-[9%] bottom-4 grid size-14 place-items-center rounded-[20px] bg-water text-white shadow-[0_14px_26px_-10px_rgb(4_56_74/0.8)]"><EnvelopeSimpleIcon size={30} weight="duotone" /></span>
    </div>
  )
}
/* Step 4: home again. */
function HomeScene() {
  return (
    <Photo src="detail-furniture">
      <span className="glass absolute bottom-4 left-4 flex items-center gap-2.5 rounded-[18px] px-3.5 py-2.5 text-water"><ChatCircleTextIcon size={27} weight="duotone" /><i className="grid gap-1.5"><b className="block h-1.5 w-16 rounded-full bg-water/45" /><b className="block h-1.5 w-10 rounded-full bg-water/30" /></i><CheckCircleIcon size={22} weight="fill" /></span>
      <SparkleIcon size={34} weight="fill" className="absolute top-5 right-6 text-white drop-shadow-[0_2px_6px_rgb(4_56_74/0.5)]" />
    </Photo>
  )
}
const SCENES = [FormScene, WalkScene, EmailScene, HomeScene]
const WAVE = 'M0 40 C80 4 120 4 160 40 S280 76 320 40 S440 4 480 40 S600 76 640 40 S760 4 800 40 S920 76 960 40 S1080 4 1120 40 S1240 76 1280 40'

export function Process() {
  const list = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 82%', 'end 72%'] })
  const spring = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const full = useMotionValue(1)
  const level = reduce ? full : spring
  return (
    <section aria-labelledby="process-h" className="pool relative overflow-hidden py-[clamp(4rem,7vw,6.5rem)]">
      <Bubbles items={[{ x: '4%', y: '9%', s: 110, hide: true }, { x: '90%', y: '6%', s: 150, hide: true }, { x: '94%', y: '82%', s: 70, hide: true }, { x: '2%', y: '78%', s: 60, hide: true }]} />
      <div className="wrap relative">
        <h2 id="process-h" className="text-center">How Your Free Estimate Works</h2>
        <div ref={list} className="relative mt-10 lg:mt-12">
          <svg aria-hidden viewBox="0 0 1280 80" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[72px] w-full overflow-visible max-lg:hidden">
            <path d={WAVE} fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="9" strokeLinecap="round" />
            <motion.path d={WAVE} fill="none" stroke="#0a7390" strokeWidth="9" strokeLinecap="round" style={{ pathLength: level }} />
          </svg>
          <div aria-hidden className="absolute top-4 bottom-10 left-[25px] w-[6px] overflow-hidden rounded-full bg-white/80 lg:hidden"><motion.div className="h-full w-full origin-top rounded-full bg-water" style={{ scaleY: level }} /></div>
          <ol className="relative grid gap-6 lg:grid-cols-4 lg:gap-5">
            {steps.map((s, i) => {
              const Scene = SCENES[i]
              return (
                <li key={s.title} className="group max-lg:grid max-lg:grid-cols-[56px_1fr] max-lg:gap-4 lg:flex lg:flex-col">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-[1.4rem] font-bold text-water shadow-[0_14px_28px_-12px_rgb(4_56_74/0.55),inset_0_0_0_5px_#d9f1f6] lg:mx-auto lg:size-[72px] lg:text-[1.75rem]">{i + 1}</span>
                  <div className="glass flex flex-1 flex-col overflow-hidden rounded-[30px] lg:mt-6">
                    <div aria-hidden className="relative h-[170px] shrink-0 overflow-hidden sm:h-[200px]"><Scene /></div>
                    <div className="p-5 lg:p-6">
                      <h3 className="text-[1.3rem] leading-tight font-[650] tracking-tight">{s.title}</h3>
                      <p className="mt-2 leading-snug text-slate">{s.text}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
        <div className="mt-10 text-center"><a href={CTA_HREF} className="btn max-sm:w-full">{CTA}<ArrowRightIcon size={20} aria-hidden /></a></div>
      </div>
    </section>
  )
}
