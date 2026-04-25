import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const LINES = [
  'Forward is not\na direction.',
  'It is a posture.',
  'A choice you renew\nevery hour.',
  'The room behind\nthe eyes.',
  'Discipline is the door.\nNot the lock.',
]

export default function Mind() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRefs = useRef<(HTMLHeadingElement | null)[]>([])

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.set(lineRefs.current, { opacity: 0, y: 80 })
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${LINES.length * 80}%`,
          scrub: 0.8,
          pin: true,
        },
      })
      LINES.forEach((_, i) => {
        const el = lineRefs.current[i]
        if (!el) return
        tl.fromTo(el, { opacity: 0, y: 80, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power2.out' }, i)
        tl.to(el, { opacity: 0, y: -80, scale: 1.05, duration: 0.8, ease: 'power2.in' }, i + 0.7)
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#0A1518] flex items-center justify-center"
    >
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--neon-current) 18%, transparent) 0%, transparent 60%)',
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(var(--neon-current) 1px, transparent 1px), linear-gradient(90deg, var(--neon-current) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="absolute top-8 left-8 caption z-20" style={{ color: '#FF2EAA' }}>
        Chapter 03 / Mind
      </div>
      <div className="absolute top-8 right-8 caption opacity-60 z-20">03 / 05</div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 caption opacity-50 flex gap-4 z-20">
        {LINES.map((_, i) => (
          <span key={i} className="block w-8 h-px bg-current" />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl px-8 text-center">
        {LINES.map((line, i) => (
          <h2
            key={i}
            ref={el => {
              lineRefs.current[i] = el
            }}
            className="display-xl text-[clamp(2.5rem,8vw,8rem)] glow-current absolute inset-0 flex items-center justify-center whitespace-pre-line text-balance"
            style={{ willChange: 'transform, opacity' }}
          >
            {line}
          </h2>
        ))}
      </div>
    </section>
  )
}
