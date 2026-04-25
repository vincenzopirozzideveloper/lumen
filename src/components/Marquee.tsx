import { motion } from 'motion/react'

export default function Marquee({
  items,
  speed = 28,
  reverse = false,
}: {
  items: string[]
  speed?: number
  reverse?: boolean
}) {
  const repeated = [...items, ...items, ...items]
  return (
    <div className="overflow-hidden border-y border-white/[0.06] py-5 select-none bg-[#0A1518]">
      <motion.div
        className="flex gap-10 whitespace-nowrap will-change-transform"
        animate={{ x: reverse ? ['-33.333%', '0%'] : ['0%', '-33.333%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="font-mono text-sm md:text-base tracking-[0.18em] uppercase flex items-center gap-10"
            style={{ color: 'var(--neon-current)' }}
          >
            {item}
            <span className="text-white/15">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
