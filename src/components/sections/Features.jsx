import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { GradientText } from '../ui/GradientText'
import { AnimatedCounter } from '../ui/AnimatedCounter'

/* ─── Live payout feed data ─── */
const PAYOUTS = [
  { name: 'Ahmed K.',   country: 'UAE',     amount: 4280,  timeAgo: '2 hours ago',  account: '$100K' },
  { name: 'Priya S.',   country: 'India',   amount: 12450, timeAgo: '4 hours ago',  account: '$200K' },
  { name: 'Marcus T.',  country: 'UK',      amount: 7820,  timeAgo: '6 hours ago',  account: '$100K' },
  { name: 'Sofia R.',   country: 'Brazil',  amount: 3190,  timeAgo: '9 hours ago',  account: '$50K'  },
  { name: 'James L.',   country: 'USA',     amount: 18640, timeAgo: '11 hours ago', account: '$200K' },
  { name: 'Yuki N.',    country: 'Japan',   amount: 6350,  timeAgo: '14 hours ago', account: '$100K' },
  { name: 'Carlos M.',  country: 'Mexico',  amount: 2940,  timeAgo: '16 hours ago', account: '$50K'  },
  { name: 'Elena V.',   country: 'Ukraine', amount: 9110,  timeAgo: '18 hours ago', account: '$100K' },
]

const GRADIENT_PAIRS = [
  ['#4F7BFF', '#8B5CF6'],
  ['#10B981', '#4F7BFF'],
  ['#8B5CF6', '#EF4444'],
  ['#F59E0B', '#EF4444'],
  ['#4F7BFF', '#10B981'],
  ['#8B5CF6', '#4F7BFF'],
  ['#10B981', '#8B5CF6'],
  ['#EF4444', '#F59E0B'],
]

/* ─── Avatar circle ─── */
function Avatar({ name, index }) {
  const [from, to] = GRADIENT_PAIRS[index % GRADIENT_PAIRS.length]
  const initials   = name.split(' ').map((w) => w[0]).join('')
  return (
    <div
      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {initials}
    </div>
  )
}

/* ─── Rotating live feed ─── */
function PayoutFeed() {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(
      () => setActiveIdx((prev) => (prev + 1) % PAYOUTS.length),
      3200
    )
    return () => clearInterval(id)
  }, [])

  const visible = PAYOUTS.slice(0, 5)

  return (
    <div className="rounded-2xl bg-bg-elevated border border-border-default overflow-hidden max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border-subtle bg-bg-surface">
        <span className="text-xs font-bold text-ink-secondary uppercase tracking-widest">
          Recent Payouts
        </span>
        <div className="flex items-center gap-1.5">
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-risk-safe"
          />
          <span className="text-[10px] text-risk-safe font-medium">Live</span>
        </div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-border-subtle">
        {visible.map((payout, i) => {
          const isActive = activeIdx % visible.length === i
          return (
            <motion.div
              key={payout.name}
              animate={{ backgroundColor: isActive ? 'rgba(16,185,129,0.06)' : 'rgba(0,0,0,0)' }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 px-5 py-3"
            >
              <Avatar name={payout.name} index={i} />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-ink-primary truncate">
                  {payout.name}
                  <span className="text-ink-tertiary font-normal ml-1.5">· {payout.country}</span>
                </div>
                <div className="text-xs text-ink-tertiary">
                  {payout.account} account · {payout.timeAgo}
                </div>
              </div>
              <div className="text-sm font-black text-risk-safe tabular-nums shrink-0">
                +${payout.amount.toLocaleString()}
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="px-5 py-3 bg-bg-surface/60 border-t border-border-subtle">
        <p className="text-[10px] text-ink-muted">
          Verified payouts. All amounts in USD. Names partially anonymised.
        </p>
      </div>
    </div>
  )
}

/* ─── Proof of Payouts ─── */
export function Features() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="payouts" className="py-28 bg-bg-elevated border-y border-border-subtle relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-risk-safe/4 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-ink-primary mb-4">
            We pay.{' '}
            <GradientText>Always. On time.</GradientText>
          </h2>
          <p className="text-ink-secondary text-lg max-w-lg mx-auto">
            The prop firm industry has a payout problem. We don't. Every dollar
            earned is a dollar paid — no delays, no excuses.
          </p>
        </motion.div>

        {/* Big animated counter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-14"
        >
          <div className="text-[10px] font-bold text-ink-tertiary uppercase tracking-widest mb-2">
            Total paid to traders
          </div>
          <div className="text-6xl lg:text-7xl font-black text-risk-safe tabular-nums">
            $<AnimatedCounter to={47284619} duration={2400} delay={300} />
          </div>
          <div className="text-sm text-ink-tertiary mt-2">and counting — updated daily</div>
        </motion.div>

        {/* Live feed */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mb-12"
        >
          <PayoutFeed />
        </motion.div>

        {/* Payment methods */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <span className="text-xs text-ink-tertiary uppercase tracking-widest font-bold">
            Payout Methods
          </span>
          <div className="flex flex-wrap justify-center gap-3">
            {['Bank Transfer', 'Wire Transfer', 'USDT', 'Bitcoin', 'Ethereum'].map((m) => (
              <div
                key={m}
                className="px-4 py-2 rounded-xl bg-bg-surface border border-border-subtle text-sm font-semibold text-ink-secondary"
              >
                {m}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
