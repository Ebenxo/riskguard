import { motion } from 'framer-motion'

export function Card({ children, className = '', hover = false, glow = false, ...props }) {
  const base =
    'bg-bg-elevated border border-border-subtle rounded-2xl shadow-inner'
  const hoverClass = hover
    ? 'hover:border-border-default hover:bg-bg-surface transition-all duration-300'
    : ''
  const glowClass = glow ? 'shadow-glow-sm' : ''

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className={`${base} ${hoverClass} ${glowClass} ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={`${base} ${glowClass} ${className}`} {...props}>
      {children}
    </div>
  )
}
