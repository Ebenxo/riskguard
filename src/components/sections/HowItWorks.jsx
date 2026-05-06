import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Target, CheckCircle2, DollarSign } from 'lucide-react'
import { GradientText } from '../ui/GradientText'

const STEPS = [
  {
    number: '01',
    icon: Target,
    title: 'Take the Challenge',
    body: 'Hit an 8% profit target while respecting simple risk rules. No time limit — trade at your own pace. One-time challenge fee.',
    color: '#4F7BFF',
    visual: (
      <div className="mt-4 rounded-xl bg-bg-base border border-border-subtle p-3 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-ink-tertiary">Profit target</span>
          <span className="font-semibold text-accent-blue">8%</span>
        </div>
        <div className="h-2 bg-bg-elevated rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-accent-gradient"
            initial={{ width: 0 }}
            whileInView={{ width: '62%' }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            viewport={{ once: true }}
          />
        </div>
        <div className="text-[10px] text-ink-tertiary text-right">4.9% / 8% reached</div>
      </div>
    ),
  },
  {
    number: '02',
    icon: CheckCircle2,
    title: 'Get Verified',
    body: 'Prove consistency with a shorter verification phase — just 5% profit target. Confirm your discipline before going live.',
    color: '#8B5CF6',
    visual: (
      <div className="mt-4 rounded-xl bg-bg-base border border-border-subtle p-3">
        <div className="flex items-center justify-between">
          <div className="space-y-1.5">
            {['Day 1 ✓', 'Day 2 ✓', 'Day 3 ✓', 'Day 4 ✓', 'Day 5 ✓'].map((d) => (
              <div key={d} className="text-[10px] text-risk-safe font-medium">{d}</div>
            ))}
          </div>
          <div className="text-center">
            <div className="text-2xl font-black text-accent-violet">5</div>
            <div className="text-[10px] text-ink-tertiary">min days</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: '03',
    icon: DollarSign,
    title: 'Get Funded',
    body: 'Trade real capital from day one. Keep up to 90% of every dollar you make. Scale to $400K as you build your track record.',
    color: '#10B981',
    visual: (
      <div className="mt-4 rounded-xl bg-risk-safe/8 border border-risk-safe/20 p-3 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-ink-tertiary">Account size</span>
          <span className="font-bold text-risk-safe">$100,000</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-ink-tertiary">Profit split</span>
          <span className="font-bold text-risk-safe">90%</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-ink-tertiary">Payout speed</span>
          <span className="font-bold text-risk-safe">24h</span>
        </div>
      </div>
    ),
  },
]

export function HowItWorks() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="how-it-works"
      className="py-28 bg-bg-elevated border-y border-border-subtle relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-radial from-accent-blue/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-ink-primary mb-4">
            Three steps to{' '}
            <GradientText>funded trader.</GradientText>
          </h2>
          <p className="text-ink-secondary text-lg max-w-lg mx-auto">
            No complex hoops. No tricks. A clear path from signup to real capital — with transparent rules at every stage.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[calc(16.666%+2rem)] right-[calc(16.666%+2rem)] h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />

          <div className="grid lg:grid-cols-3 gap-8 lg:gap-10">
            {STEPS.map(({ number, icon: Icon, title, body, color, visual }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col"
              >
                {/* Icon + step number */}
                <div className="relative mb-6 self-start">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center"
                    style={{ background: `${color}12`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={28} style={{ color }} />
                  </div>
                  <div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                    style={{ background: color, color: '#0B0F14' }}
                  >
                    {i + 1}
                  </div>
                </div>

                <div
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ color }}
                >
                  Step {number}
                </div>
                <h3 className="text-xl font-bold text-ink-primary mb-2">{title}</h3>
                <p className="text-sm text-ink-secondary leading-relaxed flex-1">{body}</p>
                {visual}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
