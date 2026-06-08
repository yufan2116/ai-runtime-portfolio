import { motion } from 'framer-motion'

interface SectionHeaderProps {
  label?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  label,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-10 max-w-2xl ${alignClass}`}
    >
      {label && (
        <span className="mb-3 inline-block font-mono text-xs uppercase tracking-widest text-indigo-400">
          {label}
        </span>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-100 md:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-zinc-500">{description}</p>
      )}
    </motion.div>
  )
}
