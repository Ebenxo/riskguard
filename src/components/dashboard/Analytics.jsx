import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, TrendingUp, TrendingDown, BarChart2, Award, Calendar } from 'lucide-react'
import { useCurrency } from '../../context/CurrencyContext'

// ─── Data ──────────────────────────────────────────────────────────────────

const EQUITY_POINTS = [
  100000, 100420, 100180, 100890, 101340, 101100, 101820, 102450,
  102180, 102940, 103200, 102860, 103480, 103920, 103600, 104100,
  103780, 104420, 104080, 104650, 104280, 104840, 103840,
]

const MONTHLY_PNL = [
  { month: "Nov '25", value: -320 },
  { month: "Dec '25", value: 1840 },
  { month: "Jan '26", value: 2100 },
  { month: "Feb '26", value: 1650 },
  { month: "Mar '26", value: 2980 },
  { month: "Apr '26", value: 3840 },
]

const TOP_PAIRS = [
  { pair: 'XAUUSD', pnl: 1840,  trades: 12, wr: 83 },
  { pair: 'EURUSD', pnl: 920,   trades: 8,  wr: 75 },
  { pair: 'NAS100', pnl: 680,   trades: 4,  wr: 50 },
  { pair: 'GBPUSD', pnl: -180,  trades: 3,  wr: 33 },
  { pair: 'GBPJPY', pnl: 580,   trades: 3,  wr: 67 },
]

const SESSIONS = [
  { name: 'London',   time: '08:00–17:00 GMT', trades: 11, pnl: 1640,  icon: '🇬🇧' },
  { name: 'New York', time: '13:00–22:00 GMT', trades: 8,  pnl: 1200,  icon: '🇺🇸' },
  { name: 'Asian',    time: '00:00–09:00 GMT', trades: 4,  pnl: 620,   icon: '🌏' },
  { name: 'Overlap',  time: '13:00–17:00 GMT', trades: 2,  pnl: 380,   icon: '⚡' },
]

const PERIODS = ['7D', '30D', '90D', 'All Time']

// ─── Equity Curve SVG ───────────────────────────────────────────────────────

function EquityCurve({ fmt }) {
  const W = 800
  const H = 220
  const PAD = { top: 24, right: 24, bottom: 32, left: 16 }

  const minVal = Math.min(...EQUITY_POINTS)
  const maxVal = Math.max(...EQUITY_POINTS)
  const range  = maxVal - minVal || 1

  const toX = (i) => PAD.left + (i / (EQUITY_POINTS.length - 1)) * (W - PAD.left - PAD.right)
  const toY = (v) => PAD.top + (1 - (v - minVal) / range) * (H - PAD.top - PAD.bottom)

  const points = EQUITY_POINTS.map((v, i) => `${toX(i)},${toY(v)}`).join(' ')

  // closed fill path
  const firstX = toX(0)
  const lastX  = toX(EQUITY_POINTS.length - 1)
  const baseY  = H - PAD.bottom
  const fillD  = `M${firstX},${baseY} L${firstX},${toY(EQUITY_POINTS[0])} ${EQUITY_POINTS.map((v, i) => `L${toX(i)},${toY(v)}`).join(' ')} L${lastX},${baseY} Z`

  // grid y lines
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((f) => ({
    y: PAD.top + (1 - f) * (H - PAD.top - PAD.bottom),
    label: fmt(minVal + f * range, { decimals: 0, compact: true }),
  }))

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" preserveAspectRatio="none" style={{ height: 220 }}>
      <defs>
        <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#22c55e" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* grid lines */}
      {gridLines.map((g, i) => (
        <g key={i}>
          <line
            x1={PAD.left} y1={g.y} x2={W - PAD.right} y2={g.y}
            stroke="#ffffff0f" strokeWidth="1" strokeDasharray="4 4"
          />
          <text x={PAD.left} y={g.y - 4} fill="#6b7280" fontSize="9" textAnchor="start">
            {g.label}
          </text>
        </g>
      ))}

      {/* fill */}
      <path d={fillD} fill="url(#equityFill)" />

      {/* line */}
      <polyline points={points} fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />

      {/* start dot + label */}
      <circle cx={toX(0)} cy={toY(EQUITY_POINTS[0])} r="4" fill="#6b7280" />
      <text x={toX(0) + 6} y={toY(EQUITY_POINTS[0]) + 4} fill="#6b7280" fontSize="10">
        {fmt(EQUITY_POINTS[0], { decimals: 0, compact: true })}
      </text>

      {/* end dot + label */}
      <circle cx={toX(EQUITY_POINTS.length - 1)} cy={toY(EQUITY_POINTS[EQUITY_POINTS.length - 1])} r="5" fill="#22c55e" />
      <text
        x={toX(EQUITY_POINTS.length - 1) - 6}
        y={toY(EQUITY_POINTS[EQUITY_POINTS.length - 1]) - 8}
        fill="#22c55e" fontSize="11" fontWeight="600" textAnchor="end"
      >
        {fmt(EQUITY_POINTS[EQUITY_POINTS.length - 1], { decimals: 0, compact: true })}
      </text>

      {/* day axis labels */}
      {[0, 5, 11, 17, 22].map((i) => (
        <text key={i} x={toX(i)} y={H - 6} fill="#4b5563" fontSize="9" textAnchor="middle">
          D{i + 1}
        </text>
      ))}
    </svg>
  )
}

// ─── Monthly Bar Chart ───────────────────────────────────────────────────────

function MonthlyBars({ fmt }) {
  const maxAbs = Math.max(...MONTHLY_PNL.map((m) => Math.abs(m.value)))
  const BAR_H  = 120

  return (
    <div className="flex items-end justify-between gap-3 px-2" style={{ height: BAR_H + 56 }}>
      {MONTHLY_PNL.map((m, i) => {
        const isPos   = m.value >= 0
        const pct     = Math.abs(m.value) / maxAbs
        const barH    = Math.max(pct * BAR_H, 4)
        const color   = isPos ? '#22c55e' : '#ef4444'
        const bgColor = isPos ? '#22c55e18' : '#ef444418'

        return (
          <motion.div
            key={m.month}
            className="flex flex-col items-center gap-1 flex-1"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07, duration: 0.4 }}
          >
            {/* value label */}
            <span className="text-xs font-semibold" style={{ color }}>
              {m.value >= 0 ? '+' : ''}{fmt(m.value, { decimals: 0 })}
            </span>

            {/* bar */}
            <div className="w-full flex items-end justify-center" style={{ height: BAR_H }}>
              <motion.div
                className="w-full rounded-t-lg relative overflow-hidden"
                style={{ height: barH, backgroundColor: bgColor, border: `1px solid ${color}40` }}
                initial={{ height: 0 }}
                animate={{ height: barH }}
                transition={{ delay: i * 0.07 + 0.1, duration: 0.5, ease: 'easeOut' }}
              >
                <div
                  className="absolute inset-x-0 top-0 h-1 rounded-t-lg"
                  style={{ backgroundColor: color }}
                />
              </motion.div>
            </div>

            {/* month label */}
            <span className="text-xs text-ink-tertiary font-medium">{m.month}</span>
          </motion.div>
        )
      })}
    </div>
  )
}

// ─── Win Rate Donut ──────────────────────────────────────────────────────────

function WinRateDonut() {
  const wins   = 18
  const total  = 25
  const wr     = (wins / total) * 100

  // SVG donut
  const R   = 42
  const CX  = 56
  const CY  = 56
  const SW  = 12
  const circ = 2 * Math.PI * R

  const winDash  = (wr / 100) * circ
  const lossDash = circ - winDash

  return (
    <svg width="112" height="112" viewBox="0 0 112 112">
      {/* track */}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#ffffff0d" strokeWidth={SW} />
      {/* loss arc */}
      <circle
        cx={CX} cy={CY} r={R} fill="none"
        stroke="#ef4444" strokeWidth={SW}
        strokeDasharray={`${lossDash} ${winDash}`}
        strokeDashoffset={0}
        strokeLinecap="round"
        transform={`rotate(-90 ${CX} ${CY})`}
        style={{ opacity: 0.6 }}
      />
      {/* win arc */}
      <circle
        cx={CX} cy={CY} r={R} fill="none"
        stroke="#22c55e" strokeWidth={SW}
        strokeDasharray={`${winDash} ${lossDash}`}
        strokeDashoffset={-lossDash}
        strokeLinecap="round"
        transform={`rotate(-90 ${CX} ${CY})`}
      />
      {/* center text */}
      <text x={CX} y={CY - 6} textAnchor="middle" fill="#f9fafb" fontSize="18" fontWeight="700">
        {wr.toFixed(0)}%
      </text>
      <text x={CX} y={CY + 10} textAnchor="middle" fill="#6b7280" fontSize="9">
        WIN RATE
      </text>
    </svg>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

export function Analytics() {
  const { fmt, fmtSigned } = useCurrency()
  const [period, setPeriod] = useState('30D')

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
  })

  const STATS = [
    {
      label: 'Net P&L',
      value: fmtSigned(3840.20),
      sub: 'vs previous period',
      positive: true,
      icon: TrendingUp,
      iconColor: 'text-risk-safe',
    },
    {
      label: 'Best Day',
      value: fmtSigned(1240.00),
      sub: 'Mar 14, 2025',
      positive: true,
      icon: Award,
      iconColor: 'text-risk-safe',
    },
    {
      label: 'Worst Day',
      value: fmtSigned(-380.00),
      sub: 'Mar 08, 2025',
      positive: false,
      icon: TrendingDown,
      iconColor: 'text-risk-danger',
    },
    {
      label: 'Avg Daily P&L',
      value: fmtSigned(167.00),
      sub: 'across 23 trading days',
      positive: true,
      icon: BarChart2,
      iconColor: 'text-accent-blue',
    },
  ]

  return (
    <div className="space-y-6 pb-10">

      {/* ── Header ── */}
      <motion.div {...fadeUp(0)} className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-ink-primary tracking-tight">Analytics & Reports</h1>
          <p className="text-sm text-ink-tertiary mt-1">Deep-dive performance metrics across all accounts</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border-default text-ink-primary text-sm font-medium hover:border-accent-blue/40 hover:text-accent-blue transition-colors">
          <Download size={15} />
          Export PDF
        </button>
      </motion.div>

      {/* ── Period Selector ── */}
      <motion.div {...fadeUp(0.05)} className="flex gap-2">
        {PERIODS.map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              period === p
                ? 'bg-accent-gradient text-white shadow-lg shadow-accent-blue/20'
                : 'bg-bg-elevated border border-border-default text-ink-tertiary hover:text-ink-primary hover:border-border-default/60'
            }`}
          >
            {p}
          </button>
        ))}
      </motion.div>

      {/* ── Stats Row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, i) => {
          const Icon = s.icon
          return (
            <motion.div
              key={s.label}
              {...fadeUp(0.08 + i * 0.04)}
              className="bg-bg-elevated border border-border-default rounded-2xl p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-ink-tertiary font-medium tracking-wide uppercase">{s.label}</span>
                <div className={`p-2 rounded-xl ${s.positive ? 'bg-risk-safe/10' : 'bg-risk-danger/10'}`}>
                  <Icon size={14} className={s.iconColor} />
                </div>
              </div>
              <div>
                <p className={`text-2xl font-bold tracking-tight ${s.positive ? 'text-risk-safe' : 'text-risk-danger'}`}>
                  {s.value}
                </p>
                <p className="text-xs text-ink-tertiary mt-1">{s.sub}</p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* ── Equity Curve ── */}
      <motion.div {...fadeUp(0.22)} className="bg-bg-elevated border border-border-default rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-semibold text-ink-primary">Equity Curve</h2>
            <p className="text-xs text-ink-tertiary mt-0.5">Account balance progression over {period}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-risk-safe">{fmt(107420, { decimals: 2 })}</p>
            <p className="text-xs text-ink-tertiary mt-0.5">Current balance</p>
          </div>
        </div>
        <EquityCurve fmt={fmt} />
      </motion.div>

      {/* ── Monthly P&L Bars ── */}
      <motion.div {...fadeUp(0.28)} className="bg-bg-elevated border border-border-default rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-semibold text-ink-primary">Monthly P&L</h2>
            <p className="text-xs text-ink-tertiary mt-0.5">Last 6 months performance</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-ink-tertiary">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-risk-safe inline-block" />
              Profitable
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-risk-danger inline-block" />
              Loss
            </span>
          </div>
        </div>
        <MonthlyBars fmt={fmt} />
      </motion.div>

      {/* ── Trade Breakdown + Top Pairs ── */}
      <div className="grid lg:grid-cols-2 gap-4">

        {/* Trade Breakdown */}
        <motion.div {...fadeUp(0.32)} className="bg-bg-elevated border border-border-default rounded-2xl p-6">
          <h2 className="text-base font-semibold text-ink-primary mb-5">Trade Breakdown</h2>

          <div className="flex items-center gap-6 mb-6">
            <WinRateDonut />
            <div className="flex flex-col gap-3 flex-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-risk-safe" />
                  <span className="text-sm text-ink-tertiary">Wins</span>
                </div>
                <span className="text-sm font-semibold text-risk-safe">18 <span className="text-ink-tertiary font-normal">(72%)</span></span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-risk-danger" />
                  <span className="text-sm text-ink-tertiary">Losses</span>
                </div>
                <span className="text-sm font-semibold text-risk-danger">7 <span className="text-ink-tertiary font-normal">(28%)</span></span>
              </div>
              <div className="h-px bg-border-default my-1" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-ink-tertiary">Total Trades</span>
                <span className="text-xs font-semibold text-ink-primary">25</span>
              </div>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Avg Win',       value: fmt(342),  color: 'text-risk-safe' },
              { label: 'Avg Loss',      value: fmt(198),  color: 'text-risk-danger' },
              { label: 'Profit Factor', value: '2.47',    color: 'text-accent-blue' },
              { label: 'Expectancy',    value: fmt(196),  color: 'text-risk-safe' },
            ].map((item) => (
              <div key={item.label} className="bg-[#ffffff05] border border-border-default rounded-xl p-3">
                <p className="text-xs text-ink-tertiary mb-1">{item.label}</p>
                <p className={`text-base font-bold ${item.color}`}>{item.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top Pairs */}
        <motion.div {...fadeUp(0.35)} className="bg-bg-elevated border border-border-default rounded-2xl p-6">
          <h2 className="text-base font-semibold text-ink-primary mb-5">Top Pairs</h2>

          <div className="space-y-2">
            {TOP_PAIRS.map((p, i) => {
              const isPos = p.pnl >= 0
              return (
                <motion.div
                  key={p.pair}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.38 + i * 0.05, duration: 0.35 }}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#ffffff06] transition-colors group"
                >
                  {/* rank */}
                  <span className="text-xs text-ink-tertiary w-4 text-center font-mono">{i + 1}</span>

                  {/* pair name */}
                  <span className="text-sm font-semibold text-ink-primary w-16 shrink-0">{p.pair}</span>

                  {/* WR bar */}
                  <div className="flex-1 flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-ink-tertiary">{p.trades} trades</span>
                      <span className="text-xs font-medium" style={{ color: p.wr >= 50 ? '#22c55e' : '#ef4444' }}>
                        {p.wr}% WR
                      </span>
                    </div>
                    <div className="h-1.5 bg-[#ffffff08] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: p.wr >= 50 ? '#22c55e' : '#ef4444', opacity: 0.8 }}
                        initial={{ width: 0 }}
                        animate={{ width: `${p.wr}%` }}
                        transition={{ delay: 0.4 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                      />
                    </div>
                  </div>

                  {/* P&L */}
                  <span className={`text-sm font-semibold w-20 text-right shrink-0 ${isPos ? 'text-risk-safe' : 'text-risk-danger'}`}>
                    {isPos ? '+' : ''}{fmt(p.pnl, { decimals: 0 })}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* ── Session Performance ── */}
      <motion.div {...fadeUp(0.42)}>
        <div className="flex items-center gap-2 mb-4">
          <Calendar size={16} className="text-ink-tertiary" />
          <h2 className="text-base font-semibold text-ink-primary">Trading Session Performance</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SESSIONS.map((s, i) => {
            const isPos = s.pnl >= 0
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.46 + i * 0.05, duration: 0.4 }}
                className="bg-bg-elevated border border-border-default rounded-2xl p-5 hover:border-accent-blue/25 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl">{s.icon}</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isPos ? 'bg-risk-safe/10 text-risk-safe' : 'bg-risk-danger/10 text-risk-danger'}`}>
                    {isPos ? '+' : ''}{fmt(s.pnl, { decimals: 0 })}
                  </span>
                </div>

                <p className="text-sm font-bold text-ink-primary">{s.name}</p>
                <p className="text-xs text-ink-tertiary mt-0.5 mb-4">{s.time}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-ink-tertiary">Trades</span>
                  <span className="text-sm font-semibold text-ink-primary">{s.trades}</span>
                </div>

                {/* tiny progress bar relative to max trades (11) */}
                <div className="mt-2 h-1 bg-[#ffffff08] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent-blue/60"
                    style={{ width: `${(s.trades / 11) * 100}%` }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

    </div>
  )
}
