import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Clock, Activity } from 'lucide-react'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { GradientText } from '../ui/GradientText'

/* ─── Mount-triggered count-up (fires immediately on mount, not on scroll) ─── */
function useMountCounter(to, duration = 1600, delay = 0) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => {
      const start = performance.now()
      const tick  = (now) => {
        const elapsed  = now - start
        const progress = Math.min(elapsed / duration, 1)
        const ease     = 1 - Math.pow(2, -10 * progress)
        setValue(to * ease)
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, delay)
    return () => clearTimeout(t)
  }, [to, duration, delay])
  return value
}

/* ─── Live Payouts Ticker ─── */
const TICKER_ITEMS = [
  { initials: 'CO', name: 'Chidi O.',   flag: '🇳🇬', amount: '₦1,782,000', method: 'GTBank'      },
  { initials: 'AA', name: 'Aisha A.',   flag: '🇳🇬', amount: '₦961,200', method: 'OPay'        },
  { initials: 'MT', name: 'Marcus T.',  flag: '🇬🇧', amount: '$1,350',     method: 'Bank Wire'   },
  { initials: 'TB', name: 'Tunde B.',   flag: '🇳🇬', amount: '₦1,247,400', method: 'Kuda Bank'   },
  { initials: 'EO', name: 'Emeka O.',   flag: '🇳🇬', amount: '₦648,000', method: 'Access Bank' },
  { initials: 'JL', name: 'James L.',   flag: '🇺🇸', amount: '$2,295',     method: 'Crypto USDT' },
]

function LiveTicker() {
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setIdx(i => (i + 1) % TICKER_ITEMS.length)
        setVisible(true)
      }, 400)
    }, 3200)
    return () => clearInterval(interval)
  }, [])

  const item = TICKER_ITEMS[idx]

  return (
    <div className="flex items-center gap-2.5 bg-bg-elevated/80 border border-border-subtle rounded-full px-4 py-2 backdrop-blur-sm w-fit">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-risk-safe opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-risk-safe" />
      </span>
      <span
        className="text-xs text-ink-secondary transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <span className="font-bold text-risk-safe">{item.amount}</span>
        {' '}paid to{' '}
        <span className="font-semibold text-ink-primary">{item.flag} {item.name}</span>
        {' '}via {item.method}
      </span>
    </div>
  )
}

/* ─── Stat grid cell ─── */
function StatCell({ label, value, color = '#F8FAFC' }) {
  return (
    <div className="bg-bg-base rounded-xl p-2.5 border border-border-subtle">
      <div className="text-[10px] text-ink-tertiary mb-0.5">{label}</div>
      <div className="text-sm font-bold tabular-nums" style={{ color }}>{value}</div>
    </div>
  )
}

/* ─── Funded Account Dashboard ─── */
function FundedDashboard() {
  const balance = useMountCounter(200000, 1600, 500)
  const pnl     = useMountCounter(3240,   1300, 700)
  const profit  = useMountCounter(14280,  1500, 800)
  const payout  = useMountCounter(12852,  1600, 900)
  const fmt     = (n) => Math.round(n).toLocaleString()

  return (
    <div className="relative">
      {/* Ambient glow behind the card */}
      <div className="absolute -inset-8 bg-gradient-radial from-accent-blue/12 via-accent-violet/6 to-transparent blur-2xl pointer-events-none" />

      <motion.div
        initial={{ y: 24, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-bg-elevated border border-border-default rounded-2xl overflow-hidden"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border-subtle bg-bg-surface">
          <div className="w-3 h-3 rounded-full bg-risk-danger/60" />
          <div className="w-3 h-3 rounded-full bg-risk-warning/60" />
          <div className="w-3 h-3 rounded-full bg-risk-safe/60" />
          <span className="ml-2 text-xs text-ink-tertiary font-mono">
            RiskGuard Capital — Funded Account
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 rounded-full bg-risk-safe"
            />
            <span className="text-[10px] text-risk-safe font-medium">Live</span>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* Account label */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 h-5 px-2 rounded-full bg-risk-safe/15 border border-risk-safe/30">
                <div className="w-1.5 h-1.5 rounded-full bg-risk-safe" />
                <span className="text-[10px] font-bold text-risk-safe uppercase tracking-wider">
                  Funded
                </span>
              </div>
              <span className="text-xs text-ink-tertiary">Phase 3 · $200K Account</span>
            </div>
            <span className="text-xs text-ink-tertiary font-mono">ID: #RG-29471</span>
          </div>

          {/* Balance */}
          <div>
            <div className="text-[10px] text-ink-tertiary mb-1 uppercase tracking-widest">
              Account Balance
            </div>
            <div className="text-3xl font-black text-ink-primary tabular-nums tracking-tight">
              ${fmt(balance)}
              <span className="text-lg text-ink-tertiary font-normal">.00</span>
            </div>
          </div>

          {/* Stat grid */}
          <div className="grid grid-cols-3 gap-2">
            <StatCell label="P&L Today"    value={`+$${fmt(pnl)}`}   color="#10B981" />
            <StatCell label="Total Profit" value={`+$${fmt(profit)}`} color="#10B981" />
            <StatCell label="Your Split"   value="90%"                color="#4F7BFF" />
          </div>

          {/* Payout card */}
          <div className="rounded-xl bg-risk-safe/8 border border-risk-safe/20 p-3 space-y-2.5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs font-semibold text-risk-safe mb-0.5">
                  Available to Withdraw
                </div>
                <div className="text-xl font-black text-risk-safe tabular-nums">
                  ${fmt(payout)}
                </div>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-ink-tertiary pt-0.5">
                <Clock size={10} />
                <span>Next payout in 2 days</span>
              </div>
            </div>
            <button className="w-full py-2 rounded-lg bg-risk-safe text-bg-base text-xs font-bold tracking-wide hover:brightness-110 active:scale-[0.99] transition-all">
              Withdraw Profits →
            </button>
          </div>

          {/* Health bars */}
          <div className="flex gap-3">
            {[
              { label: 'Daily Loss',       width: '16%', color: '#10B981', text: '−0.8% / 5%' },
              { label: 'Total Drawdown',   width: '71%', color: '#4F7BFF', text: '+7.1% profit' },
            ].map(({ label, width, color, text }) => (
              <div key={label} className="flex-1 space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-ink-tertiary">{label}</span>
                  <span style={{ color }}>{text}</span>
                </div>
                <div className="h-1 bg-bg-base rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: color }}
                    initial={{ width: 0 }}
                    animate={{ width }}
                    transition={{ duration: 1.1, delay: 1.1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

/* ─── Hero Section ─── */
export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-grid">
      {/* Background orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-blue/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-24 right-1/4 w-80 h-80 bg-accent-violet/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-16 flex flex-col lg:flex-row items-center gap-16 flex-1">

        {/* ── Copy ── */}
        <div className="flex-1 max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Badge variant="blue" className="mb-6 gap-1.5">
              <Activity size={10} />
              Prop Funding · Instant Payouts
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight text-ink-primary mb-5"
          >
            Get funded up to{' '}
            <GradientText>$400K.</GradientText>
            <br />
            Keep 90% of your profits.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-ink-secondary leading-relaxed mb-4"
          >
            Pass our straightforward evaluation challenge and trade real capital.
            No risk to your personal savings. Withdraw profits in as little as 24 hours.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="text-sm text-ink-tertiary mb-6 flex items-center gap-2"
          >
            <span className="text-base">🇳🇬</span>
            Trusted by traders across Lagos, Abuja, Port Harcourt and beyond.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mb-5"
          >
            <LiveTicker />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Button size="lg">
              Start Your Challenge
              <ArrowRight size={18} />
            </Button>
            <Button variant="secondary" size="lg">
              View Funding Plans
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-4 text-xs text-ink-tertiary"
          >
            One-time challenge fee. No monthly subscription. No hidden costs.
          </motion.p>
        </div>

        {/* ── Dashboard ── */}
        <div className="flex-1 w-full max-w-lg">
          <FundedDashboard />
        </div>
      </div>

      {/* ── Trust strip ── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.85 }}
        className="relative border-t border-border-subtle bg-bg-elevated/40 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-wrap items-center justify-center gap-8">
          {[
            { value: '₦76B+',    label: 'paid to traders' },
            { value: '14,000+', label: 'funded accounts'  },
            { value: '24h',     label: 'payout speed'     },
            { value: '90%',     label: 'profit split'     },
          ].map(({ value, label }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-sm font-black text-ink-primary">{value}</span>
              <span className="text-xs text-ink-tertiary">{label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}


