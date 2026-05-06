import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { GradientText } from '../ui/GradientText'

/* ─── Comparison card ─── */
function ComparisonCard({ title, badge, capital, takeHome, highlight = false, multiplier }) {
  return (
    <div
      className={`relative flex flex-col gap-5 rounded-2xl p-7 border h-full transition-all ${
        highlight
          ? 'bg-bg-elevated border-accent-blue/40 shadow-glow'
          : 'bg-bg-surface border-border-subtle'
      }`}
    >
      {/* Accent top line */}
      {highlight && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/60 to-transparent rounded-t-2xl" />
      )}

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-ink-tertiary">{title}</span>
        {badge && (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent-blue/15 text-accent-blue border border-accent-blue/25">
            {badge}
          </span>
        )}
      </div>

      {/* Capital */}
      <div>
        <div className="text-[10px] text-ink-tertiary mb-1 uppercase tracking-widest">
          Trading Capital
        </div>
        <div
          className={`text-3xl font-black tabular-nums ${
            highlight ? 'text-ink-primary' : 'text-ink-secondary'
          }`}
        >
          {capital}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-bg-base border border-border-subtle p-3">
          <div className="text-[10px] text-ink-tertiary mb-1">Return</div>
          <div className="text-sm font-bold text-ink-secondary">5% gain</div>
        </div>
        <div
          className={`rounded-xl p-3 ${
            highlight
              ? 'bg-risk-safe/10 border border-risk-safe/20'
              : 'bg-bg-base border border-border-subtle'
          }`}
        >
          <div className="text-[10px] text-ink-tertiary mb-1">You take home</div>
          <div
            className={`text-sm font-bold tabular-nums ${
              highlight ? 'text-risk-safe' : 'text-ink-tertiary'
            }`}
          >
            {takeHome}
          </div>
        </div>
      </div>

      {/* Multiplier callout */}
      {multiplier && (
        <div className="flex items-center gap-2 text-sm font-semibold text-accent-blue">
          <TrendingUp size={14} />
          {multiplier}
        </div>
      )}
    </div>
  )
}

/* ─── The Opportunity Section ─── */
export function Problem() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 relative overflow-hidden">
      {/* Subtle mid-page depth gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/3 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-ink-primary mb-5 leading-[1.1]">
            You have the edge.{' '}
            <GradientText>We have the capital.</GradientText>
          </h2>
          <p className="text-ink-secondary text-lg leading-relaxed">
            Skill is not the bottleneck — capital is. The same proven strategy
            generates radically different income at different account sizes. See the math.
          </p>
        </motion.div>

        {/* Comparison */}
        <div className="flex flex-col lg:flex-row items-stretch gap-5 max-w-4xl mx-auto">
          {/* Own account */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1"
          >
            <ComparisonCard
              title="Trading your own account"
              capital="₦500,000"
              takeHome="₦25,000/mo"
            />
          </motion.div>

          {/* Arrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.35, delay: 0.3 }}
            className="flex items-center justify-center shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-bg-elevated border border-border-default flex items-center justify-center">
              <ArrowRight size={16} className="text-ink-tertiary" />
            </div>
          </motion.div>

          {/* Funded account */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1"
          >
            <ComparisonCard
              title="Funded with RiskGuard Capital"
              badge="With us"
              capital="$200,000"
              takeHome="₦16,200,000/mo"
              highlight
              multiplier="A year's salary — in one month. Same strategy."
            />
          </motion.div>
        </div>

        {/* Fine print */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-8 text-xs text-ink-tertiary"
        >
          $200K × 5% = $10,000 × 90% split = $9,000 ≈ ₦16.2M at current rates. Own account: ₦500K × 5% = ₦25,000.
        </motion.p>
      </div>
    </section>
  )
}




