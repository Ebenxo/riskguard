import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, ArrowRight, Sun, Moon, ArrowLeft, CheckCircle2, Mail } from 'lucide-react'
import { RiskGuardMark } from '../components/ui/Logo'
import { useAuth }  from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const INPUT =
  'w-full bg-bg-elevated border border-border-default rounded-xl px-4 py-3 text-sm ' +
  'text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-accent-blue ' +
  'focus:ring-1 focus:ring-accent-blue/30 transition-colors duration-200'

/* ─── Forgot Password Panel ──────────────────────────────────── */
function ForgotPassword({ onBack }) {
  const [resetEmail, setResetEmail] = useState('')
  const [sent, setSent]             = useState(false)
  const [loading, setLoading]       = useState(false)

  const handleSend = (e) => {
    e.preventDefault()
    if (!resetEmail.trim()) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 900)
  }

  return (
    <motion.div
      key="forgot"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.3 }}
    >
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center gap-2 mb-5">
              <button onClick={onBack}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bg-surface text-ink-tertiary hover:text-ink-primary transition-colors">
                <ArrowLeft size={15} />
              </button>
              <div>
                <h2 className="text-base font-black text-ink-primary">Reset your password</h2>
                <p className="text-xs text-ink-tertiary">We'll email you a reset link.</p>
              </div>
            </div>
            <form onSubmit={handleSend} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink-tertiary mb-1.5 uppercase tracking-wide">Email address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" />
                  <input type="email" placeholder="you@example.com" value={resetEmail}
                    onChange={e => setResetEmail(e.target.value)}
                    className={INPUT + ' pl-10'} autoComplete="email" />
                </div>
              </div>
              <motion.button type="submit" disabled={loading || !resetEmail.trim()}
                whileHover={{ scale: loading ? 1 : 1.01 }} whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full py-3 rounded-xl bg-accent-gradient text-white text-sm font-bold tracking-wide flex items-center justify-center gap-2 hover:brightness-110 transition-all disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? (
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                ) : (<>Send reset link <ArrowRight size={14} /></>)}
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.div key="sent" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-full bg-risk-safe/12 flex items-center justify-center mx-auto">
              <CheckCircle2 size={26} className="text-risk-safe" />
            </div>
            <div>
              <p className="text-sm font-black text-ink-primary">Check your inbox</p>
              <p className="text-xs text-ink-tertiary mt-1 leading-relaxed">
                We sent a reset link to <span className="font-semibold text-ink-secondary">{resetEmail}</span>. It expires in 15 minutes.
              </p>
            </div>
            <button onClick={onBack}
              className="text-xs text-accent-blue hover:underline font-semibold">
              ← Back to sign in
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── Login page ─────────────────────────────────────────────── */
export function Login() {
  const navigate          = useNavigate()
  const { login }         = useAuth()
  const { theme, toggle } = useTheme()

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')
  const [showForgot, setShowForgot] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) { setError('Please fill in all fields.'); return }
    setLoading(true)
    setTimeout(() => { login(email.trim()); navigate('/dashboard') }, 700)
  }

  return (
    <div className="min-h-screen bg-bg-base flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-blue/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-violet/6 rounded-full blur-3xl pointer-events-none" />

      <button onClick={toggle} aria-label="Toggle theme"
        className="fixed top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg text-ink-tertiary hover:text-ink-primary hover:bg-bg-surface border border-border-subtle transition-all">
        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
      </button>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }} className="w-full max-w-[400px]">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8 gap-3">
          <Link to="/">
            <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <RiskGuardMark size={48} />
            </motion.div>
          </Link>
          <div className="text-center">
            <p className="text-xs font-bold text-ink-tertiary uppercase tracking-widest mb-1">RiskGuard Capital</p>
            <AnimatePresence mode="wait">
              <motion.h1 key={showForgot ? 'forgot' : 'login'}
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                className="text-xl font-black text-ink-primary">
                {showForgot ? 'Forgot password?' : 'Sign in to your account'}
              </motion.h1>
            </AnimatePresence>
          </div>
        </div>

        {/* Card */}
        <div className="bg-bg-elevated border border-border-default rounded-2xl p-7 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent rounded-t-2xl pointer-events-none" />

          <AnimatePresence mode="wait">
            {showForgot ? (
              <ForgotPassword onBack={() => setShowForgot(false)} />
            ) : (
              <motion.div key="login-form"
                initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.3 }}>
                <form onSubmit={submit} className="space-y-4">
                  {error && (
                    <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-risk-danger bg-risk-danger/8 border border-risk-danger/20 rounded-lg px-3 py-2">
                      {error}
                    </motion.p>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-ink-tertiary mb-1.5 uppercase tracking-wide">Email address</label>
                    <input type="email" autoComplete="email" placeholder="you@example.com"
                      value={email} onChange={e => setEmail(e.target.value)} className={INPUT} />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-semibold text-ink-tertiary uppercase tracking-wide">Password</label>
                      <button type="button" onClick={() => setShowForgot(true)}
                        className="text-xs text-accent-blue hover:underline font-semibold">
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <input type={showPass ? 'text' : 'password'} autoComplete="current-password"
                        placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)}
                        className={INPUT + ' pr-11'} />
                      <button type="button" onClick={() => setShowPass(v => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink-tertiary transition-colors"
                        aria-label={showPass ? 'Hide password' : 'Show password'}>
                        {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  <motion.button type="submit" disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.01 }} whileTap={{ scale: loading ? 1 : 0.98 }}
                    className="w-full py-3 rounded-xl bg-accent-gradient text-white text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-glow-sm hover:brightness-110 active:brightness-95 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed mt-2">
                    {loading ? (
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                    ) : (<>Sign In <ArrowRight size={15} /></>)}
                  </motion.button>
                </form>

                <div className="mt-5 text-center text-xs text-ink-tertiary">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-accent-blue hover:underline font-semibold">
                    Start your challenge →
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-6 text-[10px] text-ink-muted">
          {['14,000+ traders', '24h payouts', 'Secure & encrypted'].map(t => (
            <span key={t} className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-risk-safe" />{t}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
