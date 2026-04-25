import { ReactNode } from 'react'
import { motion } from 'motion/react'

export default function ButtonGlass({
  children,
  onClick,
}: {
  children: ReactNode
  onClick?: () => void
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,0.12)' }}
      whileTap={{ scale: 0.97 }}
      className="px-5 py-2.5 rounded-full font-mono text-[0.7rem] uppercase tracking-widest text-white"
      style={{
        backgroundColor: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.18)',
      }}
    >
      {children}
    </motion.button>
  )
}
