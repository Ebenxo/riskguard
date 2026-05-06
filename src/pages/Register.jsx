import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Check, ArrowRight, Sun, Moon } from 'lucide-react'
import { RiskGuardMark } from '../components/ui/Logo'
import { useAuth }  from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const INPUT =
  'w-full bg-bg-elevated border border-border-default rounded-xl px-4 py-3 text-sm ' +
  'text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-accent-blue ' +
  'focus:ring-1 focus:ring-accent-blue/30 transition-colors duration-200'

const TIERS = [
  { size: '$25K',  fee: '$179',  color: '#64748B' },
  { size: '$50K',  fee: '$299',  color: '#4F7BFF' },
  { size: '$100K', fee: '$499',  color: '#8B5CF6', popular: true },
  { size: '$200K', fee: '$799',  color: '#10B981' },
]

export function Register() {
  const navigate          = useNavigate()
  const { register }      = useAuth()
  const { theme, toggle } = useTheme()

  const [name,      setName]      = useState('')
  const [email,     setEmail]     = useState('')
  const [password,  setPassword]  = useState('')
  const [showPass,  setShowPass]  = useState(false)
  const [tier,      setTier]      = useState('$100K')
  const [agreed,    setAgreed]    = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!name.trim())         { setError('Please enter your full name.');       return }
    if (!email.trim())        { setError('Please enter your email address.');   return }
    if (password.length < 8)  { setError('Password must be at least 8 characters.'); return }
    if (!agreed)              { setError('Please accept the terms to continue.'); return }
    setLoading(true)
    setTimeout(() => {
      register(name.trim(), email.trim())
      navigate('/dashboard')
    }, 800)
  }

  return (
    <div className="min-h-screen bg-bg-base flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent-violet/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-accent-blue/6 rounded-full blur-3xl pointer-events-none" />

      {/* Theme toggle */}
      <button
        onClick={toggle}
        aria-label="Toggle theme"
        className="fixed top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg text-ink-tertiary hover:text-ink-primary hover:bg-bg-surface border border-border-subtle transition-all"
      >
        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0  }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[440px]"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8 gap-3">
          <Link to="/">
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <RiskGuardMark size={48} />
            </motion.div>
          </Link>
          <div className="text-center">
            <p className="text-xs font-bold text-ink-tertiary uppercase tracking-widest mb-1">RiskGuard Capital</p>
            <h1 className="text-xl font-black text-ink-primary">Create your account</h1>
            <p className="text-sm text-ink-secondary mt-1">Start your challenge today</p>
          </div>
        </div>

        {/* Card */}
        <div className="bg-bg-elevated border border-border-default rounded-2xl p-7 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-violet/40 to-transparent" />

          <form onSubmit={submit} className="space-y-4">
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0  }}
                className="text-xs text-risk-danger bg-risk-danger/8 border border-risk-danger/20 rounded-lg px-3 py-2"
              >
                {error}
              </motion.p>
            )}

            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-ink-tertiary mb-1.5 uppercase tracking-wide">Full Name</label>
              <input type="text" autoComplete="name" placeholder="Alex Johnson"
                value={name} onChange={e => setName(e.target.value)} className={INPUT} />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-ink-tertiary mb-1.5 uppercase tracking-wide">Email Address</label>
              <input type="email" autoComplete="email" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)} className={INPUT} />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-ink-tertiary mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  autoComplete="new-password"
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className={INPUT + ' pr-11'}
                />
                <button type="button" onClick={() => setShowPass(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-tertiary transition-colors"
                  aria-label={showPass ? 'Hide' : 'Show'}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Tier selector */}
            <div>
              <label className="block text-xs font-semibold text-ink-tertiary mb-2 uppercase tracking-wide">
                I'm interested in
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {TIERS.map(t => (
                  <button
                    key={t.size}
                    type="button"
                    onClick={() => setTier(t.size)}
                    className={`relative py-2.5 rounded-xl text-xs font-bold border transition-all duration-200 ${
                      tier === t.size
                        ? 'border-transparent text-white'
                        : 'border-border-default text-ink-tertiary hover:border-border-strong hover:text-ink-secondary bg-bg-surface'
                    }`}
                    style={tier === t.size ? { background: `linear-gradient(135deg, ${t.color}cc, ${t.color})` } : {}}
                  >
                    {t.popular && tier !== t.size && (
                      <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-[8px] font-bold bg-accent-blue text-white rounded-full px-1.5 py-0.5 whitespace-nowrap">
                        Popular
                      </span>
                    )}
                    <div>{t.size}</div>
                    <div className={`text-[9px] font-normal mt-0.5 ${tier === t.size ? 'opacity-80' : 'text-ink-muted'}`}>
                      {t.fee}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer">
              <button
                type="button"
                onClick={() => setAgreed(v => !v)}
                className={`shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-all mt-0.5 ${
                  agreed
                    ? 'bg-accent-blue border-accent-blue'
                    : 'border-border-default bg-bg-surface hover:border-border-strong'
                }`}
              >
                {agreed && <Check size={10} className="text-white" strokeWidth={3} />}
              </button>
              <span className="text-xs text-ink-secondary leading-relaxed">
                I agree to the{' '}
                <a href="#" className="text-accent-blue hover:underline">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-accent-blue hover:underline">Privacy Policy</a>
              </span>
            </label>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.01 }}
              whileTap={{   scale: loading ? 1 : 0.98 }}
              className="w-full py-3 rounded-xl bg-accent-gradient text-white text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-glow-sm hover:brightness-110 active:brightness-95 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
              ) : (
                <>Create Account <ArrowRight size={15} /></>
              )}
            </motion.button>
          </form>

          <p className="mt-5 text-center text-xs text-ink-tertiary">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-blue hover:underline font-semibold">Sign in</Link>
          </p>
        </div>

        {/* Trust strip */}
        <div className="mt-6 flex items-center justify-center gap-6 text-[10px] text-ink-muted">
          {['No monthly fees', '24h first payout', '90% profit split'].map(t => (
            <span key={t} className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-risk-safe" />
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
