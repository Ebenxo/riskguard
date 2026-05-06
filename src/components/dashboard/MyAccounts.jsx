import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, DollarSign, Plus, X, Check, ArrowRight, ChevronDown, ChevronUp, Shield, Target, Clock, Eye, EyeOff, Download, Server } from 'lucide-react'
import { useCurrency } from '../../context/CurrencyContext'

const ACCOUNTS = [
  {
    id: 'RG-29471', size: 100000, phase: 'Funded', status: 'live',
    balance: 107420, pnl: +7420, pnlPct: +7.42, startDate: 'Mar 12, 2025',
    profitTarget: null, drawdownLimit: 10, drawdownUsed: 2.58,
    dailyLossLimit: 5, dailyLossUsed: 0.4, withdrawable: 6678, payoutCount: 3,
    mt: { platform: 'MT5', server: 'Eightcap-Live01', login: '40291847', password: 'Xk9#mR4tQz', investorPass: 'Inv@2847Lx', broker: 'Eightcap (ASIC · FCA)' },
  },
  {
    id: 'RG-31204', size: 50000, phase: 'Challenge', step: 1, status: 'active',
    balance: 51380, pnl: +1380, pnlPct: +2.76, startDate: 'Apr 18, 2026',
    profitTarget: 8, profitAchieved: 2.76, drawdownLimit: 10, drawdownUsed: 0.8,
    dailyLossLimit: 5, dailyLossUsed: 0.0, withdrawable: null, payoutCount: 0,
    mt: { platform: 'MT4', server: 'Eightcap-Live01', login: '40318562', password: 'Pz7!nW2kVm', investorPass: 'Inv@3185Kw', broker: 'Eightcap (ASIC · FCA)' },
  },
]

const CHALLENGE_TIERS = [
  { size: 25000,  label: '$25K',  fee: '$179',  color: '#64748B' },
  { size: 50000,  label: '$50K',  fee: '$299',  color: '#4F7BFF' },
  { size: 100000, label: '$100K', fee: '$499',  color: '#8B5CF6', popular: true },
  { size: 200000, label: '$200K', fee: '$799',  color: '#10B981' },
]

const PHASE_STEPS = ['Challenge', 'Verification', 'Funded']

/* ─── New Challenge Modal ───────────────────────────────────── */
function NewChallengeModal({ onClose }) {
  const [tier,    setTier]    = useState(100000)
  const [step,    setStep]    = useState(1) // 1=pick, 2=confirm, 3=done
  const selected = CHALLENGE_TIERS.find(t => t.size === tier)

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 20 }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          className="pointer-events-auto w-full max-w-md bg-bg-elevated border border-border-default rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Top gradient line */}
          <div className="h-px bg-gradient-to-r from-transparent via-accent-violet/50 to-transparent" />

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-border-subtle">
            <div>
              <h2 className="text-base font-black text-ink-primary">
                {step === 3 ? 'Challenge Started! 🎉' : 'Start a New Challenge'}
              </h2>
              <p className="text-xs text-ink-tertiary mt-0.5">
                {step === 1 ? 'Select your account size below' : step === 2 ? 'Review and confirm your order' : 'Your challenge account is being set up'}
              </p>
            </div>
            <button onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bg-surface text-ink-tertiary hover:text-ink-primary transition-colors">
              <X size={15} />
            </button>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">

              {/* Step 1 — Pick tier */}
              {step === 1 && (
                <motion.div key="pick" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}
                  className="space-y-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    {CHALLENGE_TIERS.map(t => (
                      <button key={t.size} onClick={() => setTier(t.size)}
                        className={`relative py-4 rounded-xl text-sm font-bold border transition-all duration-200 ${
                          tier === t.size ? 'border-transparent text-white' : 'border-border-default text-ink-tertiary hover:border-border-strong hover:text-ink-secondary bg-bg-surface'
                        }`}
                        style={tier === t.size ? { background: `linear-gradient(135deg, ${t.color}cc, ${t.color})` } : {}}>
                        {t.popular && tier !== t.size && (
                          <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[8px] font-bold bg-accent-blue text-white rounded-full px-2 py-0.5 whitespace-nowrap">
                            Most Popular
                          </span>
                        )}
                        <div className="text-base">{t.label}</div>
                        <div className={`text-xs font-normal mt-0.5 ${tier === t.size ? 'opacity-70' : 'text-ink-muted'}`}>{t.fee} one-time</div>
                      </button>
                    ))}
                  </div>

                  {/* What's included */}
                  <div className="bg-bg-surface rounded-xl p-4 space-y-2">
                    {[
                      { icon: Target,  text: '8% profit target, no time limit' },
                      { icon: Shield,  text: '5% daily loss / 10% max drawdown' },
                      { icon: Clock,   text: '90% profit split on funded account' },
                    ].map(item => (
                      <div key={item.text} className="flex items-center gap-2.5 text-xs text-ink-secondary">
                        <item.icon size={12} className="text-accent-blue shrink-0" />
                        {item.text}
                      </div>
                    ))}
                  </div>

                  <button onClick={() => setStep(2)}
                    className="w-full py-3 rounded-xl bg-accent-gradient text-white text-sm font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2">
                    Continue with {selected?.label} <ArrowRight size={14} />
                  </button>
                </motion.div>
              )}

              {/* Step 2 — Confirm */}
              {step === 2 && (
                <motion.div key="confirm" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}
                  className="space-y-4">
                  <div className="bg-bg-surface rounded-xl p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-ink-tertiary">Account size</span>
                      <span className="font-bold text-ink-primary">{selected?.label}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-ink-tertiary">Challenge fee</span>
                      <span className="font-bold text-ink-primary">{selected?.fee}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-ink-tertiary">Profit target</span>
                      <span className="font-bold text-ink-primary">8% (${(selected?.size * 0.08).toLocaleString()})</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-ink-tertiary">Profit split (funded)</span>
                      <span className="font-bold text-risk-safe">90%</span>
                    </div>
                    <div className="border-t border-border-subtle pt-3 flex justify-between text-sm font-bold">
                      <span className="text-ink-primary">Total due today</span>
                      <span className="text-ink-primary">{selected?.fee}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-ink-tertiary text-center leading-relaxed">
                    By continuing you agree to the challenge terms. Payment is processed securely. No subscription — one-time fee only.
                  </p>

                  <div className="flex gap-2">
                    <button onClick={() => setStep(1)}
                      className="flex-1 py-3 rounded-xl border border-border-default text-ink-tertiary text-sm font-semibold hover:bg-bg-surface transition-colors">
                      Back
                    </button>
                    <button onClick={() => setStep(3)}
                      className="flex-1 py-3 rounded-xl bg-accent-gradient text-white text-sm font-bold hover:brightness-110 transition-all">
                      Pay {selected?.fee} →
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3 — Done */}
              {step === 3 && (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-risk-safe/12 flex items-center justify-center mx-auto">
                    <Check size={28} className="text-risk-safe" />
                  </div>
                  <div>
                    <p className="text-base font-black text-ink-primary">Payment Successful</p>
                    <p className="text-sm text-ink-tertiary mt-1">
                      Your {selected?.label} challenge account is being activated. You'll receive login details within minutes.
                    </p>
                  </div>
                  <div className="bg-bg-surface rounded-xl p-3 text-left space-y-1.5">
                    <p className="text-[10px] text-ink-tertiary uppercase tracking-widest font-bold">Account Details</p>
                    <p className="text-xs text-ink-secondary">Size: <span className="text-ink-primary font-semibold">{selected?.label}</span></p>
                    <p className="text-xs text-ink-secondary">ID: <span className="text-ink-primary font-mono font-semibold">RG-{Math.floor(30000 + Math.random() * 9999)}</span></p>
                    <p className="text-xs text-ink-secondary">Target: <span className="text-risk-safe font-semibold">+8%</span></p>
                  </div>
                  <button onClick={onClose}
                    className="w-full py-3 rounded-xl bg-accent-gradient text-white text-sm font-bold hover:brightness-110 transition-all">
                    Done
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </>
  )
}

/* ─── Health Bar ─────────────────────────────────────────────── */
function HealthBar({ label, used, limit }) {
  const pct = Math.min((used / limit) * 100, 100)
  const color = pct < 60 ? '#10B981' : pct < 85 ? '#F59E0B' : '#EF4444'
  return (
    <div>
      <div className="flex justify-between text-[10px] mb-1">
        <span className="text-ink-tertiary">{label}</span>
        <span className="font-bold tabular-nums" style={{ color }}>{used}% <span className="text-ink-muted font-normal">/ {limit}%</span></span>
      </div>
      <div className="h-1.5 bg-bg-base rounded-full overflow-hidden">
        <motion.div className="h-full rounded-full" style={{ background: color }}
          initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} />
      </div>
    </div>
  )
}

/* ─── Account Card ───────────────────────────────────────────── */
function CredentialRow({ label, value, mono = false }) {
  const [revealed, setRevealed] = useState(false)
  const isSecret = label.toLowerCase().includes('password')
  return (
    <div className="flex justify-between items-center">
      <span className="text-ink-tertiary">{label}</span>
      <div className="flex items-center gap-1.5">
        <span className={`font-semibold text-ink-secondary ${mono ? 'font-mono' : ''}`}>
          {isSecret && !revealed ? '••••••••••' : value}
        </span>
        {isSecret && (
          <button onClick={() => setRevealed(v => !v)} className="text-ink-muted hover:text-ink-tertiary transition-colors">
            {revealed ? <EyeOff size={11} /> : <Eye size={11} />}
          </button>
        )}
      </div>
    </div>
  )
}

function AccountCard({ acc, i, setActiveNav }) {
  const isFunded = acc.phase === 'Funded'
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: i * 0.1 }}
      className="bg-bg-elevated border border-border-subtle rounded-2xl overflow-hidden hover:border-border-default transition-colors">

      {/* Header */}
      <div className="relative px-6 py-5 border-b border-border-subtle"
        style={{ background: isFunded ? 'linear-gradient(135deg,#0f1824,#161e2a)' : undefined }}>
        {isFunded && <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent" />}
        <div className="flex items-start justify-between">
          <div>
            <p className={`text-[10px] uppercase tracking-widest mb-0.5 ${isFunded ? 'text-white/40' : 'text-ink-tertiary'}`}>
              #{acc.id} · ${acc.size.toLocaleString()} Account
            </p>
            <p className={`text-2xl font-black tabular-nums ${isFunded ? 'text-white' : 'text-ink-primary'}`}>
              ${acc.balance.toLocaleString()}<span className={`text-base font-normal ${isFunded ? 'text-white/40' : 'text-ink-tertiary'}`}>.00</span>
            </p>
            <p className={`text-[10px] mt-0.5 ${isFunded ? 'text-white/40' : 'text-ink-tertiary'}`}>Started {acc.startDate}</p>
          </div>
          <div className="text-right">
            <span className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider ${isFunded ? 'text-risk-safe' : 'text-accent-blue'}`}>
              <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: isFunded ? 1.8 : 2.2, repeat: Infinity }}
                className={`w-1.5 h-1.5 rounded-full ${isFunded ? 'bg-risk-safe' : 'bg-accent-blue'}`} />
              {isFunded ? 'Funded — Live' : `Challenge Phase ${acc.step}`}
            </span>
            <p className={`text-sm font-black tabular-nums mt-2 ${acc.pnl >= 0 ? 'text-risk-safe' : 'text-risk-danger'}`}>
              {acc.pnl >= 0 ? '+' : ''}${Math.abs(acc.pnl).toLocaleString()}
              <span className="text-xs font-normal ml-1 opacity-70">({acc.pnlPct >= 0 ? '+' : ''}{acc.pnlPct}%)</span>
            </p>
          </div>
        </div>
      </div>

      {/* Challenge progress */}
      {!isFunded && (
        <div className="px-6 py-4 bg-accent-blue/4 border-b border-border-subtle">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-ink-secondary">Profit Target Progress</span>
            <span className="font-black text-accent-blue tabular-nums">{acc.profitAchieved}% / {acc.profitTarget}%</span>
          </div>
          <div className="h-2.5 bg-bg-base rounded-full overflow-hidden">
            <motion.div className="h-full rounded-full bg-accent-blue"
              initial={{ width: 0 }}
              animate={{ width: `${(acc.profitAchieved / acc.profitTarget) * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 + i * 0.1 }} />
          </div>
          {/* Phase steps */}
          <div className="mt-3 flex items-center">
            {PHASE_STEPS.map((s, idx) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <div className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                  idx === 0 ? 'bg-accent-blue text-white' : 'bg-bg-surface border border-border-default text-ink-tertiary'
                }`}>{idx + 1}</div>
                {idx < PHASE_STEPS.length - 1 && <div className="flex-1 h-px bg-border-subtle mx-1" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-px bg-border-subtle">
        {isFunded ? (
          <>
            <div className="bg-bg-elevated px-5 py-3.5">
              <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-0.5">Withdrawable</p>
              <p className="text-base font-black tabular-nums text-accent-blue">${acc.withdrawable.toLocaleString()}</p>
              <p className="text-[10px] text-ink-muted mt-0.5">90% split</p>
            </div>
            <div className="bg-bg-elevated px-5 py-3.5">
              <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-0.5">Total Payouts</p>
              <p className="text-base font-black tabular-nums text-accent-violet">{acc.payoutCount} paid</p>
              <p className="text-[10px] text-ink-muted mt-0.5">Lifetime</p>
            </div>
          </>
        ) : (
          <>
            <div className="bg-bg-elevated px-5 py-3.5">
              <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-0.5">Still Needed</p>
              <p className="text-base font-black tabular-nums text-accent-blue">{(acc.profitTarget - acc.profitAchieved).toFixed(2)}%</p>
              <p className="text-[10px] text-ink-muted mt-0.5">${((acc.profitTarget - acc.profitAchieved) / 100 * acc.size).toLocaleString()} to go</p>
            </div>
            <div className="bg-bg-elevated px-5 py-3.5">
              <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-0.5">Trading Days</p>
              <p className="text-base font-black tabular-nums text-risk-safe">9</p>
              <p className="text-[10px] text-ink-muted mt-0.5">No minimum required</p>
            </div>
          </>
        )}
      </div>

      {/* Health bars */}
      <div className="px-6 py-4 space-y-3">
        <HealthBar label="Daily Loss" used={acc.dailyLossUsed} limit={acc.dailyLossLimit} />
        <HealthBar label="Max Drawdown" used={acc.drawdownUsed} limit={acc.drawdownLimit} />
      </div>

      {/* Expandable details */}
      <div className="border-t border-border-subtle">
        <button onClick={() => setExpanded(v => !v)}
          className="w-full flex items-center justify-between px-6 py-3 text-xs text-ink-tertiary hover:text-ink-secondary hover:bg-bg-surface/40 transition-colors font-semibold">
          {expanded ? 'Hide details' : 'Show more details'}
          {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
        <AnimatePresence>
          {expanded && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-border-subtle">
              <div className="px-6 py-4 space-y-2 text-xs">
                {/* Account details */}
                {[
                  { label: 'Account ID',          value: `#${acc.id}` },
                  { label: 'Account size',         value: `$${acc.size.toLocaleString()}` },
                  { label: 'Phase',                value: acc.phase },
                  { label: 'Start date',           value: acc.startDate },
                  { label: 'Profit split',         value: '90%' },
                  { label: 'Daily loss limit',     value: `${acc.dailyLossLimit}%` },
                  { label: 'Max drawdown limit',   value: `${acc.drawdownLimit}%` },
                ].map(row => (
                  <div key={row.label} className="flex justify-between">
                    <span className="text-ink-tertiary">{row.label}</span>
                    <span className="font-semibold text-ink-secondary">{row.value}</span>
                  </div>
                ))}

                {/* Phase progress (funded account) */}
                {isFunded && (
                  <div className="pt-3 border-t border-border-subtle">
                    <p className="text-[10px] uppercase tracking-widest text-ink-tertiary font-bold mb-2">Challenge Journey</p>
                    <div className="flex items-center">
                      {['Phase 1', 'Phase 2', 'Funded'].map((s, idx) => (
                        <div key={s} className="flex items-center flex-1 last:flex-none">
                          <div className="flex flex-col items-center gap-0.5">
                            <div className="w-5 h-5 rounded-full bg-risk-safe flex items-center justify-center">
                              <Check size={10} className="text-white" />
                            </div>
                            <span className="text-[9px] text-risk-safe font-bold whitespace-nowrap">{s}</span>
                          </div>
                          {idx < 2 && <div className="flex-1 h-px bg-risk-safe/40 mx-1" />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Phase progress (challenge account: Phase 1 active, rest locked) */}
                {!isFunded && (
                  <div className="pt-3 border-t border-border-subtle">
                    <p className="text-[10px] uppercase tracking-widest text-ink-tertiary font-bold mb-2">Challenge Progress</p>
                    <div className="flex items-center">
                      {['Phase 1', 'Phase 2', 'Funded'].map((s, idx) => (
                        <div key={s} className="flex items-center flex-1 last:flex-none">
                          <div className="flex flex-col items-center gap-0.5">
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                              idx === 0 ? 'bg-accent-blue text-white' : 'bg-bg-surface border border-border-default text-ink-muted'
                            }`}>{idx === 0 ? '●' : '🔒'}</div>
                            <span className={`text-[9px] font-bold whitespace-nowrap ${idx === 0 ? 'text-accent-blue' : 'text-ink-muted'}`}>{s}</span>
                          </div>
                          {idx < 2 && <div className={`flex-1 h-px mx-1 ${idx === 0 ? 'bg-accent-blue/30' : 'bg-border-subtle'}`} />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* MT4/MT5 Credentials */}
                {acc.mt && (
                  <div className="pt-3 border-t border-border-subtle space-y-2">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Server size={10} className="text-accent-blue" />
                      <p className="text-[10px] uppercase tracking-widest text-ink-tertiary font-bold">{acc.mt.platform} Credentials</p>
                    </div>
                    <CredentialRow label="Broker"   value={acc.mt.broker} />
                    <CredentialRow label="Server"   value={acc.mt.server} mono />
                    <CredentialRow label="Login"    value={acc.mt.login}  mono />
                    <CredentialRow label="Password" value={acc.mt.password} mono />
                    <CredentialRow label="Investor Password" value={acc.mt.investorPass} mono />
                    <div className="flex gap-2 pt-1">
                      <a href="#" onClick={e => e.preventDefault()}
                        className="flex items-center gap-1 text-[10px] text-accent-blue hover:underline font-semibold">
                        <Download size={10} /> Download MT4
                      </a>
                      <span className="text-ink-muted">·</span>
                      <a href="#" onClick={e => e.preventDefault()}
                        className="flex items-center gap-1 text-[10px] text-accent-blue hover:underline font-semibold">
                        <Download size={10} /> Download MT5
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA */}
      <div className="px-6 pb-5 pt-2">
        {isFunded ? (
          <button onClick={() => setActiveNav('payouts')}
            className="w-full py-2.5 rounded-xl bg-risk-safe text-bg-base text-xs font-bold tracking-wide hover:brightness-110 transition-all flex items-center justify-center gap-2">
            <DollarSign size={13} /> Request Payout
          </button>
        ) : (
          <button onClick={() => setExpanded(true)}
            className="w-full py-2.5 rounded-xl bg-accent-blue/10 border border-accent-blue/30 text-accent-blue text-xs font-bold tracking-wide hover:bg-accent-blue/15 transition-all flex items-center justify-center gap-2">
            <TrendingUp size={13} /> View Challenge Details
          </button>
        )}
      </div>
    </motion.div>
  )
}

/* ─── MyAccounts page ────────────────────────────────────────── */
export function MyAccounts({ setActiveNav }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="p-7 max-w-5xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-ink-primary">My Accounts</h1>
          <p className="text-sm text-ink-tertiary mt-0.5">Manage all your RiskGuard accounts in one place.</p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-gradient text-white text-xs font-bold shadow-glow-sm hover:brightness-110 transition-all">
          <Plus size={13} /> New Challenge
        </button>
      </motion.div>

      {/* Summary strip */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }}
        className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Capital',    value: '$158,800', color: '#4F7BFF' },
          { label: 'Combined P&L',     value: '+$8,800',  color: '#10B981' },
          { label: 'Active Accounts',  value: '2',        color: '#8B5CF6' },
        ].map(s => (
          <div key={s.label} className="bg-bg-elevated border border-border-subtle rounded-2xl px-5 py-4">
            <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-1">{s.label}</p>
            <p className="text-xl font-black tabular-nums" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </motion.div>

      {/* Cards */}
      <div className="grid lg:grid-cols-2 gap-5">
        {ACCOUNTS.map((acc, i) => (
          <AccountCard key={acc.id} acc={acc} i={i + 1} setActiveNav={setActiveNav} />
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && <NewChallengeModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </div>
  )
}
