import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'glass'

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  href?: string
  to?: string
  external?: boolean
  className?: string
  icon?: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit'
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 border border-indigo-400/30',
  secondary:
    'bg-white/5 text-zinc-200 border border-white/10 hover:bg-white/10 hover:border-white/20',
  ghost: 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5',
  outline:
    'bg-transparent text-zinc-300 border border-white/15 hover:border-indigo-500/50 hover:text-indigo-300 hover:shadow-[0_0_24px_-8px_rgba(99,102,241,0.4)]',
  glass:
    'bg-white/[0.04] backdrop-blur-md text-zinc-200 border border-white/10 hover:bg-white/[0.08] hover:border-indigo-500/35 hover:text-indigo-100 hover:shadow-[0_0_28px_-10px_rgba(99,102,241,0.35)]',
}

export function Button({
  children,
  variant = 'primary',
  href,
  to,
  external,
  className = '',
  icon,
  onClick,
  type = 'button',
}: ButtonProps) {
  const glowClass = variant === 'primary' ? 'btn-glow-primary' : ''
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200 ${variants[variant]} ${glowClass} ${className}`

  const content = (
    <>
      {icon}
      {children}
    </>
  )

  if (to) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link to={to} className={classes}>
          {content}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  )
}
