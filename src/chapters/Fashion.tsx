import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Fashion() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgWrapRef = useRef<HTMLDivElement>(null)
  const captionRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const numRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=180%',
          scrub: 0.8,
          pin: true,
        },
      })
      tl.fromTo(
        imgWrapRef.current,
        { scale: 1.55, filter: 'blur(18px) brightness(0.35)' },
        { scale: 1, filter: 'blur(0px) brightness(1)', duration: 1 },
        0,
      )
      tl.fromTo(numRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4 }, 0.05)
      tl.fromTo(captionRef.current, { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.4 }, 0.1)
      tl.fromTo(titleRef.current, { opacity: 0, y: 220 }, { opacity: 1, y: 0, duration: 0.5 }, 0.15)
      tl.fromTo(subRef.current, { opacity: 0, y: 100 }, { opacity: 1, y: 0, duration: 0.4 }, 0.4)
      tl.to({}, { duration: 0.4 }, '>')
      tl.to(
        [numRef.current, captionRef.current, titleRef.current, subRef.current],
        { y: -180, opacity: 0, stagger: 0.04, duration: 0.5, ease: 'power2.in' },
      )
      tl.to(imgWrapRef.current, { scale: 1.25, filter: 'blur(8px) brightness(0.5)', duration: 0.5 }, '<')
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-[#0A1518]">
      <div ref={imgWrapRef} className="absolute inset-0 will-change-transform">
        <picture>
          <source media="(max-width: 768px)" srcSet="/assets/fashion-sm.webp" />
          <img
            src="/assets/fashion.webp"
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1518]/90 via-[#0A1518]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1518] via-transparent to-[#0A1518]/50" />
      </div>

      <div
        ref={numRef}
        className="absolute top-8 left-8 caption"
        style={{ color: '#19E5E5' }}
      >
        Chapter 01
      </div>
      <div className="absolute top-8 right-8 caption opacity-60">01 / 05</div>

      <div className="relative z-10 flex flex-col h-full justify-end pb-24 px-8 md:px-16 max-w-5xl">
        <div ref={captionRef} className="caption mb-4" style={{ color: '#19E5E5' }}>
          Fashion
        </div>
        <h2 ref={titleRef} className="display-xl text-[clamp(3rem,9vw,9rem)] mb-8 glow-current">
          What you wear<br />is what you stage.
        </h2>
        <p ref={subRef} className="max-w-md text-ink-muted text-base md:text-lg leading-relaxed">
          A wardrobe is not clothes. It is a position. A frame for the day you intend to live, before the day arrives.
        </p>
      </div>
    </section>
  )
}
