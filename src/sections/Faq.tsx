// Adapted from 21st.dev/@mohammadshehadeh/components/faq-05 (MIT)
import * as Accordion from '@radix-ui/react-accordion'
import { CalendarDotsIcon, CurrencyCircleDollarIcon, HouseLineIcon, PawPrintIcon, PhoneIcon, PlusIcon, ShieldCheckIcon, SprayBottleIcon } from '@phosphor-icons/react'
import { CTA, CTA_HREF, PHONE, PHONE_HREF, faqs } from '@/data/content'
import { Bubbles } from './Bubbles'

const ICONS = [CurrencyCircleDollarIcon, HouseLineIcon, CalendarDotsIcon, ShieldCheckIcon, SprayBottleIcon, PawPrintIcon]

export function Faq() {
  return (
    <section aria-labelledby="faq-h" className="pool relative overflow-hidden py-[clamp(4rem,7vw,6.5rem)]">
      <Bubbles items={[{ x: '93%', y: '8%', s: 120, hide: true }, { x: '2%', y: '84%', s: 80, hide: true }]} />
      <div className="wrap relative">
        <h2 id="faq-h" className="text-center">Before You Ask for an Estimate</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-7">
          <Accordion.Root type="single" collapsible defaultValue="0" className="grid gap-3">
            {faqs.map((f, i) => {
              const Icon = ICONS[i]
              return (
                <Accordion.Item key={f.q} value={String(i)} className="group/item rounded-[26px] border border-white bg-white/65 transition-[background-color,box-shadow] duration-300 hover:bg-white/85 data-[state=open]:bg-white data-[state=open]:shadow-[0_26px_50px_-28px_rgb(4_56_74/0.6)]">
                  <Accordion.Header asChild>
                    <h3>
                      <Accordion.Trigger className="flex min-h-[76px] w-full items-center gap-4 rounded-[26px] p-3 pr-4 text-left text-[1.06rem] leading-snug font-[650] sm:pr-5 sm:text-lg">
                        <span className="grid size-13 shrink-0 place-items-center rounded-[18px] bg-mist text-water transition-colors duration-300 group-data-[state=open]/item:bg-water group-data-[state=open]/item:text-white"><Icon size={28} weight="duotone" aria-hidden /></span>
                        <span className="flex-1">{f.q}</span>
                        <PlusIcon size={22} weight="bold" className="shrink-0 text-water transition-transform duration-300 group-data-[state=open]/item:rotate-45" aria-hidden />
                      </Accordion.Trigger>
                    </h3>
                  </Accordion.Header>
                  <Accordion.Content className="accordion-content"><p className="max-w-[60ch] pr-5 pb-6 pl-5 text-slate sm:pl-[84px]">{f.a}</p></Accordion.Content>
                </Accordion.Item>
              )
            })}
          </Accordion.Root>
          <aside aria-label="Contact" className="relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[34px] border-4 border-white p-4 shadow-[0_40px_80px_-40px_rgb(4_56_74/0.55)] lg:sticky lg:top-28 lg:h-[634px] lg:p-5">
            <img src={`${import.meta.env.BASE_URL}img/pantry.webp`} alt="Bright, organized pantry with jars and baskets" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover object-[60%_20%]" />
            <div className="glass rounded-[26px] p-5 sm:p-6">
              <p className="text-[1.35rem] leading-tight font-[650] tracking-tight">Prefer to Talk?</p>
              <a href={PHONE_HREF} className="mt-3 inline-flex min-h-12 items-center gap-3 text-[1.5rem] leading-none font-bold tracking-tight text-[#075a72] hover:text-water"><span className="grid size-12 place-items-center rounded-2xl bg-white text-water"><PhoneIcon size={26} weight="duotone" aria-hidden /></span>{PHONE}</a>
              <p className="mt-3">We are here Monday to Saturday, 8&nbsp;AM to 6&nbsp;PM.</p>
              <a href={CTA_HREF} className="btn mt-5 w-full">{CTA}</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
