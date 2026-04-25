import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const PANELS = [
  { num: '01', title: 'Frequency', body: 'Listen to the room before you speak. The air has lines, the silence has shape.' },
  { num: '02', title: 'Resonance', body: 'A note is a body. It vibrates with whoever holds it, and it leaves a print.' },
  { num: '03', title: 'Silence', body: 'Pause is structure. The forward-thinker uses absence to compose presence.' },
  { num: '04', title: 'Architecture', body: 'Frequencies are buildings. We listen, we move into rooms with no walls.' },
]

export default function Sound() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return
    const ctx = gsap.context(() => {
      const getDistance = () => {
        const total = trackRef.current!.scrollWidth
        return total - window.innerWidth
      }
      gsap.to(trackRef.current, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-[#0A1518]">
      <picture>
        <source media="(max-width: 768px)" srcSet="/assets/sound-sm.webp" />
        <img
          src="/assets/sound.webp"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
          loading="lazy"
          decoding="async"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1518]/60 via-transparent to-[#0A1518]/80 pointer-events-none" />

      <div className="absolute top-8 left-8 caption z-20" style={{ color: '#7C4DFF' }}>
        Chapter 02 / Sound
      </div>
      <div className="absolute top-8 right-8 caption opacity-60 z-20">02 / 05</div>

      <div className="absolute bottom-12 left-8 right-8 caption opacity-60 flex justify-between z-20 pointer-events-none">
        <span>Horizontal Scroll</span>
        <span>{PANELS.length} fragments</span>
      </div>

      <div ref={trackRef} className="flex h-full will-change-transform" style={{ width: 'fit-content' }}>
        {PANELS.map((p, i) => (
          <div
            key={i}
            className="flex-shrink-0 h-full flex items-center justify-center px-12 md:px-24 relative"
            style={{ width: '100vw' }}
          >
            <div className="max-w-2xl">
              <div className="caption mb-6" style={{ color: '#7C4DFF' }}>
                {p.num} / {PANELS.length.toString().padStart(2, '0')}
              </div>
              <h3 className="display-xl text-[clamp(3rem,11vw,11rem)] mb-10 glow-current">
                {p.title}
              </h3>
              <p className="text-ink-muted text-base md:text-xl max-w-md leading-relaxed">
                {p.body}
              </p>
            </div>
            <div
              className="absolute top-1/2 -translate-y-1/2 right-12 hidden md:block"
              style={{
                width: '1px',
                height: '40vh',
                background: 'linear-gradient(to bottom, transparent, #7C4DFF, transparent)',
                opacity: 0.6,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
