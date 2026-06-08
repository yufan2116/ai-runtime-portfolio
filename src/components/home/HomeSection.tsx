import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface HomeSectionProps {
  id?: string
  children: ReactNode
  className?: string
  narrow?: boolean
}

export function HomeSection({
  id,
  children,
  className = '',
  narrow = false,
}: HomeSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4 }}
      className={`relative mx-auto px-4 py-20 md:px-6 ${
        narrow ? 'max-w-4xl' : 'max-w-6xl'
      } ${className}`}
    >
      {children}
    </motion.section>
  )
}
