import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import ButtonPrimary from '../components/ButtonPrimary'

export default function Coda() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from(
        lineRefs.current.filter(Boolean),
        {
          y: 80,
          opacity: 0,
          stagger: 0.18,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden flex items-center bg-[#0A1518]"
    >
      <div
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 60%, color-mix(in srgb, var(--neon-current) 18%, transparent) 0%, transparent 60%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(var(--neon-current) 1px, transparent 1px), linear-gradient(90deg, var(--neon-current) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center px-6 md:px-12 py-32">
        <div ref={el => { lineRefs.current[0] = el }} className="caption mb-8">
          005 / Coda
        </div>
        <div ref={el => { lineRefs.current[1] = el }}>
          <h2 className="display-xl text-[clamp(2.8rem,9vw,9rem)] mb-10 glow-current">
            Forward<br />is a verb.
          </h2>
        </div>
        <div ref={el => { lineRefs.current[2] = el }}>
          <p className="max-w-xl mx-auto text-ink-muted text-base md:text-lg leading-relaxed mb-12">
            The forward-thinker is not someone who waits for the future. They write it. Then they walk into it.
          </p>
        </div>
        <div ref={el => { lineRefs.current[3] = el }}>
          <ButtonPrimary>Step in</ButtonPrimary>
        </div>
        <div
          ref={el => { lineRefs.current[4] = el }}
          className="caption mt-32 opacity-50"
        >
          LUMEN  ·  designed for the forward-thinker
        </div>
      </div>
    </section>
  )
}
