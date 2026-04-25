import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

export default function MagneticCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null
      setHovered(!!(t && t.closest('button, a, [data-magnetic]')))
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <motion.div
      animate={{
        x: pos.x - 14,
        y: pos.y - 14,
        scale: hovered ? 2.6 : 1,
      }}
      transition={{ type: 'spring', stiffness: 380, damping: 28, mass: 0.5 }}
      className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference hidden md:block"
      style={{
        width: 28,
        height: 28,
        borderRadius: 9999,
        border: '1px solid var(--neon-current)',
        boxShadow: '0 0 22px var(--neon-current)',
      }}
    />
  )
}
