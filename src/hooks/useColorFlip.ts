import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const STOPS: { offset: number; color: string }[] = [
  { offset: 0, color: '#19E5E5' },
  { offset: 0.18, color: '#19E5E5' },
  { offset: 0.36, color: '#7C4DFF' },
  { offset: 0.55, color: '#FF2EAA' },
  { offset: 0.78, color: '#7C4DFF' },
  { offset: 1, color: '#19E5E5' },
]

export function useColorFlip() {
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: 'main',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: self => {
        const p = self.progress
        let from = STOPS[0]
        let to = STOPS[STOPS.length - 1]
        for (let i = 0; i < STOPS.length - 1; i++) {
          if (p >= STOPS[i].offset && p <= STOPS[i + 1].offset) {
            from = STOPS[i]
            to = STOPS[i + 1]
            break
          }
        }
        const span = to.offset - from.offset || 1
        const local = (p - from.offset) / span
        const color = gsap.utils.interpolate(from.color, to.color, local)
        document.documentElement.style.setProperty('--neon-current', color)
      },
    })
    return () => trigger.kill()
  }, [])
}
