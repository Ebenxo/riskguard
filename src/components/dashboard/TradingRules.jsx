import { motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, Info, Shield, Target, Clock, TrendingUp, Ban, HelpCircle, Server, Globe2, Zap, BarChart2, Download } from 'lucide-react'

const RULES = [
  {
    category: 'Risk Limits',
    icon: Shield,
    color: '#EF4444',
    items: [
      {
        rule: 'Daily Loss Limit',
        value: '5%',
        current: '0.4%',
        pct: 8,
        status: 'safe',
        description: 'Your account must not lose more than 5% of the starting daily balance in a single trading day. Breaching this rule will trigger an automatic account reset.',
        example: 'On a $100K account: max $5,000 loss per day.',
      },
      {
        rule: 'Maximum Drawdown',
        value: '10%',
        current: '2.58%',
        pct: 26,
        status: 'safe',
        description: 'Total account drawdown from the initial balance must not exceed 10% at any point during the evaluation or funded period.',
        example: 'On a $100K account: balance must stay above $90,000.',
      },
    ],
  },
  {
    category: 'Profit Targets',
    icon: Target,
    color: '#10B981',
    items: [
      {
        rule: 'Phase 1 Profit Target',
        value: '8%',
        current: 'N/A (Funded)',
        pct: null,
        status: 'passed',
        description: 'During the challenge phase, you must reach an 8% profit target without breaching any risk rules. There is no time limit.',
        example: 'On a $100K challenge: reach $108,000 balance.',
      },
      {
        rule: 'Phase 2 Profit Target',
        value: '5%',
        current: 'N/A (Funded)',
        pct: null,
        status: 'passed',
        description: 'During the verification phase, a 5% profit target must be met. This confirms your strategy is consistent.',
        example: 'On a $100K account: reach $105,000 balance.',
      },
    ],
  },
  {
    category: 'Trading Conduct',
    icon: TrendingUp,
    color: '#4F7BFF',
    items: [
      {
        rule: 'No Minimum Trading Days',
        value: '0 days',
        current: '9 days traded',
        pct: null,
        status: 'passed',
        description: 'Unlike most prop firms, RiskGuard does not require a minimum number of trading days. Trade at your own pace.',
        example: 'You can pass in as few as 1 trading day.',
      },
      {
        rule: 'No Weekend Holding Restriction',
        value: 'Allowed',
        current: 'Active',
        pct: null,
        status: 'passed',
        description: 'You are permitted to hold positions over weekends and holidays, as long as you remain within risk parameters.',
        example: 'Swing trading strategies are fully supported.',
      },
    ],
  },
  {
    category: 'Prohibited Activities',
    icon: Ban,
    color: '#F59E0B',
    items: [
      {
        rule: 'No Copy Trading (External)',
        value: 'Prohibited',
        current: 'Compliant',
        pct: null,
        status: 'safe',
        description: 'Using external signal services or copy-trading platforms that duplicate another trader\'s signals across multiple RiskGuard accounts is prohibited.',
        example: 'Using your own EA or personal strategy is fully allowed.',
      },
      {
        rule: 'No Toxic Strategies',
        value: 'Prohibited',
        current: 'Compliant',
        pct: null,
        status: 'safe',
        description: 'Latency arbitrage, reverse arbitrage, and high-frequency exploit strategies are prohibited. Standard algorithmic trading is fine.',
        example: 'Grid bots, martingale, and trend EAs are permitted.',
      },
    ],
  },
]

const PLATFORMS = [
  { id: 'MT4', label: 'MetaTrader 4', desc: 'Classic platform, ideal for forex & gold EAs', color: '#4F7BFF' },
  { id: 'MT5', label: 'MetaTrader 5', desc: 'Multi-asset, advanced order types & depth of market', color: '#8B5CF6' },
  { id: 'cTrader', label: 'cTrader', desc: 'FIX API support, Level II pricing, ECN execution', color: '#10B981' },
]

const INSTRUMENTS = [
  { category: 'Forex',   examples: 'EURUSD, GBPUSD, USDJPY, USDNGN', leverage: 'Up to 1:100', icon: Globe2,   color: '#4F7BFF' },
  { category: 'Gold',    examples: 'XAUUSD, XAGUSD',                  leverage: 'Up to 1:50',  icon: BarChart2, color: '#F59E0B' },
  { category: 'Indices', examples: 'NAS100, US30, SPX500, UK100',      leverage: 'Up to 1:20',  icon: TrendingUp, color: '#10B981' },
  { category: 'Crypto',  examples: 'BTCUSD, ETHUSD, SOLUSD',          leverage: 'Up to 1:5',   icon: Zap,       color: '#8B5CF6' },
]

const BROKER_FACTS = [
  { label: 'Broker',          value: 'Eightcap'           },
  { label: 'Regulation',      value: 'ASIC (AU) · FCA (UK)' },
  { label: 'Server',          value: 'Eightcap-Live01'    },
  { label: 'Execution',       value: 'Market Execution'   },
  { label: 'Spreads',         value: 'From 0.0 pips (ECN)'},
  { label: 'Commission',      value: '$3.5 / lot (round)' },
]

const STATUS_CONFIG = {
  safe:   { color: '#10B981', bg: '#10B98118', label: 'Safe'   },
  warn:   { color: '#F59E0B', bg: '#F59E0B18', label: 'Caution'},
  breach: { color: '#EF4444', bg: '#EF444418', label: 'Breach' },
  passed: { color: '#10B981', bg: '#10B98118', label: 'Passed' },
}

function RuleCard({ item, delay }) {
  const cfg = STATUS_CONFIG[item.status] || STATUS_CONFIG.safe
  const hasMeter = item.pct !== null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      className="bg-bg-elevated border border-border-subtle rounded-2xl p-5 hover:border-border-default transition-colors"
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <h3 className="text-sm font-bold text-ink-primary">{item.rule}</h3>
          <p className="text-[11px] text-ink-tertiary mt-0.5">{item.description}</p>
        </div>
        <div className="shrink-0 text-right">
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full"
            style={{ background: cfg.bg, color: cfg.color }}>
            {cfg.label}
          </span>
          <p className="text-xs font-black text-ink-primary mt-1.5">Limit: {item.value}</p>
        </div>
      </div>

      {/* Progress bar */}
      {hasMeter && (
        <div className="mb-3">
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-ink-muted">Current usage: <span className="font-bold text-ink-secondary">{item.current}</span></span>
            <span className="font-bold" style={{ color: cfg.color }}>{item.pct}% of limit used</span>
          </div>
          <div className="h-2 bg-bg-base rounded-full overflow-hidden">
            <motion.div className="h-full rounded-full" style={{ background: cfg.color }}
              initial={{ width: 0 }}
              animate={{ width: `${item.pct}%` }}
              transition={{ duration: 0.8, delay: delay + 0.2, ease: 'easeOut' }} />
          </div>
        </div>
      )}

      {/* Example */}
      <div className="flex items-start gap-2 text-[10px] text-ink-tertiary bg-bg-surface/60 rounded-lg px-3 py-2">
        <Info size={10} className="shrink-0 mt-0.5 text-accent-blue" />
        <span>{item.example}</span>
      </div>
    </motion.div>
  )
}

export function TradingRules() {
  return (
    <div className="p-7 max-w-5xl space-y-8">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-black text-ink-primary">Trading Rules</h1>
        <p className="text-sm text-ink-tertiary mt-0.5">All rules governing your funded account — always up to date.</p>
      </motion.div>

      {/* Quick status bar */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }}
        className="relative bg-bg-elevated border border-risk-safe/30 rounded-2xl px-6 py-4 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-risk-safe/40 to-transparent" />
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-risk-safe/12 flex items-center justify-center shrink-0">
            <CheckCircle2 size={20} className="text-risk-safe" />
          </div>
          <div>
            <p className="text-sm font-bold text-ink-primary">All rules compliant</p>
            <p className="text-[11px] text-ink-tertiary">Your account is in good standing. Keep trading within the limits below.</p>
          </div>
          <div className="ml-auto flex gap-6 text-center">
            <div>
              <p className="text-lg font-black text-risk-safe">0.4%</p>
              <p className="text-[10px] text-ink-tertiary">Daily loss used</p>
            </div>
            <div>
              <p className="text-lg font-black text-accent-blue">2.58%</p>
              <p className="text-[10px] text-ink-tertiary">Drawdown used</p>
            </div>
            <div>
              <p className="text-lg font-black text-risk-safe">9</p>
              <p className="text-[10px] text-ink-tertiary">Days traded</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Rule categories */}
      {RULES.map((category, ci) => {
        const CatIcon = category.icon
        return (
          <motion.section key={category.category}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 + ci * 0.08 }}>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-xl flex items-center justify-center"
                style={{ background: `${category.color}18` }}>
                <CatIcon size={14} style={{ color: category.color }} />
              </div>
              <h2 className="text-sm font-bold text-ink-primary">{category.category}</h2>
            </div>
            <div className="grid lg:grid-cols-2 gap-4">
              {category.items.map((item, ii) => (
                <RuleCard key={item.rule} item={item} delay={0.1 + ci * 0.08 + ii * 0.06} />
              ))}
            </div>
          </motion.section>
        )
      })}

      {/* ── Trading Platform & Execution ── */}
      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.44 }}>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-7 h-7 rounded-xl flex items-center justify-center bg-accent-blue/12">
            <Server size={14} className="text-accent-blue" />
          </div>
          <h2 className="text-sm font-bold text-ink-primary">Trading Platform &amp; Execution</h2>
        </div>

        {/* Broker info card */}
        <div className="bg-bg-elevated border border-border-subtle rounded-2xl overflow-hidden mb-4">
          <div className="relative px-6 py-4 border-b border-border-subtle"
            style={{ background: 'linear-gradient(135deg, #0f1824, #161e2a)' }}>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent" />
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-0.5">Liquidity Provider</p>
                <p className="text-xl font-black text-white">Eightcap</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-risk-safe/15 text-risk-safe border border-risk-safe/25">ASIC Regulated</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent-blue/15 text-accent-blue border border-accent-blue/25">FCA Regulated</span>
                </div>
              </div>
              <div className="text-right text-xs text-ink-tertiary">
                <p className="font-mono text-ink-secondary font-semibold">Eightcap-Live01</p>
                <p className="text-[10px] mt-0.5">Primary trading server</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle">
            {BROKER_FACTS.map(f => (
              <div key={f.label} className="px-5 py-3">
                <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-0.5">{f.label}</p>
                <p className="text-sm font-bold text-ink-primary">{f.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Platform cards */}
        <div className="grid sm:grid-cols-3 gap-3 mb-4">
          {PLATFORMS.map((p, i) => (
            <motion.div key={p.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.48 + i * 0.07 }}
              className="bg-bg-elevated border border-border-subtle rounded-2xl p-4 hover:border-border-default transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black" style={{ color: p.color }}>{p.id}</span>
                <a href="#" onClick={e => e.preventDefault()}
                  className="flex items-center gap-1 text-[10px] text-accent-blue hover:underline font-semibold">
                  <Download size={9} /> Download
                </a>
              </div>
              <p className="text-sm font-bold text-ink-primary">{p.label}</p>
              <p className="text-[11px] text-ink-tertiary mt-1 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Instruments & leverage */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {INSTRUMENTS.map((inst, i) => {
            const Icon = inst.icon
            return (
              <motion.div key={inst.category}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.54 + i * 0.06 }}
                className="bg-bg-elevated border border-border-subtle rounded-2xl p-4 hover:border-border-default transition-colors">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${inst.color}18` }}>
                  <Icon size={15} style={{ color: inst.color }} />
                </div>
                <p className="text-sm font-bold text-ink-primary mb-0.5">{inst.category}</p>
                <p className="text-[10px] text-ink-tertiary leading-relaxed mb-2">{inst.examples}</p>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ background: `${inst.color}15`, color: inst.color }}>
                  {inst.leverage}
                </span>
              </motion.div>
            )
          })}
        </div>
      </motion.section>

      {/* Footer note */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        className="flex items-start gap-3 bg-bg-surface border border-border-subtle rounded-2xl px-5 py-4 text-xs text-ink-tertiary">
        <HelpCircle size={15} className="text-accent-blue shrink-0 mt-0.5" />
        <p>
          Rules are enforced in real-time by our risk engine. Violations may result in automatic position closure or account reset.
          If you have questions about specific scenarios, contact our support team — we're available 24/7.
        </p>
      </motion.div>
    </div>
  )
}
