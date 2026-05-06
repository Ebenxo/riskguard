export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-bg-overlay border-border-default text-ink-secondary',
    safe: 'bg-risk-safe-dim border-risk-safe/30 text-risk-safe',
    warning: 'bg-risk-warning-dim border-risk-warning/30 text-risk-warning',
    danger: 'bg-risk-danger-dim border-risk-danger/30 text-risk-danger',
    accent: 'bg-accent-gradient text-white',
    blue: 'bg-accent-blue/10 border-accent-blue/30 text-accent-blue',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
