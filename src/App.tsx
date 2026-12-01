import { lazy, Suspense, useEffect, useState } from 'react'
import { Header } from '@/sections/Header'
import { Hero } from '@/sections/Hero'
import { MobileBar } from '@/sections/MobileBar'
import { Proof } from '@/sections/Proof'

const Below = lazy(() => import('@/sections/Below'))

export default function App() {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Proof />
        {ready ? <Suspense fallback={<div className="min-h-[300vh]" />}><Below /></Suspense> : <div className="min-h-[300vh]" />}
      </main>
      <MobileBar />
    </>
  )
}
