// Adapted from 21st.dev/@motiondotdev/components/motion-scroll-hide-header
import { useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { PhoneIcon } from '@phosphor-icons/react'
import { CTA, CTA_HREF, PHONE, PHONE_HREF } from '@/data/content'

export function Header() {
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()
  const [hidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setHidden(y > (scrollY.getPrevious() ?? 0) && y > 160))
  return (
    <motion.header className="fixed inset-x-0 top-3 z-40 lg:top-4" animate={{ y: hidden && !reduce ? '-140%' : '0%' }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} onFocus={() => setHidden(false)}>
      <div className="wrap">
        <div className="glass flex h-[68px] items-center justify-between gap-4 rounded-[22px] pr-4 pl-5 lg:h-[78px] lg:pr-3 lg:pl-7">
          <a href="#top" aria-label="Pure Lush Cleaning Co., back to top"><img src={`${import.meta.env.BASE_URL}brand/logo-dark.svg`} alt="Pure Lush Cleaning Co." width="170" height="50" className="h-auto w-[138px] lg:w-[172px]" /></a>
          <div className="flex items-center gap-3 lg:gap-6">
            <a href={PHONE_HREF} className="inline-flex min-h-11 items-center gap-2 font-semibold whitespace-nowrap hover:text-water"><PhoneIcon size={21} weight="duotone" className="text-water" aria-hidden /><span className="max-[360px]:sr-only">{PHONE}</span></a>
            <a href={CTA_HREF} className="btn hidden min-h-[54px] rounded-2xl py-2.5 md:inline-flex">{CTA}</a>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
