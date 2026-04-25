import { ReactNode } from 'react'
import { motion } from 'motion/react'

export default function ButtonPrimary({
  children,
  onClick,
}: {
  children: ReactNode
  onClick?: () => void
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="px-7 py-3 rounded-full font-mono text-xs uppercase tracking-widest border-0"
      style={{
        backgroundColor: 'var(--neon-current)',
        color: '#0A1518',
        boxShadow: '0 0 50px var(--neon-current)',
      }}
    >
      {children}
    </motion.button>
  )
}
