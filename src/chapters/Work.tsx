import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const ITEMS = [
  { num: '01', label: 'Repetition' },
  { num: '02', label: 'Discipline' },
  { num: '03', label: 'Mastery' },
  { num: '04', label: 'Forward.' },
]

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgWrapRef = useRef<HTMLDivElement>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])
  const headerRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgWrapRef.current,
        { clipPath: 'circle(8% at 50% 50%)' },
        {
          clipPath: 'circle(78% at 50% 50%)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 30%',
            scrub: 1,
          },
        },
      )
      gsap.from(headerRef.current, {
        x: -80,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'top 30%',
          scrub: 1,
        },
      })
      gsap.from(itemsRef.current.filter(Boolean), {
        x: -120,
        opacity: 0,
        stagger: 0.25,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'top 0%',
          scrub: 1,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#0A1518] py-32 content-section"
    >
      <div className="absolute top-8 left-8 caption" style={{ color: '#19E5E5' }}>
        Chapter 04 / Work
      </div>
      <div className="absolute top-8 right-8 caption opacity-60">04 / 05</div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 px-8 md:px-16 max-w-7xl mx-auto w-full items-center">
        <div className="space-y-2">
          <h2
            ref={headerRef}
            className="display-xl text-[clamp(2.5rem,6vw,6rem)] mb-12 glow-current"
          >
            A craft is a kind of memory.
          </h2>
          <div className="space-y-8">
            {ITEMS.map((item, i) => (
              <div
                key={i}
                ref={el => {
                  itemsRef.current[i] = el
                }}
                className="border-l-2 pl-6 py-3 will-change-transform"
                style={{ borderColor: 'var(--neon-current)' }}
              >
                <div className="caption mb-2 opacity-70">{item.num}</div>
                <div
                  className="display-xl text-[clamp(2rem,4.5vw,4rem)] glow-current"
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
          <p className="text-ink-muted text-base md:text-lg max-w-md mt-12 leading-relaxed">
            Repetition is not boredom. It is the place where instinct learns the shape of mastery.
          </p>
        </div>

        <div className="relative aspect-square">
          <div
            ref={imgWrapRef}
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: 'circle(8% at 50% 50%)' }}
          >
            <picture>
              <source media="(max-width: 768px)" srcSet="/assets/work-sm.webp" />
              <img
                src="/assets/work.webp"
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle, transparent 35%, color-mix(in srgb, var(--neon-current) 28%, transparent) 100%)',
                mixBlendMode: 'screen',
              }}
            />
          </div>
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              border: '1px solid color-mix(in srgb, var(--neon-current) 40%, transparent)',
              boxShadow: '0 0 80px color-mix(in srgb, var(--neon-current) 25%, transparent)',
            }}
          />
        </div>
      </div>
    </section>
  )
}
