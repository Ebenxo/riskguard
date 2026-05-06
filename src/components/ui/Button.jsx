import { motion } from 'framer-motion'

export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base'

  const variants = {
    primary:
      'bg-accent-gradient text-white shadow-glow hover:opacity-90 hover:shadow-[0_0_50px_rgba(79,123,255,0.25)] active:scale-[0.98]',
    secondary:
      'bg-bg-surface border border-border-default text-ink-primary hover:border-border-strong hover:bg-bg-overlay active:scale-[0.98]',
    ghost:
      'text-ink-secondary hover:text-ink-primary hover:bg-bg-surface active:scale-[0.98]',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-sm gap-2',
    lg: 'px-8 py-4 text-base gap-2.5',
    xl: 'px-10 py-5 text-lg gap-3',
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
