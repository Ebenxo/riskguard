import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trophy, TrendingUp, Star, Award, ChevronDown } from 'lucide-react'
import { useCurrency } from '../../context/CurrencyContext'

// ─── Data ──────────────────────────────────────────────────────────────────

const PODIUM = [
  { rank: 1, name: 'A. Kowalski', flag: '🇵🇱', country: 'Poland',  accountSize: 200000, profitPct: 22.4, profit: 44800, winRate: 81, trades: 64, daysActive: 28 },
  { rank: 2, name: 'C. Adeyemi',  flag: '🇳🇬', country: 'Nigeria', accountSize: 200000, profitPct: 21.3, profit: 42600, winRate: 79, trades: 58, daysActive: 30 },
  { rank: 3, name: 'D. Nwosu',    flag: '🇳🇬', country: 'Nigeria', accountSize: 100000, profitPct: 19.7, profit: 19700, winRate: 76, trades: 48, daysActive: 30 },
]

const TABLE_TRADERS = [
  { rank: 4,  name: 'F. Martinez',   flag: '🇧🇷', country: 'Brazil',       accountSize: 200000, profitPct: 17.3, profit: 34600, winRate: 74, trades: 55, daysActive: 29 },
  { rank: 5,  name: 'T. Ogundimu',   flag: '🇳🇬', country: 'Nigeria',      accountSize: 100000, profitPct: 15.8, profit: 15800, winRate: 77, trades: 44, daysActive: 28 },
  { rank: 6,  name: 'H. Lindqvist',  flag: '🇸🇪', country: 'Sweden',       accountSize: 100000, profitPct: 15.2, profit: 15200, winRate: 78, trades: 42, daysActive: 30 },
  { rank: 7,  name: 'R. Tanaka',     flag: '🇯🇵', country: 'Japan',        accountSize: 200000, profitPct: 13.9, profit: 27800, winRate: 70, trades: 50, daysActive: 28 },
  { rank: 8,  name: 'C. Beaumont',   flag: '🇫🇷', country: 'France',       accountSize: 50000,  profitPct: 12.6, profit: 6300,  winRate: 67, trades: 30, daysActive: 26 },
  { rank: 9,  name: 'B. Adeleke',    flag: '🇳🇬', country: 'Nigeria',      accountSize: 200000, profitPct: 11.2, profit: 22400, winRate: 64, trades: 44, daysActive: 28 },
  { rank: 10, name: 'K. Petrov',     flag: '🇧🇬', country: 'Bulgaria',     accountSize: 100000, profitPct: 11.8, profit: 11800, winRate: 65, trades: 34, daysActive: 30 },
  { rank: 11, name: 'M. Osei',       flag: '🇬🇭', country: 'Ghana',        accountSize: 50000,  profitPct: 10.4, profit: 5200,  winRate: 62, trades: 28, daysActive: 22 },
  { rank: 12, name: 'A. Patel',      flag: '🇮🇳', country: 'India',        accountSize: 100000, profitPct: 10.1, profit: 10100, winRate: 61, trades: 33, daysActive: 24 },
  { rank: 13, name: 'E. Okonkwo',    flag: '🇳🇬', country: 'Nigeria',      accountSize: 100000, profitPct: 9.7,  profit: 9700,  winRate: 68, trades: 38, daysActive: 25 },
  { rank: 14, name: 'T. Yamamoto',   flag: '🇯🇵', country: 'Japan',        accountSize: 50000,  profitPct: 9.3,  profit: 4650,  winRate: 60, trades: 25, daysActive: 23 },
  { rank: 15, name: 'V. Ivanova',    flag: '🇷🇺', country: 'Russia',       accountSize: 100000, profitPct: 8.9,  profit: 8900,  winRate: 62, trades: 31, daysActive: 21 },
  { rank: 16, name: 'L. Ferreira',   flag: '🇵🇹', country: 'Portugal',     accountSize: 25000,  profitPct: 8.6,  profit: 2150,  winRate: 61, trades: 18, daysActive: 20 },
  { rank: 17, name: 'P. Novak',      flag: '🇨🇿', country: 'Czech Rep.',   accountSize: 50000,  profitPct: 8.4,  profit: 4200,  winRate: 61, trades: 27, daysActive: 25 },
  { rank: 18, name: 'G. Abara',      flag: '🇳🇬', country: 'Nigeria',      accountSize: 100000, profitPct: 8.1,  profit: 8100,  winRate: 60, trades: 24, daysActive: 22 },
  { rank: 19, name: 'N. Castillo',   flag: '🇲🇽', country: 'Mexico',       accountSize: 50000,  profitPct: 7.9,  profit: 3950,  winRate: 59, trades: 20, daysActive: 18 },
  { rank: 20, name: 'W. Balogun',    flag: '🇳🇬', country: 'Nigeria',      accountSize: 25000,  profitPct: 7.7,  profit: 1925,  winRate: 60, trades: 19, daysActive: 17 },
]

const CURRENT_USER = {
  rank: 112,
  name: 'E. Okafor',
  flag: '🇳🇬',
  country: 'Nigeria',
  accountSize: 100000,
  profitPct: 7.42,
  profit: 7420,
  winRate: 72,
  trades: 25,
  daysActive: 23,
}

const FILTER_TABS = ['This Month', 'All Time', 'My Country']
const ACCOUNT_SIZES = ['All', '$25K', '$50K', '$100K', '$200K']

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getFilteredTraders(activeFilter, accountSize) {
  const allTraders = TABLE_TRADERS

  const byCountry = activeFilter === 'My Country'
    ? allTraders.filter((t) => t.country === CURRENT_USER.country)
    : allTraders

  if (accountSize === 'All') return byCountry

  const sizeMap = { '$25K': 25000, '$50K': 50000, '$100K': 100000, '$200K': 200000 }
  const target = sizeMap[accountSize]
  return byCountry.filter((t) => t.accountSize === target)
}

// ─── Podium Card ────────────────────────────────────────────────────────────

const PODIUM_STYLES = {
  1: {
    wrapper: 'bg-yellow-500/10 border border-yellow-500/30 shadow-[0_0_24px_rgba(234,179,8,0.12)]',
    badge: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40',
    crownColor: 'text-yellow-400',
    label: 'text-yellow-400',
    order: 'order-2',
    scale: 'scale-105 z-10',
  },
  2: {
    wrapper: 'bg-slate-400/10 border border-slate-400/30',
    badge: 'bg-slate-400/20 text-slate-300 border border-slate-400/40',
    crownColor: 'text-slate-300',
    label: 'text-slate-300',
    order: 'order-1',
    scale: '',
  },
  3: {
    wrapper: 'bg-amber-600/10 border border-amber-600/30',
    badge: 'bg-amber-700/20 text-amber-500 border border-amber-600/40',
    crownColor: 'text-amber-500',
    label: 'text-amber-500',
    order: 'order-3',
    scale: '',
  },
}

function PodiumCard({ trader, fmt }) {
  const s = PODIUM_STYLES[trader.rank]
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: trader.rank * 0.1 }}
      className={`${s.order} ${s.scale} flex-1 rounded-2xl p-5 ${s.wrapper} flex flex-col gap-3`}
    >
      {/* Crown + rank */}
      <div className="flex items-center justify-between">
        <span className={`text-2xl leading-none ${s.crownColor}`}>
          {trader.rank === 1 ? '👑' : trader.rank === 2 ? '🥈' : '🥉'}
        </span>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${s.badge}`}>
          #{trader.rank}
        </span>
      </div>

      {/* Name + country */}
      <div>
        <p className="font-semibold text-sm text-white">{trader.name}</p>
        <p className="text-xs text-text-muted mt-0.5">{trader.flag} {trader.country}</p>
      </div>

      {/* Account size */}
      <p className="text-xs text-text-muted">Account: <span className="text-white font-medium">{fmt(trader.accountSize)}</span></p>

      {/* Profit */}
      <div className="mt-auto pt-2 border-t border-white/10">
        <p className={`text-lg font-bold ${s.label}`}>+{trader.profitPct}%</p>
        <p className="text-xs text-text-muted">{fmt(trader.profit)} profit</p>
        <p className="text-xs text-text-muted mt-1">{trader.winRate}% WR · {trader.trades} trades</p>
      </div>
    </motion.div>
  )
}

// ─── Table Row ───────────────────────────────────────────────────────────────

function TraderRow({ trader, fmt, isCurrentUser }) {
  const rowBase = isCurrentUser
    ? 'border border-accent-blue/30 bg-accent-blue/5 rounded-lg'
    : 'border-b border-white/5 hover:bg-white/[0.03] transition-colors'

  return (
    <tr className={rowBase}>
      <td className="py-3 px-3 text-center">
        <span className={`text-sm font-bold ${isCurrentUser ? 'text-accent-blue' : 'text-text-muted'}`}>
          #{trader.rank}
        </span>
      </td>
      <td className="py-3 px-3">
        <div className="flex flex-col">
          <span className={`text-sm font-medium ${isCurrentUser ? 'text-accent-blue' : 'text-white'}`}>
            {trader.name}
            {isCurrentUser && <span className="ml-2 text-xs bg-accent-blue/20 text-accent-blue px-1.5 py-0.5 rounded-full">You</span>}
          </span>
        </div>
      </td>
      <td className="py-3 px-3 text-sm text-text-muted">
        {trader.flag} {trader.country}
      </td>
      <td className="py-3 px-3 text-sm text-text-muted text-right">
        {fmt(trader.accountSize)}
      </td>
      <td className="py-3 px-3 text-sm font-semibold text-emerald-400 text-right">
        +{trader.profitPct}%
      </td>
      <td className="py-3 px-3 text-sm text-emerald-400 text-right">
        {fmt(trader.profit)}
      </td>
      <td className="py-3 px-3 text-sm text-text-muted text-right">
        {trader.winRate}%
      </td>
      <td className="py-3 px-3 text-sm text-text-muted text-right">
        {trader.trades}
      </td>
      <td className="py-3 px-3 text-sm text-text-muted text-right">
        {trader.daysActive}d
      </td>
    </tr>
  )
}

// ─── Component ───────────────────────────────────────────────────────────────

export function Leaderboard() {
  const { fmt } = useCurrency()
  const [activeFilter, setActiveFilter] = useState('This Month')
  const [accountSize, setAccountSize] = useState('All')

  const visibleTraders = getFilteredTraders(activeFilter, accountSize)

  return (
    <div className="space-y-8 pb-10">

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400" />
            Trader Leaderboard
          </h1>
          <p className="text-sm text-text-muted mt-1">See how you rank among funded traders globally.</p>
        </div>
        <div className="flex items-center gap-2 bg-accent-blue/10 border border-accent-blue/30 rounded-xl px-4 py-2 self-start">
          <Star className="w-4 h-4 text-accent-blue flex-shrink-0" />
          <span className="text-sm font-semibold text-accent-blue whitespace-nowrap">Your Rank: #112 of 14,382</span>
        </div>
      </motion.div>

      {/* ── Filters ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        {/* Tab group */}
        <div className="flex gap-1 bg-surface-card rounded-xl p-1 border border-white/10 w-fit">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeFilter === tab
                  ? 'bg-accent-blue text-white shadow-sm'
                  : 'text-text-muted hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Account size dropdown */}
        <div className="relative">
          <select
            value={accountSize}
            onChange={(e) => setAccountSize(e.target.value)}
            className="appearance-none bg-surface-card border border-white/10 rounded-xl pl-4 pr-9 py-2 text-sm text-white focus:outline-none focus:border-accent-blue/50 cursor-pointer"
          >
            {ACCOUNT_SIZES.map((s) => (
              <option key={s} value={s}>{s === 'All' ? 'All Sizes' : s}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
        </div>
      </motion.div>

      {/* ── Top 3 Podium ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex gap-4 items-end"
      >
        {PODIUM.map((trader) => (
          <PodiumCard key={trader.rank} trader={trader} fmt={fmt} />
        ))}
      </motion.div>

      {/* ── Table ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-surface-card border border-white/10 rounded-2xl overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02]">
                <th className="py-3 px-3 text-xs font-semibold text-text-muted uppercase tracking-wider text-center">Rank</th>
                <th className="py-3 px-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Trader</th>
                <th className="py-3 px-3 text-xs font-semibold text-text-muted uppercase tracking-wider">Country</th>
                <th className="py-3 px-3 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Account</th>
                <th className="py-3 px-3 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Profit %</th>
                <th className="py-3 px-3 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Profit ($)</th>
                <th className="py-3 px-3 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Win Rate</th>
                <th className="py-3 px-3 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Trades</th>
                <th className="py-3 px-3 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Days Active</th>
              </tr>
            </thead>
            <tbody>
              {visibleTraders.length > 0 ? (
                visibleTraders.map((trader) => (
                  <TraderRow key={trader.rank} trader={trader} fmt={fmt} isCurrentUser={false} />
                ))
              ) : (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-sm text-text-muted">
                    No traders match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Separator + current user pinned row */}
        <div className="px-4 py-2 border-t border-white/10 flex items-center gap-3">
          <div className="flex-1 border-t border-dashed border-white/20" />
          <span className="text-xs text-text-muted px-2">···</span>
          <div className="flex-1 border-t border-dashed border-white/20" />
        </div>
        <div className="overflow-x-auto px-2 pb-3">
          <table className="w-full text-left">
            <tbody>
              <TraderRow trader={CURRENT_USER} fmt={fmt} isCurrentUser={true} />
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* ── Personal Stats Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-surface-card border border-white/10 rounded-2xl p-6"
      >
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-5 h-5 text-accent-blue" />
          <h2 className="text-base font-semibold text-white">Your Performance Summary</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {/* Current rank */}
          <div className="bg-white/[0.04] rounded-xl p-4">
            <p className="text-xs text-text-muted mb-1">Current Rank</p>
            <p className="text-2xl font-bold text-white">#112</p>
            <p className="text-xs text-emerald-400 mt-1 flex items-center gap-0.5">
              ▲ +12 since last week
            </p>
          </div>

          {/* Percentile */}
          <div className="bg-white/[0.04] rounded-xl p-4">
            <p className="text-xs text-text-muted mb-1">Percentile</p>
            <p className="text-2xl font-bold text-accent-blue">Top 0.8%</p>
            <p className="text-xs text-text-muted mt-1">of all funded traders</p>
          </div>

          {/* Best rank */}
          <div className="bg-white/[0.04] rounded-xl p-4">
            <p className="text-xs text-text-muted mb-1">Best Rank Ever</p>
            <p className="text-2xl font-bold text-yellow-400">#89</p>
            <p className="text-xs text-text-muted mt-1">achieved Apr 22</p>
          </div>

          {/* Profit */}
          <div className="bg-white/[0.04] rounded-xl p-4">
            <p className="text-xs text-text-muted mb-1">Month Profit</p>
            <p className="text-2xl font-bold text-emerald-400">+7.42%</p>
            <p className="text-xs text-text-muted mt-1">{fmt(7420)} earned</p>
          </div>
        </div>

        {/* Badges */}
        <div>
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Badges Earned</p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Consistent Trader', icon: '🏅', color: 'bg-accent-blue/10 border-accent-blue/30 text-accent-blue' },
              { label: 'Zero Drawdown Day', icon: '🛡️', color: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' },
              { label: 'Week 1 Funded',      icon: '🚀', color: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400' },
            ].map((badge) => (
              <div
                key={badge.label}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${badge.color}`}
              >
                <span>{badge.icon}</span>
                {badge.label}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

    </div>
  )
}
