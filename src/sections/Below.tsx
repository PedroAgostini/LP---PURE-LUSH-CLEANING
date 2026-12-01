import { Area } from '@/sections/Area'
import { Compare } from '@/sections/Compare'
import { Cta, Footer } from '@/sections/Closing'
import { Details } from '@/sections/Details'
import { Faq } from '@/sections/Faq'
import { Process } from '@/sections/Process'
import { Reviews } from '@/sections/Reviews'
import { Services } from '@/sections/Services'

export default function Below() {
  return (
    <>
      <Details />
      <Services />
      <Compare />
      <Reviews />
      <Process />
      <Area />
      <Faq />
      <Cta />
      <Footer />
    </>
  )
}
