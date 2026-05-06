import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { GradientText } from '../ui/GradientText'
import { TiltCard } from '../ui/TiltCard'

const TIERS = [
  { size: '$5,000',   fee: 59,   ngnFee: 75000,   target: '8%',  dailyDD: '4%', totalDD: '8%',  split: '75%', minDays: 5, highlight: false, color: '#64748B' },
  { size: '$25,000',  fee: 199,  ngnFee: 240000,  target: '8%',  dailyDD: '4%', totalDD: '8%',  split: '85%', minDays: 5, highlight: false, color: '#4F7BFF' },
  { size: '$50,000',  fee: 349,  ngnFee: 420000,  target: '8%',  dailyDD: '4%', totalDD: '8%',  split: '85%', minDays: 5, highlight: false, color: '#06B6D4' },
  { size: '$100,000', fee: 499,  ngnFee: 600000,  target: '10%', dailyDD: '5%', totalDD: '10%', split: '90%', minDays: 5, highlight: true,  color: '#8B5CF6', badge: 'Most Popular' },
  { size: '$200,000', fee: 799,  ngnFee: 950000,  target: '10%', dailyDD: '5%', totalDD: '10%', split: '90%', minDays: 5, highlight: false, color: '#10B981' },
  { size: '$400,000', fee: 1499, ngnFee: 1750000, target: '10%', dailyDD: '5%', totalDD: '10%', split: '90%', minDays: 5, highlight: false, color: '#F59E0B' },
]

const RULES = [
  { label: 'Profit Target',   key: 'target'  },
  { label: 'Max Daily Loss',  key: 'dailyDD' },
  { label: 'Max Total Loss',  key: 'totalDD' },
  { label: 'Profit Split',    key: 'split'   },
  { label: 'Min Trading Days',key: 'minDays', fmt: (v) => `${v} days` },
]

function FundingCard({ tier, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={tier.highlight ? 'scale-[1.03] z-10 relative' : ''}
    >
      <TiltCard
        intensity={tier.highlight ? 4 : 7}
        glowColor={`${tier.color}20`}
        className="h-full"
      >
        <div
          className={`relative flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-300 ${
            tier.highlight
              ? 'bg-bg-elevated border-2 shadow-glow'
              : 'bg-bg-elevated border border-border-subtle hover:border-border-default'
          }`}
          style={tier.highlight ? { borderColor: `${tier.color}50` } : {}}
        >
          {/* Top glow line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${tier.color}60, transparent)` }}
          />

          {/* Popular badge */}
          {tier.badge && (
            <div className="absolute top-0 left-0 right-0 flex justify-center">
              <div className="bg-accent-gradient text-white text-[10px] font-bold px-5 py-1 rounded-b-lg tracking-wide">
                {tier.badge}
              </div>
            </div>
          )}

          <div className={`p-6 flex flex-col flex-1 ${tier.badge ? 'pt-9' : ''}`}>
            {/* Account size */}
            <div className="mb-1">
              <div className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-1">Account Size</div>
              <div
                className="text-3xl font-black tabular-nums text-ink-primary"
                style={tier.highlight ? { color: tier.color } : undefined}
              >
                {tier.size}
              </div>
            </div>

                        {/* Fee */}
            <div className="mb-6 pb-5 border-b border-border-subtle">
              <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-1">One-time entry fee</p>
              <p className="text-2xl font-black text-ink-primary tabular-nums">
                ₦{tier.ngnFee.toLocaleString()}
              </p>
              <p className="text-[10px] text-ink-tertiary mt-0.5">approx. ${tier.fee.toLocaleString()} USD · Pay in Naira</p>
            </div>
            {/* Rule rows */}
            <ul className="space-y-2.5 flex-1 mb-6">
              {RULES.map(({ label, key, fmt }) => (
                <li key={key} className="flex items-center justify-between text-sm">
                  <span className="text-ink-tertiary">{label}</span>
                  <span className="font-semibold text-ink-primary tabular-nums">
                    {fmt ? fmt(tier[key]) : tier[key]}
                  </span>
                </li>
              ))}
              <li className="flex items-center justify-between text-sm">
                <span className="text-ink-tertiary">Time Limit</span>
                <span className="font-semibold text-risk-safe">None ✓</span>
              </li>
              <li className="flex items-center justify-between text-sm">
                <span className="text-ink-tertiary">Weekend Holding</span>
                <Check size={14} className="text-risk-safe" />
              </li>
            </ul>

            <Button
              variant={tier.highlight ? 'primary' : 'secondary'}
              className="w-full"
            >
              Start Challenge
              <ArrowRight size={15} />
            </Button>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}

export function Pricing() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="pricing" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-ink-primary mb-4">
            Choose your{' '}
            <GradientText>funding level.</GradientText>
          </h2>
          <p className="text-ink-secondary text-lg max-w-xl mx-auto">
            Pay in Naira. No dollar card needed. No subscriptions. Scale up to $400K after proving consistency.
          </p>
        </motion.div>

        {/* Grid — 4 columns on desktop */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 items-end">
          {TIERS.map((tier, i) => (
            <FundingCard key={tier.size} tier={tier} index={i} />
          ))}
        </div>

        {/* Scale-up note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-10"
        >
          <p className="text-sm text-ink-tertiary">
            Scale up to <span className="text-ink-secondary font-semibold">$400K</span> as you prove consistency across 3+ months of funded trading.
          </p>
        </motion.div>
      </div>
    </section>
  )
}





