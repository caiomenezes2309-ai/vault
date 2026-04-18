import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { TheGap } from '@/components/sections/TheGap'
import { DataProblem } from '@/components/sections/DataProblem'
import { Product } from '@/components/sections/Product'
import { HardPart } from '@/components/sections/HardPart'
import { BusinessModel } from '@/components/sections/BusinessModel'
import { Traction } from '@/components/sections/Traction'
import { FatalFlaws } from '@/components/sections/FatalFlaws'
import { Market } from '@/components/sections/Market'
import { Ask } from '@/components/sections/Ask'
import { Close } from '@/components/sections/Close'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TheGap />
        <DataProblem />
        <Product />
        <HardPart />
        <BusinessModel />
        <Traction />
        <FatalFlaws />
        <Market />
        <Ask />
        <Close />
      </main>
      <Footer />
    </>
  )
}
