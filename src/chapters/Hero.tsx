import HudRing from '../components/HudRing'
import SplitText from '../components/SplitText'
import ButtonGlass from '../components/ButtonGlass'
import { motion } from 'motion/react'

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <picture>
          <source media="(max-width: 768px)" srcSet="/assets/hero-sm.webp" />
          <source media="(min-width: 1920px), (min-resolution: 1.5dppx)" srcSet="/assets/hero-2x.webp" />
          <img
            src="/assets/hero.webp"
            srcSet="/assets/hero.webp 1x, /assets/hero-2x.webp 2x"
            alt=""
            className="h-full w-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1518]/95 via-[#0A1518]/30 to-[#0A1518]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1518] via-transparent to-[#0A1518]/40" />
      </div>

      <div className="absolute inset-0">
        <HudRing />
      </div>

      <header className="absolute top-0 left-0 right-0 flex justify-between items-center px-6 md:px-12 pt-8 z-20">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-display text-2xl font-bold tracking-tight"
        >
          LUMEN
        </motion.div>
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="hidden md:flex gap-2"
        >
          <ButtonGlass>About</ButtonGlass>
          <ButtonGlass>Work</ButtonGlass>
          <ButtonGlass>Contact</ButtonGlass>
        </motion.nav>
      </header>

      <div className="relative z-10 flex flex-col h-full justify-center px-6 md:px-16 max-w-6xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="caption mb-6"
        >
          000 / Forward-Thinker
        </motion.div>
        <h1 className="display-xl text-[clamp(2.8rem,8vw,7rem)] mb-1 glow-current">
          <SplitText text="Step into the" delay={0.4} />
        </h1>
        <h1 className="display-xl text-[clamp(3.5rem,11vw,11rem)] mb-2 glow-current">
          <SplitText text="future of." delay={0.95} />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.8 }}
          className="mt-8 max-w-md text-ink-muted text-base md:text-lg"
        >
          Designed for the forward-thinker. Five chapters, one voice, no compromise.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="caption">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-14"
          style={{ background: 'var(--neon-current)' }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.0 }}
        className="hidden md:block absolute bottom-10 right-12 max-w-[14rem] text-right z-10"
      >
        <div className="caption mb-1">Welcome To</div>
        <div className="text-sm text-white/85 leading-snug">
          The future of fashion, sound, mind, and craft. Step in.
        </div>
      </motion.div>
    </section>
  )
}
