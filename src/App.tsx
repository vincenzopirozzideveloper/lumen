import SmoothScroll from './components/SmoothScroll'
import MagneticCursor from './components/MagneticCursor'
import Marquee from './components/Marquee'
import Hero from './chapters/Hero'
import Fashion from './chapters/Fashion'
import Sound from './chapters/Sound'
import Mind from './chapters/Mind'
import Work from './chapters/Work'
import Coda from './chapters/Coda'
import { useColorFlip } from './hooks/useColorFlip'

const MARQUEE_A = ['Forward-Thinker', 'Step In', 'Lumen', 'No Compromise', 'Future Of', 'Designed For']
const MARQUEE_B = ['Fashion', 'Sound', 'Mind', 'Work', 'Forward Is A Verb']
const MARQUEE_C = ['001', 'Hero', '002', 'Fashion', '003', 'Sound', '004', 'Mind', '005', 'Work', '006', 'Coda']

export default function App() {
  useColorFlip()
  return (
    <SmoothScroll>
      <MagneticCursor />
      <main className="relative">
        <Hero />
        <Marquee items={MARQUEE_A} speed={32} />
        <Fashion />
        <Marquee items={MARQUEE_C} speed={45} reverse />
        <Sound />
        <Marquee items={MARQUEE_B} speed={26} />
        <Mind />
        <Marquee items={MARQUEE_A} speed={38} reverse />
        <Work />
        <Coda />
      </main>
    </SmoothScroll>
  )
}
