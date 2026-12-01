import { ArrowRightIcon, BroomIcon, CalendarCheckIcon, HammerIcon, PackageIcon, PlusIcon, SparkleIcon } from '@phosphor-icons/react'
import { CTA, PHONE, PHONE_HREF, extras, services } from '@/data/content'

const ICONS = [CalendarCheckIcon, SparkleIcon, BroomIcon, PackageIcon, HammerIcon]
const pick = (service: string) => window.dispatchEvent(new CustomEvent('choose-service', { detail: service }))

export function Services() {
  const list = extras.replace(/\.$/, '').replace(' and help', ', help').split(', ')
  return (
    <section aria-labelledby="services-h" className="band pool">
      <div className="wrap">
        <h2 id="services-h" className="mx-auto max-w-[13em] text-center">Choose the Cleaning Your Home Needs</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((s, i) => {
            const Icon = ICONS[i]
            return (
              <li key={s.id} className="group relative flex overflow-hidden rounded-[30px] bg-white shadow-[0_24px_50px_-32px_rgb(4_56_74/0.55)] transition-[box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_34px_60px_-30px_rgb(4_56_74/0.65)] max-md:min-h-[176px] md:flex-col">
                <div className="relative shrink-0 overflow-hidden max-md:w-[34%] md:aspect-[16/10]">
                  <img src={s.image} alt={s.alt} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                  <span aria-hidden className="glass absolute bottom-3 left-3 grid size-12 place-items-center rounded-2xl text-water md:bottom-4 md:left-4 md:size-14"><Icon size={30} weight="duotone" /></span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-7">
                  <h3 className="text-[1.25rem] leading-tight font-[650] tracking-tight md:text-[1.5rem]">{s.title.replace(/-/g, '‑')}</h3>
                  <p className="mt-2 text-[0.98rem] leading-snug text-slate md:text-base md:leading-normal">{s.description}</p>
                  <button type="button" onClick={() => pick(s.form)} aria-label={`${CTA}: ${s.title}`} className="mt-auto inline-flex w-fit items-center gap-2 pt-4 font-[650] text-water after:absolute after:inset-0 after:rounded-[30px] focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-water">
                    {CTA}<ArrowRightIcon size={19} weight="bold" className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
                  </button>
                </div>
              </li>
            )
          })}
          <li className="flex flex-col rounded-[30px] bg-water p-6 text-white shadow-[0_24px_50px_-32px_rgb(4_56_74/0.8)] md:p-7">
            <h3 className="text-[1.25rem] leading-tight font-[650] tracking-tight md:text-[1.5rem]">Extras You Can Add</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {list.map((e) => <li key={e} className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/14 px-3 py-1.5 text-[0.95rem] leading-snug"><PlusIcon size={14} weight="bold" aria-hidden />{e.charAt(0).toUpperCase() + e.slice(1)}</li>)}
            </ul>
          </li>
        </ul>
        <p className="mt-8 text-center">Looking for office or commercial cleaning? Call <a href={PHONE_HREF} className="font-semibold whitespace-nowrap text-[#075a72] underline underline-offset-4">{PHONE}</a>.</p>
      </div>
    </section>
  )
}
