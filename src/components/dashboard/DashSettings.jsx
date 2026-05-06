import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Bell, Shield, Eye, EyeOff, Check, ChevronRight,
  Landmark, Wallet, Smartphone, X, ArrowRight, Copy, CheckCircle2,
} from 'lucide-react'
import { useAuth }  from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

/* ─── Reusable section wrapper ───────────────────────────────── */
function Section({ title, children, delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay }}
      className="bg-bg-elevated border border-border-subtle rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-border-subtle">
        <h2 className="text-sm font-bold text-ink-primary">{title}</h2>
      </div>
      <div className="divide-y divide-border-subtle">{children}</div>
    </motion.div>
  )
}

function Row({ label, sub, children }) {
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-4">
      <div>
        <p className="text-sm font-medium text-ink-primary">{label}</p>
        {sub && <p className="text-[11px] text-ink-tertiary mt-0.5">{sub}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  )
}

function Toggle({ on, onToggle }) {
  return (
    <button onClick={onToggle} aria-pressed={on}
      style={{ height: '22px', width: '40px' }}
      className={`relative rounded-full transition-colors duration-200 ${on ? 'bg-accent-blue' : 'bg-bg-surface border border-border-default'}`}>
      <motion.div layout
        className="absolute top-0.5 left-0.5 rounded-full bg-white shadow-sm"
        style={{ width: '18px', height: '18px' }}
        animate={{ x: on ? 18 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
      />
    </button>
  )
}

/* ─── Avatar Color Picker ────────────────────────────────────── */
const AVATAR_COLORS = [
  { id: 'blue',   from: '#4F7BFF', to: '#6B8FFF' },
  { id: 'violet', from: '#8B5CF6', to: '#A78BFA' },
  { id: 'green',  from: '#10B981', to: '#34D399' },
  { id: 'orange', from: '#F59E0B', to: '#FBBF24' },
  { id: 'pink',   from: '#EC4899', to: '#F472B6' },
  { id: 'teal',   from: '#14B8A6', to: '#2DD4BF' },
]

function AvatarPicker({ initials, selectedColor, onSelect, onClose }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 12 }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          className="pointer-events-auto w-72 bg-bg-elevated border border-border-default rounded-2xl overflow-hidden shadow-2xl">
          <div className="h-px bg-gradient-to-r from-transparent via-accent-violet/50 to-transparent" />
          <div className="flex items-center justify-between px-5 py-4 border-b border-border-subtle">
            <h3 className="text-sm font-bold text-ink-primary">Choose avatar color</h3>
            <button onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-bg-surface text-ink-tertiary hover:text-ink-primary transition-colors">
              <X size={14} />
            </button>
          </div>
          <div className="p-5 space-y-4">
            {/* Preview */}
            <div className="flex justify-center">
              <motion.div layout
                className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-black text-white shadow-lg"
                style={{ background: `linear-gradient(135deg, ${selectedColor.from}, ${selectedColor.to})` }}>
                {initials}
              </motion.div>
            </div>
            {/* Color swatches */}
            <div className="grid grid-cols-3 gap-2.5">
              {AVATAR_COLORS.map(c => (
                <button key={c.id} onClick={() => onSelect(c)}
                  className={`relative h-12 rounded-xl transition-all ${selectedColor.id === c.id ? 'ring-2 ring-offset-2 ring-offset-bg-elevated ring-accent-blue scale-105' : 'hover:scale-103'}`}
                  style={{ background: `linear-gradient(135deg, ${c.from}, ${c.to})` }}>
                  {selectedColor.id === c.id && (
                    <Check size={16} className="absolute inset-0 m-auto text-white" strokeWidth={3} />
                  )}
                </button>
              ))}
            </div>
            <button onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-accent-gradient text-white text-xs font-bold hover:brightness-110 transition-all">
              Save
            </button>
          </div>
        </motion.div>
      </div>
    </>
  )
}

/* ─── Add Payout Method Modal ────────────────────────────────── */
const METHOD_TYPES = [
  { id: 'bank',   label: 'Bank Wire',      icon: Landmark,  fields: ['Bank name', 'Account number', 'Routing number', 'Account holder'] },
  { id: 'crypto', label: 'Crypto (USDT)',  icon: Wallet,    fields: ['Network (TRC20/ERC20)', 'Wallet address'] },
]

function AddMethodModal({ onClose, onAdd }) {
  const [type,    setType]    = useState(null)
  const [values,  setValues]  = useState({})
  const [saved,   setSaved]   = useState(false)

  const selectedType = METHOD_TYPES.find(m => m.id === type)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => { onAdd(type, values); onClose() }, 900)
  }

  const allFilled = selectedType?.fields.every(f => values[f]?.trim())

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 16 }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          className="pointer-events-auto w-full max-w-md bg-bg-elevated border border-border-default rounded-2xl overflow-hidden shadow-2xl">
          <div className="h-px bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent" />
          <div className="flex items-center justify-between px-6 py-5 border-b border-border-subtle">
            <div>
              <h2 className="text-base font-black text-ink-primary">Add Payout Method</h2>
              <p className="text-xs text-ink-tertiary mt-0.5">
                {!type ? 'Select the type of payout method' : `Enter your ${selectedType?.label} details`}
              </p>
            </div>
            <button onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bg-surface text-ink-tertiary hover:text-ink-primary transition-colors">
              <X size={15} />
            </button>
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">

              {/* Step 1 — Pick type */}
              {!type && (
                <motion.div key="pick" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}
                  className="space-y-3">
                  {METHOD_TYPES.map(m => {
                    const Icon = m.icon
                    return (
                      <button key={m.id} onClick={() => setType(m.id)}
                        className="w-full flex items-center gap-4 p-4 rounded-xl border border-border-default hover:border-accent-blue hover:bg-accent-blue/4 transition-all group text-left">
                        <div className="w-10 h-10 rounded-xl bg-bg-surface flex items-center justify-center group-hover:bg-accent-blue/10 transition-colors">
                          <Icon size={18} className="text-ink-secondary group-hover:text-accent-blue transition-colors" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-ink-primary">{m.label}</p>
                          <p className="text-[11px] text-ink-tertiary">{m.fields.join(' · ')}</p>
                        </div>
                        <ChevronRight size={14} className="text-ink-muted group-hover:text-accent-blue transition-colors" />
                      </button>
                    )
                  })}
                  <div className="flex items-start gap-2.5 text-[10px] text-ink-muted bg-bg-surface/60 rounded-xl px-4 py-3 mt-2">
                    <Shield size={11} className="text-accent-blue shrink-0 mt-0.5" />
                    <span>All payment details are encrypted end-to-end. Changing them triggers a 24-hour security review.</span>
                  </div>
                </motion.div>
              )}

              {/* Step 2 — Fill fields */}
              {type && !saved && (
                <motion.div key="fields" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}
                  className="space-y-4">
                  {selectedType?.fields.map(f => (
                    <div key={f}>
                      <label className="text-[10px] font-bold text-ink-tertiary uppercase tracking-wide block mb-1.5">{f}</label>
                      <input type="text" placeholder={`Enter ${f.toLowerCase()}`}
                        value={values[f] || ''}
                        onChange={e => setValues(prev => ({ ...prev, [f]: e.target.value }))}
                        className="w-full bg-bg-base border border-border-default rounded-xl px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 transition-colors" />
                    </div>
                  ))}
                  <div className="flex gap-2 pt-1">
                    <button onClick={() => { setType(null); setValues({}) }}
                      className="flex-1 py-3 rounded-xl border border-border-default text-ink-tertiary text-sm font-semibold hover:bg-bg-surface transition-colors">
                      Back
                    </button>
                    <button onClick={handleSave} disabled={!allFilled}
                      className="flex-1 py-3 rounded-xl bg-accent-gradient text-white text-sm font-bold hover:brightness-110 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                      Save Method <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3 — Saved */}
              {saved && (
                <motion.div key="saved" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-risk-safe/12 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={26} className="text-risk-safe" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-ink-primary">Method added!</p>
                    <p className="text-xs text-ink-tertiary mt-1">Your {selectedType?.label} details are saved and pending verification.</p>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </>
  )
}

/* ─── Saved / copy toast ─────────────────────────────────────── */
function Toast({ message }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-bg-elevated border border-border-default rounded-xl px-5 py-3 shadow-xl text-sm font-semibold text-ink-primary flex items-center gap-2.5 z-50">
      <CheckCircle2 size={15} className="text-risk-safe" /> {message}
    </motion.div>
  )
}

/* ─── Payout methods list ────────────────────────────────────── */
const INITIAL_METHODS = [
  { id: 'bank',   label: 'Bank Wire',     detail: '••••  ••••  2847', icon: Landmark,   verified: true  },
  { id: 'crypto', label: 'USDT (TRC20)',  detail: 'TGh8…kQ4F',        icon: Wallet,     verified: true  },
]

/* ─── DashSettings page ──────────────────────────────────────── */
export function DashSettings() {
  const { user } = useAuth()
  const { theme, toggle } = useTheme()

  const [name,       setName]       = useState(user?.name  ?? '')
  const [email,      setEmail]      = useState(user?.email ?? '')
  const [showPass,   setShowPass]   = useState(false)
  const [toast,      setToast]      = useState('')

  const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0])
  const [showAvatarPicker, setShowAvatarPicker] = useState(false)
  const [showAddMethod,    setShowAddMethod]    = useState(false)
  const [methods, setMethods] = useState(INITIAL_METHODS)

  const [notifs, setNotifs] = useState({
    payoutStatus:  true,
    ruleAlerts:    true,
    dailySummary:  false,
    newsUpdates:   false,
    smsAlerts:     false,
  })

  const initials = (name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2200)
  }

  const handleSave = () => showToast('Profile saved!')

  const handleAddMethod = (type, values) => {
    const typeInfo = METHOD_TYPES.find(m => m.id === type)
    const firstValue = Object.values(values)[Object.values(values).length - 1] || ''
    const detail = firstValue.length > 8 ? firstValue.slice(0, 4) + '…' + firstValue.slice(-4) : firstValue
    setMethods(prev => [...prev, {
      id: `${type}-${Date.now()}`,
      label: typeInfo?.label ?? type,
      detail,
      icon: type === 'bank' ? Landmark : Wallet,
      verified: false,
    }])
    showToast('Payout method added!')
  }

  return (
    <div className="p-7 max-w-3xl space-y-6">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-black text-ink-primary">Settings</h1>
        <p className="text-sm text-ink-tertiary mt-0.5">Manage your profile, notifications, and payout preferences.</p>
      </motion.div>

      {/* Profile */}
      <Section title="Profile" delay={0.05}>
        <div className="px-6 py-5 space-y-4">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <button onClick={() => setShowAvatarPicker(true)}
              className="relative group shrink-0">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-black text-white shadow-lg transition-transform group-hover:scale-105"
                style={{ background: `linear-gradient(135deg, ${avatarColor.from}, ${avatarColor.to})` }}>
                {initials}
              </div>
              <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="text-white text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">Edit</span>
              </div>
            </button>
            <div>
              <p className="text-sm font-bold text-ink-primary">{name || 'Trader'}</p>
              <p className="text-xs text-ink-tertiary">{email}</p>
              <button onClick={() => setShowAvatarPicker(true)}
                className="text-[11px] text-accent-blue hover:underline mt-1 font-semibold">
                Change avatar color
              </button>
            </div>
          </div>

          {/* Fields */}
          {[
            { label: 'Full Name',     value: name,  set: setName,  type: 'text',  autoComplete: 'name'  },
            { label: 'Email Address', value: email, set: setEmail, type: 'email', autoComplete: 'email' },
          ].map(f => (
            <div key={f.label}>
              <label className="text-[10px] font-bold text-ink-tertiary uppercase tracking-wide block mb-1.5">{f.label}</label>
              <input type={f.type} autoComplete={f.autoComplete} value={f.value}
                onChange={e => f.set(e.target.value)}
                className="w-full bg-bg-base border border-border-default rounded-xl px-4 py-2.5 text-sm text-ink-primary focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 transition-colors" />
            </div>
          ))}

          {/* Password */}
          <div>
            <label className="text-[10px] font-bold text-ink-tertiary uppercase tracking-wide block mb-1.5">New Password</label>
            <div className="relative">
              <input type={showPass ? 'text' : 'password'} placeholder="Leave blank to keep current"
                autoComplete="new-password"
                className="w-full bg-bg-base border border-border-default rounded-xl px-4 py-2.5 pr-11 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 transition-colors" />
              <button type="button" onClick={() => setShowPass(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-tertiary">
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent-gradient text-white text-xs font-bold hover:brightness-110 transition-all">
            <Check size={13} /> Save Changes
          </button>
        </div>
      </Section>

      {/* Notifications */}
      <Section title="Notifications" delay={0.1}>
        {[
          { key: 'payoutStatus', label: 'Payout status updates',   sub: 'Get notified when payouts are processed or need attention' },
          { key: 'ruleAlerts',   label: 'Risk rule alerts',         sub: 'Instant alerts when approaching daily loss or drawdown limits' },
          { key: 'dailySummary', label: 'Daily account summary',    sub: 'End-of-day P&L summary via email' },
          { key: 'newsUpdates',  label: 'News & platform updates',  sub: 'Product announcements and trading insights' },
          { key: 'smsAlerts',    label: 'SMS alerts (risk only)',    sub: 'Text message for critical risk breaches' },
        ].map(n => (
          <Row key={n.key} label={n.label} sub={n.sub}>
            <Toggle on={notifs[n.key]} onToggle={() => setNotifs(prev => ({ ...prev, [n.key]: !prev[n.key] }))} />
          </Row>
        ))}
      </Section>

      {/* Appearance */}
      <Section title="Appearance" delay={0.15}>
        <Row label="Dark mode" sub="Switch between dark and light themes">
          <Toggle on={theme === 'dark'} onToggle={toggle} />
        </Row>
      </Section>

      {/* Payout Methods */}
      <Section title="Payout Methods" delay={0.2}>
        <div className="px-6 py-4 space-y-2">
          <AnimatePresence>
            {methods.map((m, i) => {
              const Icon = m.icon
              return (
                <motion.div key={m.id}
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 p-3 rounded-xl border border-border-default hover:border-border-strong transition-colors group">
                  <div className="w-9 h-9 rounded-lg bg-bg-surface flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-ink-secondary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-ink-primary">{m.label}</p>
                    <p className="text-[11px] text-ink-tertiary font-mono">{m.detail}</p>
                  </div>
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    m.verified ? 'bg-risk-safe/12 text-risk-safe' : 'bg-risk-warning/12 text-risk-warning'
                  }`}>{m.verified ? 'Verified' : 'Pending'}</span>
                  <ChevronRight size={14} className="text-ink-muted" />
                </motion.div>
              )
            })}
          </AnimatePresence>

          <button onClick={() => setShowAddMethod(true)}
            className="w-full py-2.5 rounded-xl border border-dashed border-border-default text-xs text-ink-tertiary hover:border-accent-blue hover:text-accent-blue transition-all font-semibold">
            + Add new payout method
          </button>
        </div>

        <div className="px-6 pb-4">
          <div className="flex items-start gap-2.5 text-[10px] text-ink-muted bg-bg-surface/60 rounded-xl px-4 py-3">
            <Shield size={11} className="text-accent-blue shrink-0 mt-0.5" />
            <span>Payout methods are encrypted and verified. Changing them requires identity confirmation and a 24-hour security hold.</span>
          </div>
        </div>
      </Section>

      {/* Danger zone */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.25 }}
        className="bg-bg-elevated border border-risk-danger/20 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-risk-danger/20">
          <h2 className="text-sm font-bold text-risk-danger">Danger Zone</h2>
        </div>
        <div className="px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-ink-primary">Close account</p>
            <p className="text-[11px] text-ink-tertiary">Permanently close your RiskGuard account. This cannot be undone.</p>
          </div>
          <button className="px-4 py-2 rounded-xl border border-risk-danger/40 text-risk-danger text-xs font-bold hover:bg-risk-danger/8 transition-all shrink-0">
            Request closure
          </button>
        </div>
      </motion.div>

      {/* Modals */}
      <AnimatePresence>
        {showAvatarPicker && (
          <AvatarPicker initials={initials} selectedColor={avatarColor}
            onSelect={setAvatarColor} onClose={() => setShowAvatarPicker(false)} />
        )}
        {showAddMethod && (
          <AddMethodModal onClose={() => setShowAddMethod(false)} onAdd={handleAddMethod} />
        )}
        {toast && <Toast message={toast} />}
      </AnimatePresence>
    </div>
  )
}
