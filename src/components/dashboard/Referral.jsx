import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Users, Copy, CheckCheck, Gift, TrendingUp, DollarSign,
  Star, ChevronRight, Share2, Twitter, Link2, Zap,
} from 'lucide-react'

const REFERRAL_CODE = 'EMEKA-RG7420'
const REFERRAL_LINK = `https://riskguard.capital/r/${REFERRAL_CODE}`

const STATS = [
  { label: 'Total Referrals',  value: '14',     sub: '3 active traders',     icon: Users,       color: 'text-accent-blue',   bg: 'bg-accent-blue/10'   },
  { label: 'Total Earned',     value: '$1,260',  sub: 'All time',             icon: DollarSign,  color: 'text-risk-safe',     bg: 'bg-risk-safe/10'     },
  { label: 'Pending Payout',   value: '$280',    sub: 'Clears in 3 days',     icon: Gift,        color: 'text-risk-warning',  bg: 'bg-risk-warning/10'  },
  { label: 'Conversion Rate',  value: '42%',     sub: 'Above 30% avg',        icon: TrendingUp,  color: 'text-accent-violet', bg: 'bg-accent-violet/10' },
]

const TIERS = [
  { name: 'Bronze', min: 0,  max: 4,  reward: '$50',  perTrade: '2%',  color: 'text-amber-600',  bar: 'bg-amber-500',  active: false },
  { name: 'Silver', min: 5,  max: 14, reward: '$90',  perTrade: '3%',  color: 'text-slate-400',  bar: 'bg-slate-400',  active: true  },
  { name: 'Gold',   min: 15, max: 29, reward: '$150', perTrade: '5%',  color: 'text-yellow-400', bar: 'bg-yellow-400', active: false },
  { name: 'Elite',  min: 30, max: 99, reward: '$250', perTrade: '8%',  color: 'text-accent-blue', bar: 'bg-accent-gradient', active: false },
]

const HISTORY = [
  { name: 'James K.',   date: 'Apr 28, 2026', account: '$50K Challenge',  status: 'funded',   earned: '$90'  },
  { name: 'Sarah M.',   date: 'Apr 21, 2026', account: '$100K Challenge', status: 'funded',   earned: '$150' },
  { name: 'David L.',   date: 'Apr 14, 2026', account: '$25K Challenge',  status: 'funded',   earned: '$50'  },
  { name: 'Priya N.',   date: 'Apr 10, 2026', account: '$100K Challenge', status: 'pending',  earned: '$150' },
  { name: 'Omar T.',    date: 'Mar 30, 2026', account: '$50K Challenge',  status: 'funded',   earned: '$90'  },
  { name: 'Chen W.',    date: 'Mar 22, 2026', account: '$200K Challenge', status: 'pending',  earned: '$280' },
  { name: 'Laura B.',   date: 'Mar 18, 2026', account: '$25K Challenge',  status: 'failed',   earned: '—'    },
  { name: 'Kai R.',     date: 'Mar 10, 2026', account: '$50K Challenge',  status: 'funded',   earned: '$90'  },
]

const STATUS_STYLE = {
  funded:  { label: 'Funded',  cls: 'bg-risk-safe/12 text-risk-safe'       },
  pending: { label: 'Pending', cls: 'bg-risk-warning/12 text-risk-warning'  },
  failed:  { label: 'Failed',  cls: 'bg-risk-danger/12 text-risk-danger'    },
}

const HOW_IT_WORKS = [
  { step: 1, icon: Share2, title: 'Share your link',      body: 'Send your unique referral link to traders you know. They get 10% off their first challenge fee.' },
  { step: 2, icon: Zap,    title: 'They get funded',      body: 'Once your referral passes the challenge and becomes a funded trader, your reward is locked in.' },
  { step: 3, icon: Gift,   title: 'You earn rewards',     body: 'Collect a flat bonus plus a percentage of their funded account value — paid to your wallet.' },
]

export function Referral() {
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState('all')

  const handleCopy = () => {
    navigator.clipboard.writeText(REFERRAL_LINK).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const currentReferrals = 14
  const currentTierIdx   = TIERS.findIndex(t => currentReferrals >= t.min && currentReferrals <= t.max)
  const nextTier         = TIERS[currentTierIdx + 1]
  const toNext           = nextTier ? nextTier.min - currentReferrals : 0

  const filtered = activeTab === 'all' ? HISTORY : HISTORY.filter(h => h.status === activeTab)

  return (
    <div className="p-7 space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-black text-ink-primary">Referral Program</h1>
          <p className="text-sm text-ink-tertiary mt-1">Earn rewards for every trader you bring to RiskGuard.</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-risk-safe/10 border border-risk-safe/20">
          <Star size={13} className="text-risk-safe fill-risk-safe" />
          <span className="text-xs font-bold text-risk-safe">Silver Tier</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {STATS.map(s => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-bg-elevated border border-border-default rounded-2xl p-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${s.bg}`}>
                <Icon size={15} className={s.color} />
              </div>
              <p className={`text-xl font-black ${s.color}`}>{s.value}</p>
              <p className="text-xs font-semibold text-ink-primary mt-0.5">{s.label}</p>
              <p className="text-[10px] text-ink-muted mt-0.5">{s.sub}</p>
            </div>
          )
        })}
      </div>

      {/* Referral link card */}
      <div className="bg-bg-elevated border border-border-default rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <Link2 size={15} className="text-accent-blue" />
          <p className="text-sm font-bold text-ink-primary">Your Referral Link</p>
        </div>

        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-bg-base border border-border-default rounded-xl overflow-hidden">
            <span className="text-xs text-ink-muted font-mono truncate">{REFERRAL_LINK}</span>
          </div>
          <motion.button
            onClick={handleCopy}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
              copied
                ? 'bg-risk-safe/15 text-risk-safe border border-risk-safe/25'
                : 'bg-accent-gradient text-white hover:brightness-110'
            }`}>
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.span key="done" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }} className="flex items-center gap-1.5">
                  <CheckCheck size={13} /> Copied!
                </motion.span>
              ) : (
                <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }} className="flex items-center gap-1.5">
                  <Copy size={13} /> Copy Link
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <div className="flex items-center gap-2">
          <p className="text-[10px] text-ink-muted uppercase tracking-wide font-bold">Share via</p>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-surface border border-border-subtle hover:bg-bg-base text-xs text-ink-secondary font-medium transition-colors">
              <Twitter size={12} className="text-[#1DA1F2]" /> Twitter / X
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-surface border border-border-subtle hover:bg-bg-base text-xs text-ink-secondary font-medium transition-colors">
              <Copy size={12} /> Code: <span className="font-mono font-bold text-ink-primary ml-1">{REFERRAL_CODE}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tiers */}
      <div className="bg-bg-elevated border border-border-default rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-bold text-ink-primary">Reward Tiers</p>
          {nextTier && (
            <p className="text-xs text-ink-tertiary">
              <span className="font-bold text-accent-blue">{toNext} more</span> referral{toNext !== 1 ? 's' : ''} to reach {nextTier.name}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {TIERS.map((tier, i) => (
            <div key={tier.name} className={`relative rounded-xl border p-3.5 transition-all ${
              tier.active
                ? 'border-accent-blue/30 bg-accent-blue/6 shadow-glow-sm'
                : 'border-border-subtle bg-bg-surface'
            }`}>
              {tier.active && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase tracking-widest px-2 py-0.5 bg-accent-gradient text-white rounded-full">
                  Current
                </span>
              )}
              <p className={`text-sm font-black mb-0.5 ${tier.color}`}>{tier.name}</p>
              <p className="text-[10px] text-ink-muted mb-2">{tier.min}–{tier.max === 99 ? '∞' : tier.max} referrals</p>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Per signup</span>
                  <span className={`font-bold ${tier.color}`}>{tier.reward}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-muted">Profit share</span>
                  <span className={`font-bold ${tier.color}`}>{tier.perTrade}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="bg-bg-elevated border border-border-default rounded-2xl p-5">
        <p className="text-sm font-bold text-ink-primary mb-4">How It Works</p>
        <div className="grid lg:grid-cols-3 gap-4">
          {HOW_IT_WORKS.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.step} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-xl bg-accent-blue/12 border border-accent-blue/20 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-accent-blue" />
                  </div>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden lg:block w-px flex-1 bg-border-subtle mt-2" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-bold text-ink-primary mb-1">{step.step}. {step.title}</p>
                  <p className="text-xs text-ink-tertiary leading-relaxed">{step.body}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Referral history */}
      <div className="bg-bg-elevated border border-border-default rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border-subtle flex items-center justify-between">
          <p className="text-sm font-bold text-ink-primary">Referral History</p>

          <div className="flex gap-1 p-1 bg-bg-surface rounded-lg">
            {['all', 'funded', 'pending', 'failed'].map(t => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`px-3 py-1 rounded-md text-xs font-semibold capitalize transition-all ${
                  activeTab === t
                    ? 'bg-bg-elevated text-ink-primary shadow-sm'
                    : 'text-ink-muted hover:text-ink-secondary'
                }`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-border-subtle">
          {filtered.length === 0 ? (
            <div className="px-5 py-8 text-center text-xs text-ink-muted">No referrals in this category yet.</div>
          ) : filtered.map((r, i) => {
            const st = STATUS_STYLE[r.status]
            return (
              <motion.div key={i} layout
                className="grid grid-cols-[1fr_auto_auto_auto] gap-4 items-center px-5 py-3.5 hover:bg-bg-surface/40 transition-colors">
                <div>
                  <p className="text-sm font-semibold text-ink-primary">{r.name}</p>
                  <p className="text-xs text-ink-muted">{r.account} Â· {r.date}</p>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${st.cls}`}>
                  {st.label}
                </span>
                <span className={`text-sm font-bold ${r.earned === '—' ? 'text-ink-muted' : 'text-risk-safe'}`}>
                  {r.earned}
                </span>
                <ChevronRight size={13} className="text-ink-muted" />
              </motion.div>
            )
          })}
        </div>

        <div className="px-5 py-3 border-t border-border-subtle bg-bg-surface/40 flex items-center justify-between">
          <p className="text-xs text-ink-muted">{HISTORY.length} total referrals</p>
          <p className="text-xs font-bold text-risk-safe">$1,260 total earned</p>
        </div>
      </div>
    </div>
  )
}

