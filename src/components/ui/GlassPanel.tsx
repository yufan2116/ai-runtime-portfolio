import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface GlassPanelProps {
  children: ReactNode
  className?: string
  hover?: boolean
  delay?: number
}

export function GlassPanel({
  children,
  className = '',
  hover = false,
  delay = 0,
}: GlassPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay }}
      whileHover={hover ? { borderColor: 'rgba(99, 102, 241, 0.3)' } : undefined}
      className={`glass-panel rounded-xl ${className}`}
    >
      {children}
    </motion.div>
  )
}
