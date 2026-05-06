import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Zap,
  Clock,
  RefreshCw,
  Globe2,
  Check,
  ChevronDown,
  Trophy,
  ArrowRight,
  Star,
} from 'lucide-react'
import { useCurrency } from '../../context/CurrencyContext'

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const TWO_STEP_TIERS = [
  {
    id: 'micro',
    label: 'Micro',
    size: 5_000,
    price: 59,
    ngnPrice: 75000,
    p1Target: 8,
    p2Target: 5,
    dailyLoss: 4,
    totalLoss: 8,
    minDays: 5,
    split: 75,
    freeRetry: false,
    popular: false,
  },
  {
    id: 'starter',
    label: 'Starter',
    size: 10_000,
    price: 99,
    ngnPrice: 120000,
    p1Target: 8,
    p2Target: 5,
    dailyLoss: 4,
    totalLoss: 8,
    minDays: 5,
    split: 80,
    freeRetry: false,
    popular: false,
  },
  {
    id: 'standard',
    label: 'Standard',
    size: 25_000,
    price: 199,
    ngnPrice: 240000,
    p1Target: 8,
    p2Target: 5,
    dailyLoss: 4,
    totalLoss: 8,
    minDays: 5,
    split: 85,
    freeRetry: true,
    popular: false,
  },
  {
    id: 'professional',
    label: 'Professional',
    size: 50_000,
    price: 349,
    ngnPrice: 420000,
    p1Target: 8,
    p2Target: 5,
    dailyLoss: 4,
    totalLoss: 8,
    minDays: 5,
    split: 85,
    freeRetry: true,
    popular: false,
  },
  {
    id: 'elite',
    label: 'Elite',
    size: 100_000,
    price: 499,
    ngnPrice: 600000,
    p1Target: 10,
    p2Target: 5,
    dailyLoss: 5,
    totalLoss: 10,
    minDays: 5,
    split: 90,
    freeRetry: true,
    popular: true,
  },
  {
    id: 'advanced',
    label: 'Advanced',
    size: 200_000,
    price: 799,
    ngnPrice: 950000,
    p1Target: 10,
    p2Target: 5,
    dailyLoss: 5,
    totalLoss: 10,
    minDays: 5,
    split: 90,
    freeRetry: false,
    popular: false,
  },
  {
    id: 'supreme',
    label: 'Supreme',
    size: 400_000,
    price: 1_499,
    ngnPrice: 1750000,
    p1Target: 10,
    p2Target: 5,
    dailyLoss: 5,
    totalLoss: 10,
    minDays: 5,
    split: 90,
    freeRetry: false,
    popular: false,
  },
]

function oneStepPrice(basePrice) {
  const raw = basePrice * 1.3
  return Math.round(raw / 10) * 10 - 1
}

const FEATURES = [
  {
    icon: Zap,
    title: 'Instant Payouts',
    desc: 'Withdraw profits within 24 hours, no delays',
  },
  {
    icon: Clock,
    title: 'No Time Limit',
    desc: 'Trade at your own pace on Phase 1',
  },
  {
    icon: RefreshCw,
    title: 'Free Retry',
    desc: 'Fail Phase 1? Get a free retry on us',
  },
  {
    icon: Globe2,
    title: 'All Instruments',
    desc: 'Forex, Gold, Indices, Crypto',
  },
]

const FAQS = [
  {
    q: 'How long does evaluation take?',
    a: 'There is no time limit on Phase 1 — trade at your own pace. Phase 2 has a minimum of 5 trading days, but no maximum. Most traders complete both phases within 30–60 days.',
  },
  {
    q: 'When do I get paid?',
    a: 'Once funded, you can request a payout at any time after your first 14 trading days. Payouts are processed within 24 hours via crypto, bank transfer, or Rise.',
  },
  {
    q: 'Can I trade news events?',
    a: 'Yes, news trading is fully allowed. We do not restrict trading around high-impact events. You are responsible for managing your own risk during volatile periods.',
  },
  {
    q: 'What platforms are supported?',
    a: 'We support MetaTrader 4, MetaTrader 5, and cTrader. All platforms are available immediately after purchase — credentials are delivered within minutes.',
  },
]

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function PhaseToggle({ step, setStep }) {
  return (
    <div className="flex items-center justify-center">
      <div className="relative flex rounded-xl border border-white/10 bg-white/5 p-1 gap-1">
        {['2-Step Challenge', '1-Step Challenge'].map((label, i) => {
          const val = i === 0 ? 2 : 1
          const active = step === val
          return (
            <button
              key={label}
              onClick={() => setStep(val)}
              className="relative z-10 px-5 py-2 text-sm font-medium rounded-lg transition-colors duration-200"
              style={{ color: active ? '#fff' : 'rgba(255,255,255,0.5)' }}
            >
              {active && (
                <motion.span
                  layoutId="toggle-pill"
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#4F7BFF] to-[#8B5CF6]"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function RuleRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0">
      <span className="text-xs text-white/50">{label}</span>
      <span className="text-xs font-semibold text-white/90">{value}</span>
    </div>
  )
}

function ChallengeCard({ tier, step, fmt }) {
  const price = step === 2 ? tier.price : oneStepPrice(tier.price)

  const cardBase = tier.popular
    ? 'relative flex flex-col rounded-2xl border-2 border-[#4F7BFF]/60 bg-[#4F7BFF]/5 shadow-[0_0_30px_rgba(79,123,255,0.15)]'
    : 'relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.03]'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={cardBase}
    >
      {/* Most Popular badge */}
      {tier.popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#EF4444] px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
            <Star size={9} className="fill-white" />
            Most Popular
          </span>
        </div>
      )}

      {/* Free retry badge */}
      {tier.freeRetry && !tier.popular && (
        <div className="absolute -top-3 right-4 z-10">
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-400">
            <RefreshCw size={8} />
            Free Retry
          </span>
        </div>
      )}

      <div className="flex flex-col flex-1 p-5 pt-6">
        {/* Header */}
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-0.5">
            {tier.label}
          </p>
          <p
            className="text-2xl font-black"
            style={{
              background: tier.popular
                ? 'linear-gradient(135deg, #4F7BFF, #8B5CF6)'
                : 'linear-gradient(135deg, #F8FAFC, #94A3B8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {fmt(tier.size, { decimals: 0, compact: false })}
          </p>
        </div>

        {/* Price */}
        <div className="mb-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${step}-${tier.id}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-white">
                  &#x20A6;{(step === 2 ? tier.ngnPrice : Math.round(tier.ngnPrice * 1.3 / 1000) * 1000).toLocaleString()}
                </span>
                <span className="text-xs text-white/40">one-time</span>
              </div>
              <p className="text-[10px] text-white/30 mt-0.5">approx. ${price.toLocaleString()} USD &middot; Pay in Naira</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Rules */}
        <div className="mb-5 flex-1">
          <RuleRow label="Phase 1 Target" value={`${tier.p1Target}%`} />
          <RuleRow label="Phase 2 Target" value={`${tier.p2Target}%`} />
          <RuleRow label="Max Daily Loss" value={`${tier.dailyLoss}%`} />
          <RuleRow label="Max Total Loss" value={`${tier.totalLoss}%`} />
          <RuleRow label="Min Trading Days" value={`${tier.minDays} days`} />
          <RuleRow label="Profit Split" value={`${tier.split}%`} />
        </div>

        {/* Checklist */}
        <ul className="mb-5 space-y-1.5">
          {[
            'No time limit on Phase 1',
            'MT4 / MT5 / cTrader',
            'All instruments allowed',
            ...(tier.freeRetry ? ['Free Phase 1 retry'] : []),
          ].map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs text-white/60">
              <Check size={11} className="shrink-0 text-emerald-400" />
              {item}
            </li>
          ))}
        </ul>

        {/* CTA */}
        {tier.popular ? (
          <button className="w-full rounded-xl bg-gradient-to-r from-[#4F7BFF] to-[#8B5CF6] py-2.5 text-sm font-bold text-white shadow-[0_0_20px_rgba(79,123,255,0.4)] transition-all duration-200 hover:shadow-[0_0_30px_rgba(79,123,255,0.6)] hover:opacity-90 active:scale-[0.98]">
            Get Started →
          </button>
        ) : (
          <button className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-semibold text-white/80 transition-all duration-200 hover:border-[#4F7BFF]/40 hover:bg-[#4F7BFF]/10 hover:text-white active:scale-[0.98]">
            Get Started
          </button>
        )}
      </div>
    </motion.div>
  )
}

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition-colors duration-200 hover:border-[#4F7BFF]/30 hover:bg-[#4F7BFF]/5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7BFF]/20 to-[#8B5CF6]/20 border border-[#4F7BFF]/20">
        <Icon size={18} className="text-[#4F7BFF]" />
      </div>
      <div>
        <p className="text-sm font-bold text-white mb-0.5">{title}</p>
        <p className="text-xs text-white/50 leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

function FaqItem({ q, a, isOpen, onToggle }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.03] overflow-hidden">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-sm font-semibold text-white/90">{q}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.22 }}
          className="shrink-0 ml-3"
        >
          <ChevronDown size={16} className="text-white/40" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-4 text-sm text-white/55 leading-relaxed">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export function ChallengeStore() {
  const { fmt } = useCurrency()
  const [step, setStep] = useState(2)
  const [openFaq, setOpenFaq] = useState(null)

  function toggleFaq(i) {
    setOpenFaq((prev) => (prev === i ? null : i))
  }

  return (
    <div className="min-h-screen text-white" style={{ background: '#0B0F14' }}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center"
        >
          {/* Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-semibold text-amber-400">
            <Trophy size={14} />
            14,000+ Funded Traders
          </div>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            <span
              style={{
                background: 'linear-gradient(135deg, #F8FAFC 0%, #94A3B8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Get Funded
            </span>
          </h1>
          <p className="mt-3 text-base text-white/50 max-w-xl mx-auto">
            Choose your challenge size and start your journey to a funded account.
          </p>
        </motion.div>

        {/* ── Phase toggle ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="mb-10"
        >
          <PhaseToggle step={step} setStep={setStep} />
        </motion.div>

        {/* ── Pricing grid ── */}
        <div className="mb-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {TWO_STEP_TIERS.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <ChallengeCard tier={tier} step={step} fmt={fmt} />
            </motion.div>
          ))}
        </div>

        {/* ── Features strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mb-16"
        >
          <h2 className="mb-6 text-center text-lg font-bold text-white/80">
            Why traders choose RiskGuard
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </motion.div>

        {/* ── FAQ accordion ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="mb-16 mx-auto max-w-2xl"
        >
          <h2 className="mb-6 text-center text-lg font-bold text-white/80">
            Frequently asked questions
          </h2>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <FaqItem
                key={faq.q}
                q={faq.q}
                a={faq.a}
                isOpen={openFaq === i}
                onToggle={() => toggleFaq(i)}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Bottom CTA banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.45 }}
          className="relative overflow-hidden rounded-3xl border border-[#4F7BFF]/20 bg-gradient-to-br from-[#4F7BFF]/10 via-[#0B0F14] to-[#8B5CF6]/10 px-6 py-12 text-center"
        >
          {/* Subtle glow orbs */}
          <div
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #4F7BFF, transparent)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)' }}
          />

          <div className="relative z-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#4F7BFF]">
              Join 14,000+ funded traders
            </p>
            <h2 className="mb-4 text-3xl font-black text-white sm:text-4xl">
              Ready to become a funded trader?
            </h2>
            <p className="mb-8 text-sm text-white/50 max-w-md mx-auto">
              Pick a challenge above or start with our most popular {fmt(100_000, { decimals: 0, compact: false })} Elite account.
            </p>
            <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#4F7BFF] to-[#8B5CF6] px-8 py-3.5 text-base font-bold text-white shadow-[0_0_30px_rgba(79,123,255,0.4)] transition-all duration-200 hover:shadow-[0_0_50px_rgba(79,123,255,0.6)] hover:scale-105 active:scale-[0.98]">
              Start Your Challenge Today
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

