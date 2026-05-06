import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Briefcase, TrendingUp, DollarSign,
  BookOpen, Settings, LogOut, Sun, Moon, ArrowUpRight,
  ArrowDownRight, Clock, CheckCircle2, AlertCircle,
  ChevronRight, ExternalLink, Bell, X,
  ShieldCheck, Zap, Gift, Users,
  BarChart2, Trophy, ShoppingBag,
} from 'lucide-react'
import { RiskGuardMark } from '../components/ui/Logo'
import { useAuth }     from '../context/AuthContext'
import { useTheme }    from '../context/ThemeContext'
import { useCurrency } from '../context/CurrencyContext'
import { MyAccounts }      from '../components/dashboard/MyAccounts'
import { TradeJournal }    from '../components/dashboard/TradeJournal'
import { Payouts }         from '../components/dashboard/Payouts'
import { TradingRules }    from '../components/dashboard/TradingRules'
import { DashSettings }    from '../components/dashboard/DashSettings'
import { KYC }             from '../components/dashboard/KYC'
import { Referral }        from '../components/dashboard/Referral'
import { Analytics }       from '../components/dashboard/Analytics'
import { Leaderboard }     from '../components/dashboard/Leaderboard'
import { ChallengeStore }  from '../components/dashboard/ChallengeStore'
import { SupportButton }   from '../components/ui/SupportButton'

/* ─── Mock data ─────────────────────────────────────────────────────────── */
const ACCOUNT = {
  id: 'RG-29471', size: '$100,000', phase: 'Funded',
  balance: 107420, startDate: 'Mar 12, 2025',
}

// Raw USD values — Overview formats them via useCurrency.fmt()
const STATS_RAW = [
  { label: "Today's P&L",  usd: 840,  pct: '+0.84%',        up: true,  color: '#10B981' },
  { label: 'Total Profit', usd: 7420, pct: '+7.42%',        up: true,  color: '#10B981' },
  { label: 'Withdrawable', usd: 6678, pct: '90% split',     up: null,  color: '#4F7BFF' },
  { label: 'Profit Split', usd: null, pct: 'After 3 payouts', up: null, color: '#8B5CF6', fixed: '90%' },
]

const HEALTH = [
  { label: 'Daily Loss',     used: 0.42, limit: 5,  pct: 8,  color: '#10B981', status: 'safe' },
  { label: 'Total Drawdown', used: 2.42, limit: 10, pct: 24, color: '#4F7BFF', status: 'safe' },
]

const TRADES = [
  { pair: 'XAUUSD', dir: 'Short', entry: '2,312.50', exit: '2,298.10', pnl: +840, time: '1h ago',  lots: '0.50' },
  { pair: 'EURUSD', dir: 'Long',  entry: '1.0842',   exit: '1.0891',   pnl: +420, time: '2h ago',  lots: '1.00' },
  { pair: 'NAS100', dir: 'Long',  entry: '17,840',   exit: '17,920',   pnl: +580, time: '4h ago',  lots: '0.25' },
  { pair: 'GBPUSD', dir: 'Short', entry: '1.2640',   exit: '1.2659',   pnl: -180, time: '7h ago',  lots: '1.00' },
  { pair: 'EURUSD', dir: 'Long',  entry: '1.0820',   exit: '1.0855',   pnl: +350, time: '1d ago',  lots: '0.75' },
  { pair: 'USDJPY', dir: 'Short', entry: '154.20',   exit: '153.80',   pnl: +240, time: '1d ago',  lots: '0.50' },
]

const PAYOUTS = [
  { amount: 6678, date: 'Apr 24, 2026', status: 'pending', method: 'Nigerian Bank Transfer (Naira)' },
  { amount: 4230, date: 'Apr 3, 2026',  status: 'paid',    method: 'Crypto (USDT TRC20)'            },
  { amount: 2940, date: 'Mar 15, 2026', status: 'paid',    method: 'Nigerian Bank Transfer (Naira)' },
]

const NOTIFICATIONS = [
  { id: 1, icon: DollarSign,  color: '#10B981', title: 'Payout Processed',     body: '$2,160 sent via Crypto (USDT) — funds arriving within 24h.',     time: '2d ago',  read: false },
  { id: 2, icon: AlertCircle, color: '#F59E0B', title: 'Risk Alert',            body: 'Daily loss reached 60% of your 5% limit. Trade carefully today.',  time: '3d ago',  read: false },
  { id: 3, icon: ShieldCheck, color: '#4F7BFF', title: 'Rule Update',           body: 'Weekend holding is now fully permitted on all account types.',      time: '1w ago',  read: true  },
  { id: 4, icon: Zap,         color: '#8B5CF6', title: 'Challenge Passed!',     body: 'Your Phase 1 challenge is complete. Verification phase started.',   time: '3w ago',  read: true  },
  { id: 5, icon: Gift,        color: '#10B981', title: 'Funded Account Active', body: 'Welcome to RiskGuard funded. Your $100K account is now live.',      time: '1mo ago', read: true  },
]

const NAV_ITEMS = [
  { id: 'overview',    label: 'Overview',      icon: LayoutDashboard },
  { id: 'accounts',   label: 'My Accounts',   icon: Briefcase       },
  { id: 'trades',     label: 'Trade Journal', icon: TrendingUp      },
  { id: 'analytics',  label: 'Analytics',     icon: BarChart2       },
  { id: 'leaderboard',label: 'Leaderboard',   icon: Trophy          },
  { id: 'payouts',    label: 'Payouts',       icon: DollarSign      },
  { id: 'rules',      label: 'Trading Rules', icon: BookOpen        },
  { id: 'kyc',        label: 'KYC',           icon: ShieldCheck     },
  { id: 'referral',   label: 'Referral',      icon: Users           },
  { id: 'store',      label: 'Get Funded',    icon: ShoppingBag     },
  { id: 'settings',   label: 'Settings',      icon: Settings        },
]

/* ─── Currency Switcher ─────────────────────────────────────────────────── */
function CurrencySwitcher() {
  const { currencyCode, setCurrencyCode, CURRENCIES } = useCurrency()
  const codes = Object.keys(CURRENCIES)

  return (
    <div className="mx-3 mb-3 flex rounded-xl overflow-hidden border border-border-subtle bg-bg-surface text-[10px] font-bold">
      {codes.map(code => (
        <button
          key={code}
          onClick={() => setCurrencyCode(code)}
          className={`flex-1 py-1.5 transition-colors duration-150 ${
            currencyCode === code
              ? 'bg-accent-blue text-white'
              : 'text-ink-tertiary hover:text-ink-primary hover:bg-bg-elevated'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )
}

/* ─── Notification Panel ─────────────────────────────────────────────────── */
function NotificationPanel({ onClose }) {
  const [notifs, setNotifs] = useState(NOTIFICATIONS)
  const unreadCount = notifs.filter(n => !n.read).length

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })))
  const markRead = (id) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/30 z-40"
        onClick={onClose}
      />
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="fixed right-0 top-0 h-full w-80 bg-bg-elevated border-l border-border-default shadow-2xl z-50 flex flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border-subtle">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-ink-primary">Notifications</h2>
            {unreadCount > 0 && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-accent-blue text-white">
                {unreadCount}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-[10px] text-accent-blue hover:underline font-semibold">
                Mark all read
              </button>
            )}
            <button onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-bg-surface text-ink-tertiary hover:text-ink-primary transition-colors">
              <X size={14} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-border-subtle">
          {notifs.map((n, i) => {
            const Icon = n.icon
            return (
              <motion.button key={n.id} onClick={() => markRead(n.id)}
                initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25, delay: i * 0.05 }}
                className={`w-full flex items-start gap-3 px-5 py-4 text-left hover:bg-bg-surface/60 transition-colors ${
                  !n.read ? 'bg-accent-blue/4' : ''
                }`}>
                <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-0.5"
                  style={{ background: `${n.color}18` }}>
                  <Icon size={14} style={{ color: n.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-xs font-bold ${!n.read ? 'text-ink-primary' : 'text-ink-secondary'}`}>
                      {n.title}
                    </p>
                    {!n.read && <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-accent-blue" />}
                  </div>
                  <p className="text-[11px] text-ink-tertiary mt-0.5 leading-relaxed">{n.body}</p>
                  <p className="text-[10px] text-ink-muted mt-1">{n.time}</p>
                </div>
              </motion.button>
            )
          })}
        </div>

        <div className="px-5 py-4 border-t border-border-subtle">
          <button className="w-full text-xs text-ink-tertiary hover:text-ink-primary font-semibold transition-colors">
            View all activity →
          </button>
        </div>
      </motion.div>
    </>
  )
}

/* ─── Sidebar ────────────────────────────────────────────────────────────── */
function Sidebar({ active, setActive, user, onLogout }) {
  const { theme, toggle } = useTheme()
  const initials = (user?.name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  return (
    <aside className="w-60 shrink-0 flex flex-col h-screen bg-bg-elevated border-r border-border-subtle sticky top-0">
      <div className="px-5 py-5 border-b border-border-subtle">
        <RiskGuardMark size={30} />
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id
          const isStore  = id === 'store'
          return (
            <button key={id} onClick={() => setActive(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 text-left ${
                isActive
                  ? 'bg-accent-blue/12 text-accent-blue border border-accent-blue/20'
                  : isStore
                    ? 'text-ink-primary bg-accent-gradient/10 border border-accent-blue/15 hover:border-accent-blue/30'
                    : 'text-ink-secondary hover:text-ink-primary hover:bg-bg-surface'
              }`}>
              <Icon size={16} className={isActive || isStore ? 'text-accent-blue' : ''} />
              {label}
              {isActive && <ChevronRight size={13} className="ml-auto text-accent-blue/60" />}
            </button>
          )
        })}
      </nav>

      {/* Account status pill */}
      <div className="mx-3 mb-2 rounded-xl bg-risk-safe/8 border border-risk-safe/20 p-3">
        <div className="flex items-center gap-2 mb-1">
          <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-risk-safe" />
          <span className="text-[10px] font-bold text-risk-safe uppercase tracking-wider">Funded — Live</span>
        </div>
        <p className="text-xs text-ink-secondary font-medium">{ACCOUNT.size} Account</p>
        <p className="text-[10px] text-ink-tertiary mt-0.5">ID: #{ACCOUNT.id}</p>
      </div>

      {/* Currency switcher */}
      <CurrencySwitcher />

      <div className="px-3 pb-4 border-t border-border-subtle pt-3 space-y-1">
        <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-bg-surface transition-colors">
          <div className="w-7 h-7 rounded-full bg-accent-gradient flex items-center justify-center text-[10px] font-bold text-white shrink-0">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-ink-primary truncate">{user?.name ?? 'Trader'}</p>
            <p className="text-[10px] text-ink-tertiary truncate">{user?.email}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button onClick={toggle} aria-label="Toggle theme"
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs text-ink-tertiary hover:text-ink-primary hover:bg-bg-surface transition-colors">
            {theme === 'dark' ? <><Sun size={13} /> Light</> : <><Moon size={13} /> Dark</>}
          </button>
          <button onClick={onLogout}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs text-ink-tertiary hover:text-risk-danger hover:bg-risk-danger/8 transition-colors">
            <LogOut size={13} /> Sign out
          </button>
        </div>
      </div>
    </aside>
  )
}

/* ─── Overview ───────────────────────────────────────────────────────────── */
function Overview({ user, setActiveNav, onOpenNotif }) {
  const { fmt, fmtSigned, currency } = useCurrency()
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const unread = NOTIFICATIONS.filter(n => !n.read).length

  const balanceDisplay = fmt(ACCOUNT.balance, { decimals: 2 })

  return (
    <div className="p-7 space-y-6 max-w-6xl">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-black text-ink-primary">
            {greeting}, {user?.name?.split(' ')[0] ?? 'Trader'} ðŸ‘‹
          </h1>
          <p className="text-sm text-ink-tertiary mt-0.5">Here's your account summary for today.</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onOpenNotif}
            className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-bg-surface border border-border-subtle text-ink-tertiary hover:text-ink-primary hover:border-border-default transition-colors">
            <Bell size={16} />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent-blue text-white text-[9px] font-bold flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
          <button onClick={() => setActiveNav('store')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-bg-surface border border-border-subtle text-ink-secondary text-xs font-bold hover:border-accent-blue/40 hover:text-accent-blue transition-all">
            <ShoppingBag size={13} /> Get Funded
          </button>
          <button onClick={() => setActiveNav('payouts')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-gradient text-white text-xs font-bold shadow-glow-sm hover:brightness-110 transition-all">
            <DollarSign size={13} /> Request Payout
          </button>
        </div>
      </motion.div>

      {/* Balance card */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.05 }}
        className="relative rounded-2xl overflow-hidden border border-border-default"
        style={{ background: 'linear-gradient(135deg, #0f1824 0%, #161e2a 100%)' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/8 via-transparent to-accent-violet/8 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent" />
        <div className="relative px-7 py-6 flex flex-wrap items-center gap-8">
          <div>
            <p className="text-[10px] text-white/50 uppercase tracking-widest mb-1">
              Account Balance ({currency.code})
            </p>
            <p className="text-4xl font-black text-white tabular-nums tracking-tight">
              {balanceDisplay}
            </p>
            <p className="text-xs text-white/40 mt-1">{ACCOUNT.size} Funded Â· Started {ACCOUNT.startDate}</p>
          </div>
          <div className="flex flex-col items-end gap-2 ml-auto">
            <div className="h-5 px-3 rounded-full bg-risk-safe/15 border border-risk-safe/30 flex items-center gap-1.5">
              <motion.div animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-risk-safe" />
              <span className="text-[10px] font-bold text-risk-safe uppercase tracking-wider">Funded</span>
            </div>
            <button onClick={() => setActiveNav('analytics')}
              className="flex items-center gap-1.5 text-[10px] text-white/40 hover:text-accent-blue transition-colors">
              <BarChart2 size={11} /> View Analytics →
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS_RAW.map((s, i) => {
          const displayVal = s.fixed
            ? s.fixed
            : s.usd != null
              ? (s.up ? '+' : '') + fmt(s.usd)
              : '—'
          return (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
              className="bg-bg-elevated border border-border-subtle rounded-2xl p-4 hover:border-border-default transition-colors duration-200">
              <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-2">{s.label}</p>
              <p className="text-xl font-black tabular-nums" style={{ color: s.color }}>{displayVal}</p>
              <div className="flex items-center gap-1 mt-1">
                {s.up !== null && (s.up
                  ? <ArrowUpRight size={11} className="text-risk-safe" />
                  : <ArrowDownRight size={11} className="text-risk-danger" />
                )}
                <p className="text-[10px] text-ink-tertiary">{s.pct}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Health bars */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.32 }}
        className="bg-bg-elevated border border-border-subtle rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-ink-primary">Account Health</h2>
          <button onClick={() => setActiveNav('rules')}
            className="text-[10px] text-ink-tertiary hover:text-accent-blue transition-colors font-semibold">
            View Rules →
          </button>
        </div>
        <div className="space-y-4">
          {HEALTH.map((h, i) => (
            <div key={h.label}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-ink-secondary">{h.label}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider"
                    style={{ background: `${h.color}18`, color: h.color }}>{h.status}</span>
                </div>
                <span className="text-xs font-bold tabular-nums" style={{ color: h.color }}>
                  {h.used}% <span className="text-ink-muted font-normal">/ {h.limit}%</span>
                </span>
              </div>
              <div className="h-2 bg-bg-base rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full" style={{ background: h.color }}
                  initial={{ width: 0 }} animate={{ width: `${h.pct}%` }}
                  transition={{ duration: 0.9, delay: 0.5 + i * 0.15, ease: 'easeOut' }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick actions row */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.38 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Leaderboard', icon: Trophy,      nav: 'leaderboard', color: '#F59E0B' },
          { label: 'Analytics',   icon: BarChart2,   nav: 'analytics',   color: '#4F7BFF' },
          { label: 'Referral',    icon: Gift,        nav: 'referral',    color: '#10B981' },
          { label: 'Get Funded',  icon: ShoppingBag, nav: 'store',       color: '#8B5CF6' },
        ].map(({ label, icon: Icon, nav, color }) => (
          <button key={nav} onClick={() => setActiveNav(nav)}
            className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-bg-elevated border border-border-subtle hover:border-border-default hover:scale-[1.02] transition-all text-left">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: `${color}18` }}>
              <Icon size={15} style={{ color }} />
            </div>
            <span className="text-xs font-semibold text-ink-secondary">{label}</span>
          </button>
        ))}
      </motion.div>

      {/* Trades + Payouts */}
      <div className="grid lg:grid-cols-5 gap-5">
        {/* Recent Trades */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.44 }}
          className="lg:col-span-3 bg-bg-elevated border border-border-subtle rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border-subtle">
            <h2 className="text-sm font-bold text-ink-primary">Recent Trades</h2>
            <button onClick={() => setActiveNav('trades')}
              className="text-[10px] text-accent-blue hover:underline flex items-center gap-1 font-semibold">
              View all <ExternalLink size={10} />
            </button>
          </div>
          <div className="divide-y divide-border-subtle">
            {TRADES.map((t, i) => (
              <div key={i} className="flex items-center gap-4 px-5 py-3 hover:bg-bg-surface/40 transition-colors">
                <div className="shrink-0">
                  <span className="text-xs font-black text-ink-primary">{t.pair}</span>
                  <span className={`ml-2 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide ${
                    t.dir === 'Long' ? 'bg-risk-safe/12 text-risk-safe' : 'bg-risk-danger/12 text-risk-danger'
                  }`}>{t.dir}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-ink-tertiary font-mono">{t.entry} → {t.exit}</p>
                </div>
                <span className="text-[10px] text-ink-muted shrink-0">{t.lots} lots</span>
                <span className={`text-sm font-black tabular-nums shrink-0 ${t.pnl >= 0 ? 'text-risk-safe' : 'text-risk-danger'}`}>
                  {fmtSigned(t.pnl)}
                </span>
                <span className="text-[10px] text-ink-muted shrink-0">{t.time}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Payout History */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.52 }}
          className="lg:col-span-2 bg-bg-elevated border border-border-subtle rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border-subtle">
            <h2 className="text-sm font-bold text-ink-primary">Payout History</h2>
            <button onClick={() => setActiveNav('payouts')}
              className="text-[10px] text-accent-blue hover:underline font-semibold">View all</button>
          </div>
          <div className="px-5 py-4 border-b border-border-subtle bg-bg-surface/40">
            <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-1">Total Withdrawn</p>
            <p className="text-2xl font-black text-risk-safe tabular-nums">
              {fmt(4230 + 2940)}
            </p>
          </div>
          <div className="divide-y divide-border-subtle">
            {PAYOUTS.map((p, i) => (
              <div key={i} className="flex items-start gap-3 px-5 py-3.5">
                <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5 ${
                  p.status === 'pending' ? 'bg-risk-warning/12' : 'bg-risk-safe/12'
                }`}>
                  {p.status === 'pending'
                    ? <Clock size={13} className="text-risk-warning" />
                    : <CheckCircle2 size={13} className="text-risk-safe" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-ink-primary tabular-nums">{fmt(p.amount)}</p>
                  <p className="text-[10px] text-ink-tertiary">{p.method}</p>
                  <p className="text-[10px] text-ink-muted">{p.date}</p>
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full shrink-0 ${
                  p.status === 'pending' ? 'bg-risk-warning/12 text-risk-warning' : 'bg-risk-safe/12 text-risk-safe'
                }`}>{p.status}</span>
              </div>
            ))}
          </div>
          <div className="px-5 py-4">
            <button onClick={() => setActiveNav('payouts')}
              className="w-full py-2.5 rounded-xl bg-risk-safe text-bg-base text-xs font-bold tracking-wide hover:brightness-110 transition-all">
              Request Payout →
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

/* ─── Dashboard root ─────────────────────────────────────────────────────── */
export function Dashboard() {
  const { user, logout } = useAuth()
  const navigate          = useNavigate()
  const [activeNav,   setActiveNav]   = useState('overview')
  const [showNotif,   setShowNotif]   = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/', { replace: true })
  }

  return (
    <div className="flex h-screen bg-bg-base overflow-hidden text-ink-primary">
      <Sidebar active={activeNav} setActive={setActiveNav} user={user} onLogout={handleLogout} />

      <main className="flex-1 overflow-y-auto">
        <AnimatePresence>
          <motion.div key={activeNav}
            initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }} className="min-h-full">
            {activeNav === 'overview'    && <Overview user={user} setActiveNav={setActiveNav} onOpenNotif={() => setShowNotif(true)} />}
            {activeNav === 'accounts'    && <MyAccounts setActiveNav={setActiveNav} />}
            {activeNav === 'trades'      && <TradeJournal />}
            {activeNav === 'analytics'   && <Analytics />}
            {activeNav === 'leaderboard' && <Leaderboard />}
            {activeNav === 'payouts'     && <Payouts />}
            {activeNav === 'rules'       && <TradingRules />}
            {activeNav === 'kyc'         && <KYC />}
            {activeNav === 'referral'    && <Referral />}
            {activeNav === 'store'       && <ChallengeStore />}
            {activeNav === 'settings'    && <DashSettings />}
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {showNotif && <NotificationPanel onClose={() => setShowNotif(false)} />}
      </AnimatePresence>

      <SupportButton />
    </div>
  )
}

