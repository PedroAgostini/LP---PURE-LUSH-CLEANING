// CTA adapted from 21st.dev/@shadcndesign/components/cta-section-1
// Footer adapted from 21st.dev/@arihantcodes_1f7b8c4d/components/stacked-circular-footer
import { ArrowRightIcon, FacebookLogoIcon, InstagramLogoIcon } from '@phosphor-icons/react'
import { Bubbles } from './Bubbles'
import { SERVICES } from '@/data/service-options'
import { title } from '@/lib/title'
import { CTA, CTA_HREF, PHONE, PHONE_HREF } from '@/data/content'

const base = import.meta.env.BASE_URL
const pick = (service: string) => window.dispatchEvent(new CustomEvent('choose-service', { detail: service }))

export function Cta() {
  return (
    <section aria-labelledby="cta-h" className="py-[clamp(3.5rem,6vw,6rem)]">
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-[36px] shadow-[0_50px_90px_-50px_rgb(4_56_74/0.7)] lg:rounded-[44px] lg:p-7">
          <img src={`${base}img/towels.webp`} alt="" loading="lazy" className="inset-0 -z-10 w-full object-cover object-[78%_55%] max-lg:h-[230px] lg:absolute lg:h-full" />
          <Bubbles items={[{ x: '70%', y: '7%', s: 120, hide: true }, { x: '91%', y: '30%', s: 64, hide: true }, { x: '64%', y: '70%', s: 46, hide: true }, { x: '84%', y: '3%', s: 34, hide: true }]} />
          <div className="glass relative z-10 rounded-[32px] p-6 max-lg:-mt-12 sm:p-9 lg:w-[64%] lg:p-10">
            <h2 id="cta-h">Tell Us About Your Home</h2>
            <p className="mt-3 text-lg leading-snug">We will contact you within one business day about your free estimate.</p>
            <h3 className="mt-7 font-bold">What Can We Help With?</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {SERVICES.map(({ value, icon: Icon }) => (
                <li key={value}>
                  <button type="button" onClick={() => pick(value)} className="group flex h-full min-h-[104px] w-full flex-col justify-between gap-3 rounded-[22px] border border-rule bg-white p-4 text-left leading-snug font-semibold transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-water hover:shadow-[0_16px_30px_-18px_rgb(4_56_74/0.6)]">
                    <span className="flex items-center justify-between text-water"><Icon size={32} weight="duotone" aria-hidden /><ArrowRightIcon size={18} weight="bold" className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden /></span>
                    {title(value).replace(/-/g, '‑')}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <a href={CTA_HREF} className="btn shrink-0 whitespace-nowrap">{CTA}<ArrowRightIcon size={20} aria-hidden /></a>
              <p className="text-[1rem] leading-snug lg:text-[0.92rem] xl:text-[0.95rem]">Prefer to talk? Call <a href={PHONE_HREF} className="font-bold whitespace-nowrap text-[#075a72] underline underline-offset-4">{PHONE}</a>.<br />We are here Monday to Saturday, 8&nbsp;AM&nbsp;to&nbsp;6&nbsp;PM.</p>
            </div>
          </div>
          <p className="glass absolute right-9 bottom-9 hidden items-center gap-3 rounded-[20px] px-5 py-3.5 xl:flex"><img src={`${base}brand/google.svg`} alt="" width="26" height="26" /><span className="leading-tight"><strong className="block font-[650]">5.0 on Google</strong><span className="text-[0.92rem] text-slate">from 63 reviews</span></span></p>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const link = 'inline-flex min-h-11 items-center hover:text-water hover:underline underline-offset-4'
  const social = 'grid size-12 place-items-center rounded-2xl bg-white text-water shadow-[0_10px_24px_-14px_rgb(4_56_74/0.5)] hover:bg-mist'
  return (
    <footer className="pt-4 pb-32 md:pb-12">
      <div className="wrap flex flex-col items-center text-center">
        <img src={`${base}brand/logo-dark.svg`} alt="Pure Lush Cleaning Co." width="900" height="267" loading="lazy" className="h-auto w-[230px] sm:w-[290px]" />
        <nav aria-label="Footer" className="mt-7 flex flex-wrap justify-center gap-x-7">
          <a className={link} href={PHONE_HREF}>{PHONE}</a>
          <a className={link} href="mailto:hello@purelushcleaning.com">hello@purelushcleaning.com</a>
          <a className={link} href="https://www.purelushcleaning.com/privacy-policy">Privacy Policy</a>
          <a className={link} href="https://www.purelushcleaning.com/terms-and-conditions">Terms &amp; Conditions</a>
        </nav>
        <div className="mt-5 flex gap-3">
          <a className={social} href="https://www.instagram.com/purelushcleaning" aria-label="Instagram" target="_blank" rel="noopener"><InstagramLogoIcon size={24} /></a>
          <a className={social} href="https://www.facebook.com/purelushcleaning" aria-label="Facebook" target="_blank" rel="noopener"><FacebookLogoIcon size={24} /></a>
        </div>
      </div>
    </footer>
  )
}
