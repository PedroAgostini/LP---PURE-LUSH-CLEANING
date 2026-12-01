import { useEffect, useState } from 'react'
import { PhoneIcon } from '@phosphor-icons/react'
import { CTA_HREF, PHONE_HREF } from '@/data/content'
export function MobileBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = document.getElementById('estimate')
    if (!el) return
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div inert={!show} className={`glass fixed inset-x-3 bottom-3 z-40 grid grid-cols-[1fr_1.6fr] gap-2 rounded-[24px] p-2 transition-transform duration-300 md:hidden ${show ? '' : 'translate-y-[130%]'}`} style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={PHONE_HREF} className="flex min-h-[54px] items-center justify-center gap-2 rounded-2xl bg-white font-bold text-water"><PhoneIcon size={22} aria-hidden />Call</a>
      <a href={CTA_HREF} className="flex min-h-[54px] items-center justify-center rounded-2xl bg-water font-bold text-white">Free Estimate</a>
    </div>
  )
}
