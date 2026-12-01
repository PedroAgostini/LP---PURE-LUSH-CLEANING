// Adapted from 21st.dev/@sean0205/components/questionnaire-segmented-progress
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeftIcon, ArrowRightIcon, HouseLineIcon } from '@phosphor-icons/react'
import { SuccessIcon } from '@/components/animated-state-icons'
import { SERVICES } from '@/data/service-options'
import { CTA, PHONE, PHONE_HREF } from '@/data/content'
import { title } from '@/lib/title'
import { cn } from '@/lib/utils'

const FREQ = ['Weekly', 'Every 2 weeks', 'Every 3 weeks', 'Monthly']
const TITLES = ['What Can We Help With?', 'Tell Us About Your Home', 'Where Should We Send Your Estimate?']
const WEBHOOK = import.meta.env.VITE_LEAD_WEBHOOK as string | undefined
const AREA = /^(080|081|0850[15]|0851[15]|08518|08554|08562|189|190|191|192|194|19317|19319|19331|19339|19340|19342|19373)/

type Data = { service: string; zip: string; bedrooms: string; bathrooms: string; frequency: string; name: string; phone: string; email: string; smsService: boolean; company: string }
type Errors = Partial<Record<keyof Data, string>>
const EMPTY: Data = { service: '', zip: '', bedrooms: '3', bathrooms: '2', frequency: 'Every 2 weeks', name: '', phone: '', email: '', smsService: false, company: '' }

declare global { interface Window { dataLayer?: Record<string, unknown>[] } }
const track = (event: string, extra: Record<string, unknown> = {}) => { (window.dataLayer ??= []).push({ event, ...extra }) }

function attribution() {
  const q = new URLSearchParams(window.location.search)
  const out: Record<string, string> = {}
  for (const k of ['gclid', 'gbraid', 'wbraid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']) {
    const v = q.get(k)
    if (v) out[k] = v
  }
  return out
}
const formatPhone = (v: string) => {
  let d = v.replace(/\D/g, '')
  if (d.length > 10 && d.startsWith('1')) d = d.slice(1)
  d = d.slice(0, 10)
  if (d.length < 4) return d
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

function Stepper({ label, value, min, max, step = 1, onChange }: { label: string; value: number; min: number; max: number; step?: number; onChange: (n: number) => void }) {
  const b = 'grid h-12 w-11 shrink-0 place-items-center text-2xl text-water hover:bg-mist disabled:opacity-35 disabled:hover:bg-transparent'
  return (
    <div role="group" aria-label={label}>
      <span className="mb-1.5 block text-[0.95rem] font-semibold">{label}</span>
      <div className="flex items-center justify-between overflow-hidden rounded-2xl border border-[#6f9dac] bg-white">
        <button type="button" className={b} aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - step)}>&minus;</button>
        <output className="font-semibold tabular-nums" aria-live="polite">{value}</output>
        <button type="button" className={b} aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + step)}>+</button>
      </div>
    </div>
  )
}

function Field({ id, label, error, ...props }: { id: string; label: string; error?: string } & React.ComponentProps<'input'>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.95rem] font-semibold">{label}</label>
      <input id={id} {...props} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={cn('h-[50px] w-full rounded-2xl border bg-white px-4 text-[1.0625rem] text-ink', error ? 'border-danger' : 'border-[#6f9dac]')} />
      {error && <p id={`${id}-error`} className="mt-1.5 text-[0.92rem] text-danger">{error}</p>}
    </div>
  )
}

export function EstimateForm() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<Data>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'failed' | 'done'>('idle')
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }
  useEffect(() => {
    if (!moved.current) return
    heading.current?.focus({ preventScroll: true })
    // Keep the new step in view when the previous one was scrolled.
    const form = document.getElementById('estimate')
    const box = form?.getBoundingClientRect()
    if (form && box && (box.top < 84 || box.bottom > window.innerHeight)) form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  }, [step, status])
  const go = (n: number) => { moved.current = true; setErrors({}); setStep(n) }
  const choose = (v: string) => { set('service', v); track('estimate_step', { step: 1, service: v }); go(1) }
  // A service card lower on the page preselects the service and opens step 2.
  useEffect(() => {
    const onPick = (e: Event) => {
      const service = (e as CustomEvent<string>).detail
      setData((d) => ({ ...d, service }))
      setErrors({})
      setStatus((s) => (s === 'sending' ? s : 'idle'))
      setStep((s) => (s === 2 ? 2 : 1))
      track('estimate_step', { step: 1, service, from: 'service_card' })
      document.getElementById('estimate')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      setTimeout(() => document.getElementById('f-zip')?.focus({ preventScroll: true }), 700)
    }
    window.addEventListener('choose-service', onPick)
    return () => window.removeEventListener('choose-service', onPick)
  }, [])
  const outside = data.zip.length === 5 && !AREA.test(data.zip)

  function validate(): Errors {
    const e: Errors = {}
    if (step === 1 && !/^\d{5}$/.test(data.zip)) e.zip = 'Enter a 5 digit ZIP code'
    if (step === 2) {
      if (data.name.trim().split(/\s+/).length < 2) e.name = 'Enter your full name'
      if (data.phone.replace(/\D/g, '').length !== 10) e.phone = 'Enter a 10 digit phone number so we can reach you'
      if (!/^\S+@\S+\.\S{2,}$/.test(data.email.trim())) e.email = 'Check your email. It should look like name@example.com'
    }
    return e
  }
  async function submit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) { document.getElementById(`f-${first}`)?.focus(); return }
    if (step === 1) { track('estimate_step', { step: 2 }); go(2); return }
    if (step !== 2) return
    if (data.company) { setStatus('done'); return }
    setStatus('sending')
    try {
      if (WEBHOOK) {
        const { company: _trap, ...lead } = data
        const res = await fetch(WEBHOOK, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...lead, frequency: lead.service === 'Recurring cleaning' ? lead.frequency : '', consentText: 'v1', page: window.location.pathname, submittedAt: new Date().toISOString(), ...attribution() }),
        })
        if (!res.ok) throw new Error(String(res.status))
        track('generate_lead', { service: data.service })
      }
      moved.current = true
      setStatus('done')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'done') {
    return (
      <div id="estimate" className="glass glass-form rounded-[30px] p-7 text-ink sm:p-9">
        <SuccessIcon size={52} color="#0a7390" />
        <h2 ref={heading} tabIndex={-1} className="mt-4 text-[2rem] outline-none">Thank You. We Have Your Request.</h2>
        {!WEBHOOK && <p role="status" className="mt-4 rounded-2xl bg-[#ffe6ad] px-4 py-3 font-semibold">Test mode: nothing was sent. Add the lead webhook before launch.</p>}
        <p className="mt-4">We will contact you within one business day. Want to talk sooner? Call <a className="font-semibold text-water underline underline-offset-4" href={PHONE_HREF}>{PHONE}</a>, Monday to Saturday, 8 AM to 6 PM. If you are waiting for our email, please check your spam folder too.</p>
      </div>
    )
  }

  return (
    <form id="estimate" noValidate onSubmit={submit} aria-label="Free estimate request" className="glass glass-form rounded-[30px] p-5 text-ink sm:p-8">
      <p className="text-[1.7rem] leading-tight font-[650] tracking-[-0.025em]">Get Your Free Estimate</p>
      {step === 0 && <p className="mt-1 text-ink">It takes about a minute.</p>}
      <div role="progressbar" aria-label="Estimate request progress" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of 3`} className="mt-3.5 grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((i) => <span key={i} className={cn('h-2 rounded-full transition-colors duration-300', i <= step ? 'bg-water' : 'bg-[#c9e3ea]')} />)}
      </div>
      <h2 ref={heading} tabIndex={-1} className="mt-5 font-sans text-[1.2rem] leading-snug font-bold tracking-normal outline-none">{TITLES[step]}</h2>

      {step === 0 && (
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {SERVICES.map(({ value, icon: Icon }) => (
            <button key={value} type="button" onClick={() => choose(value)} className={cn('flex min-h-[92px] flex-col justify-between gap-2 rounded-[20px] border p-3.5 text-left leading-snug font-semibold transition-colors duration-150 hover:border-water hover:bg-mist', data.service === value ? 'border-water bg-mist' : 'border-rule bg-white')}>
              <Icon size={32} weight="duotone" className="text-water" aria-hidden />
              {title(value).replace(/-/g, '‑')}
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="mt-4 grid gap-4">
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-[0.85fr_1fr_1fr]">
            <div className="max-sm:col-span-2"><Field id="f-zip" label="ZIP code" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={data.zip} error={errors.zip} onChange={(e) => set('zip', e.target.value.replace(/\D/g, ''))} /></div>
            <Stepper label="Bedrooms" min={0} max={12} value={+data.bedrooms} onChange={(n) => set('bedrooms', String(n))} />
            <Stepper label="Bathrooms" min={1} max={12} step={0.5} value={+data.bathrooms} onChange={(n) => set('bathrooms', String(n))} />
          </div>
          {outside && <p role="status" className="-mt-1 rounded-2xl bg-white px-3.5 py-2 text-[0.88rem] leading-snug">That ZIP code is outside our usual area. Send your request and we will let you know, or call <a className="font-semibold underline" href={PHONE_HREF}>{PHONE}</a>.</p>}
          {data.service === 'Recurring cleaning' && (
            <fieldset>
              <legend className="mb-1.5 text-[0.95rem] font-semibold">How Often?</legend>
              <div className="grid grid-cols-2 gap-2">
                {FREQ.map((f) => (
                  <label key={f} className={cn('flex min-h-12 items-center rounded-2xl border px-3.5 font-medium has-focus-visible:outline-3  has-focus-visible:outline-water', data.frequency === f ? 'border-water bg-water text-white' : 'border-rule bg-white hover:bg-mist')}>
                    <input type="radio" name="frequency" className="sr-only" checked={data.frequency === f} onChange={() => set('frequency', f)} />{title(f)}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="mt-3 grid gap-3.5">
          <Field id="f-name" label="Full name" autoComplete="name" value={data.name} error={errors.name} onChange={(e) => set('name', e.target.value)} />
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-3">
            <Field id="f-phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} error={errors.phone} onChange={(e) => set('phone', formatPhone(e.target.value))} />
            <Field id="f-email" label="Email" type="email" inputMode="email" autoComplete="email" value={data.email} error={errors.email} onChange={(e) => set('email', e.target.value)} />
          </div>
          <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" value={data.company} onChange={(e) => set('company', e.target.value)} />
          <div className="grid gap-2.5 text-[0.8rem] leading-[1.35] text-ink">
            <label className="flex gap-3"><input type="checkbox" className="mt-0.5 size-5 shrink-0" checked={data.smsService} onChange={(e) => set('smsService', e.target.checked)} /><span>I agree to receive texts from Pure Lush Cleaning Co. about my estimate and appointments. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase.</span></label>
            <a href="https://www.purelushcleaning.com/privacy-policy" target="_blank" rel="noopener" className="w-fit font-semibold text-[#075a72] underline underline-offset-4">Privacy Policy</a>
          </div>
        </div>
      )}

      {status === 'failed' && <p role="alert" className="mt-4 rounded-2xl border border-danger bg-white/80 px-3.5 py-2.5 text-danger">Your request did not go through. Try again or call <a className="font-semibold underline" href={PHONE_HREF}>{PHONE}</a>.</p>}

      {step > 0 && (
        <div className="mt-5 flex gap-2.5">
          <button type="button" onClick={() => go(step - 1)} aria-label="Go back" className="grid w-14 shrink-0 place-items-center rounded-[18px] border border-rule bg-white text-water hover:bg-mist"><ArrowLeftIcon size={22} aria-hidden /></button>
          <button type="submit" disabled={status === 'sending'} className="btn flex-1 px-4">{status === 'sending' ? 'Sending Your Request' : step === 1 ? 'Continue' : CTA}{status !== 'sending' && <ArrowRightIcon size={20} aria-hidden />}</button>
        </div>
      )}
      {step === 0 && <p className="mt-4 flex items-center gap-2 text-[0.95rem] text-ink"><HouseLineIcon size={20} aria-hidden />Prefer to talk? <a href={PHONE_HREF} className="font-bold text-[#075a72] underline underline-offset-4">{PHONE}</a></p>}
    </form>
  )
}
