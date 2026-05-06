import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DollarSign, Clock, CheckCircle2, ChevronDown, Landmark, Wallet, AlertCircle, Zap } from 'lucide-react'
import { useCurrency } from '../../context/CurrencyContext'

const HISTORY = [
  { id: 'PO-0041', amount: 6678,  date: 'Apr 24, 2026', method: 'Nigerian Bank Transfer (Naira)', status: 'pending', eta: '1–3 business days' },
  { id: 'PO-0038', amount: 4230,  date: 'Apr 3, 2026',  method: 'Crypto (USDT TRC20)',            status: 'paid',    paidDate: 'Apr 4, 2026'   },
  { id: 'PO-0031', amount: 2940,  date: 'Mar 15, 2026', method: 'Nigerian Bank Transfer (Naira)', status: 'paid',    paidDate: 'Mar 18, 2026'  },
]

const METHODS = [
  { id: 'naira',  label: 'Nigerian Bank Transfer (Naira)', icon: Landmark, fee: 'Free',        eta: '1–3 business days' },
  { id: 'crypto', label: 'Crypto (USDT TRC20)',            icon: Wallet,   fee: 'Network fee', eta: '< 24 hours'        },
  { id: 'opay',   label: 'OPay / PalmPay',                 icon: Zap,      fee: 'Free',        eta: 'Instant (24/7)'    },
]

const AVAILABLE = 6678
const TOTAL_WITHDRAWN = 4230 + 2940

function StatusBadge({ status }) {
  if (status === 'pending') return (
    <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-risk-warning/12 text-risk-warning">
      <Clock size={9} /> Pending
    </span>
  )
  return (
    <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-risk-safe/12 text-risk-safe">
      <CheckCircle2 size={9} /> Paid
    </span>
  )
}

export function Payouts() {
  const { fmt, currency } = useCurrency()
  const [method,  setMethod] = useState('naira')
  const [amount,  setAmount] = useState(AVAILABLE.toString())
  const [step,    setStep]   = useState('form') // 'form' | 'confirm' | 'done'

  const parsedAmount = parseFloat(amount) || 0
  const isValid = parsedAmount > 0 && parsedAmount <= AVAILABLE

  const handleRequest = () => {
    if (step === 'form')    return setStep('confirm')
    if (step === 'confirm') return setStep('done')
  }

  const selectedMethod = METHODS.find(m => m.id === method)

  return (
    <div className="p-7 max-w-5xl space-y-6">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-black text-ink-primary">Payouts</h1>
        <p className="text-sm text-ink-tertiary mt-0.5">Request withdrawals and track your payout history.</p>
      </motion.div>

      <div className="grid lg:grid-cols-5 gap-6">

        {/* Request panel */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }}
          className="lg:col-span-2 space-y-4">

          {/* Balance cards */}
          <div className="bg-bg-elevated border border-border-subtle rounded-2xl overflow-hidden">
            <div className="relative px-6 py-5 border-b border-border-subtle"
              style={{ background: 'linear-gradient(135deg,#0f1824,#161e2a)' }}>
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent" />
              <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-1">Available to Withdraw</p>
              <p className="text-3xl font-black text-risk-safe tabular-nums">{fmt(AVAILABLE)}</p>
              {currency === 'NGN' && (
                <p className="text-[10px] text-ink-tertiary mt-0.5">≈ ₦{(AVAILABLE * 1620).toLocaleString()}</p>
              )}
              <p className="text-[10px] text-ink-tertiary mt-1">90% profit split · $100K account</p>
            </div>
            <div className="grid grid-cols-2 divide-x divide-border-subtle">
              <div className="px-5 py-3">
                <p className="text-[10px] text-ink-tertiary mb-0.5">Total Withdrawn</p>
                <p className="text-base font-black text-ink-primary tabular-nums">{fmt(TOTAL_WITHDRAWN)}</p>
              </div>
              <div className="px-5 py-3">
                <p className="text-[10px] text-ink-tertiary mb-0.5">Payouts Made</p>
                <p className="text-base font-black text-ink-primary tabular-nums">{HISTORY.filter(p => p.status === 'paid').length}</p>
              </div>
            </div>
          </div>

          {/* Request form */}
          <AnimatePresence mode="wait">
            {step === 'done' ? (
              <motion.div key="done"
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                className="bg-bg-elevated border border-risk-safe/30 rounded-2xl p-6 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-risk-safe/12 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={28} className="text-risk-safe" />
                </div>
                <h3 className="text-lg font-black text-ink-primary">Request Submitted!</h3>
                <p className="text-sm text-ink-tertiary">
                  Your payout of <span className="text-risk-safe font-bold">{fmt(parsedAmount)}</span> via {selectedMethod?.label} is being processed.
                </p>
                {method === 'naira' && (
                  <p className="text-[10px] text-ink-tertiary">Funds will be sent directly to your Nigerian bank account in Naira at prevailing rate.</p>
                )}
                <button onClick={() => { setStep('form'); setAmount(AVAILABLE.toString()) }}
                  className="text-xs text-accent-blue hover:underline font-semibold">Make another request</button>
              </motion.div>
            ) : (
              <motion.div key="form"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="bg-bg-elevated border border-border-subtle rounded-2xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-ink-primary">Request Payout</h3>

                {/* Amount input */}
                <div>
                  <label className="text-[10px] font-bold text-ink-tertiary uppercase tracking-wide block mb-1.5">Amount (USD)</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-ink-secondary">$</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      max={AVAILABLE}
                      min={100}
                      className="w-full bg-bg-base border border-border-default rounded-xl pl-8 pr-4 py-3 text-sm font-bold text-ink-primary focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 transition-colors"
                    />
                  </div>
                  {currency === 'NGN' && parsedAmount > 0 && parsedAmount <= AVAILABLE && (
                    <p className="text-[10px] text-ink-tertiary mt-1">≈ ₦{(parsedAmount * 1620).toLocaleString()} at today's rate</p>
                  )}
                  <div className="flex gap-2 mt-1.5">
                    {[0.25, 0.5, 0.75, 1].map(f => (
                      <button key={f} onClick={() => setAmount(Math.floor(AVAILABLE * f).toString())}
                        className="flex-1 py-1 rounded-lg text-[10px] font-bold bg-bg-surface hover:bg-border-default text-ink-tertiary hover:text-ink-primary transition-colors">
                        {f === 1 ? 'Max' : `${f * 100}%`}
                      </button>
                    ))}
                  </div>
                  {parsedAmount > AVAILABLE && (
                    <p className="text-[10px] text-risk-danger mt-1 flex items-center gap-1">
                      <AlertCircle size={9} /> Exceeds available balance
                    </p>
                  )}
                </div>

                {/* Method selector */}
                <div>
                  <label className="text-[10px] font-bold text-ink-tertiary uppercase tracking-wide block mb-1.5">Payout Method</label>
                  <div className="space-y-2">
                    {METHODS.map(m => {
                      const Icon = m.icon
                      const active = method === m.id
                      return (
                        <button key={m.id} onClick={() => setMethod(m.id)}
                          className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
                            active ? 'border-accent-blue bg-accent-blue/6' : 'border-border-default hover:border-border-strong bg-bg-base'
                          }`}>
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${active ? 'bg-accent-blue text-white' : 'bg-bg-surface text-ink-tertiary'}`}>
                            <Icon size={14} />
                          </div>
                          <div className="text-left flex-1">
                            <p className="text-xs font-bold text-ink-primary">{m.label}</p>
                            <p className="text-[10px] text-ink-tertiary">{m.eta} · {m.fee}</p>
                          </div>
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${active ? 'border-accent-blue' : 'border-border-strong'}`}>
                            {active && <div className="w-2 h-2 rounded-full bg-accent-blue" />}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {step === 'confirm' && (
                  <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    className="bg-risk-warning/8 border border-risk-warning/25 rounded-xl px-4 py-3 text-xs text-risk-warning">
                    <p className="font-bold mb-0.5">Confirm your request</p>
                    <p className="opacity-80">
                      Withdraw <span className="font-bold">{fmt(parsedAmount)}</span> via <span className="font-bold">{selectedMethod?.label}</span>. This action cannot be undone.
                    </p>
                  </motion.div>
                )}

                <button
                  onClick={handleRequest}
                  disabled={!isValid}
                  className="w-full py-3 rounded-xl bg-risk-safe text-bg-base text-sm font-bold tracking-wide hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {step === 'confirm' ? '✓ Confirm & Submit' : `Request ${parsedAmount > 0 ? fmt(parsedAmount) : '—'}`}
                </button>

                {step === 'confirm' && (
                  <button onClick={() => setStep('form')} className="w-full text-xs text-ink-tertiary hover:text-ink-primary transition-colors">
                    Cancel
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* History */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-3">
          <div className="bg-bg-elevated border border-border-subtle rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-border-subtle flex items-center justify-between">
              <h3 className="text-sm font-bold text-ink-primary">Payout History</h3>
              <span className="text-[10px] text-ink-tertiary">{HISTORY.length} total</span>
            </div>

            <div className="divide-y divide-border-subtle">
              {HISTORY.map((p, i) => (
                <motion.div key={p.id}
                  initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.12 + i * 0.08 }}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-bg-surface/40 transition-colors">

                  {/* Icon */}
                  <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    p.status === 'pending' ? 'bg-risk-warning/12' : 'bg-risk-safe/12'
                  }`}>
                    {p.status === 'pending'
                      ? <Clock size={16} className="text-risk-warning" />
                      : <CheckCircle2 size={16} className="text-risk-safe" />
                    }
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-black text-ink-primary tabular-nums">{fmt(p.amount)}</p>
                      <StatusBadge status={p.status} />
                    </div>
                    <p className="text-[11px] text-ink-secondary mt-0.5">{p.method}</p>
                    <p className="text-[10px] text-ink-tertiary">
                      Requested {p.date}
                      {p.status === 'paid' && ` · Paid ${p.paidDate}`}
                      {p.status === 'pending' && ` · ETA ${p.eta}`}
                    </p>
                  </div>

                  {/* ID */}
                  <span className="text-[10px] text-ink-muted font-mono shrink-0">{p.id}</span>
                </motion.div>
              ))}
            </div>

            {/* Total row */}
            <div className="px-6 py-4 bg-bg-surface/50 border-t border-border-subtle flex items-center justify-between">
              <span className="text-xs text-ink-tertiary font-semibold">Total paid out (lifetime)</span>
              <span className="text-sm font-black text-risk-safe tabular-nums">{fmt(TOTAL_WITHDRAWN)}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
