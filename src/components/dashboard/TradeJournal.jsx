import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, TrendingUp, TrendingDown, ChevronLeft, ChevronRight, X, Clock, Hash, Layers } from 'lucide-react'

const ALL_TRADES = [
  { id: 1,  pair: 'EURUSD', dir: 'Long',  entry: '1.0842', exit: '1.0891', pnl: +420,  pct: +0.49, lots: '1.00', date: 'Apr 28, 2026', time: '09:14', duration: '2h 18m'  },
  { id: 2,  pair: 'XAUUSD', dir: 'Short', entry: '2312.5', exit: '2298.1', pnl: +840,  pct: +0.62, lots: '0.50', date: 'Apr 28, 2026', time: '06:30', duration: '4h 05m'  },
  { id: 3,  pair: 'NAS100', dir: 'Long',  entry: '17840',  exit: '17920',  pnl: +580,  pct: +0.45, lots: '0.25', date: 'Apr 28, 2026', time: '04:00', duration: '6h 10m'  },
  { id: 4,  pair: 'GBPUSD', dir: 'Short', entry: '1.2640', exit: '1.2659', pnl: -180,  pct: -0.15, lots: '1.00', date: 'Apr 27, 2026', time: '14:22', duration: '8h 00m'  },
  { id: 5,  pair: 'EURUSD', dir: 'Long',  entry: '1.0820', exit: '1.0855', pnl: +350,  pct: +0.32, lots: '0.75', date: 'Apr 27, 2026', time: '10:05', duration: '1d 0h'   },
  { id: 6,  pair: 'USDJPY', dir: 'Short', entry: '154.20', exit: '153.80', pnl: +240,  pct: +0.26, lots: '0.50', date: 'Apr 27, 2026', time: '08:45', duration: '1d 0h'   },
  { id: 7,  pair: 'GBPJPY', dir: 'Long',  entry: '194.50', exit: '195.20', pnl: +520,  pct: +0.36, lots: '0.30', date: 'Apr 26, 2026', time: '11:00', duration: '5h 30m'  },
  { id: 8,  pair: 'AUDUSD', dir: 'Short', entry: '0.6520', exit: '0.6490', pnl: +210,  pct: +0.46, lots: '0.70', date: 'Apr 26, 2026', time: '09:30', duration: '3h 15m'  },
  { id: 9,  pair: 'XAUUSD', dir: 'Long',  entry: '2280.0', exit: '2265.5', pnl: -390,  pct: -0.64, lots: '0.40', date: 'Apr 25, 2026', time: '13:10', duration: '7h 20m'  },
  { id: 10, pair: 'SPX500', dir: 'Long',  entry: '5020.0', exit: '5045.0', pnl: +680,  pct: +0.50, lots: '0.20', date: 'Apr 25, 2026', time: '10:00', duration: '2h 45m'  },
  { id: 11, pair: 'EURUSD', dir: 'Short', entry: '1.0900', exit: '1.0870', pnl: +310,  pct: +0.28, lots: '1.00', date: 'Apr 24, 2026', time: '14:00', duration: '1h 50m'  },
  { id: 12, pair: 'USDJPY', dir: 'Long',  entry: '153.40', exit: '153.90', pnl: +290,  pct: +0.33, lots: '0.60', date: 'Apr 24, 2026', time: '08:00', duration: '4h 00m'  },
  { id: 13, pair: 'GBPUSD', dir: 'Long',  entry: '1.2580', exit: '1.2610', pnl: +220,  pct: +0.24, lots: '0.80', date: 'Apr 23, 2026', time: '09:00', duration: '3h 30m'  },
  { id: 14, pair: 'NAS100', dir: 'Short', entry: '17600',  exit: '17520',  pnl: +420,  pct: +0.45, lots: '0.25', date: 'Apr 23, 2026', time: '15:30', duration: '6h 00m'  },
  { id: 15, pair: 'XAUUSD', dir: 'Long',  entry: '2260.0', exit: '2275.0', pnl: +550,  pct: +0.66, lots: '0.35', date: 'Apr 22, 2026', time: '11:00', duration: '2h 00m'  },
  { id: 16, pair: 'AUDUSD', dir: 'Long',  entry: '0.6460', exit: '0.6440', pnl: -140,  pct: -0.31, lots: '0.70', date: 'Apr 22, 2026', time: '07:00', duration: '5h 00m'  },
  { id: 17, pair: 'EURUSD', dir: 'Long',  entry: '1.0780', exit: '1.0820', pnl: +400,  pct: +0.37, lots: '1.00', date: 'Apr 21, 2026', time: '09:00', duration: '4h 00m'  },
  { id: 18, pair: 'GBPJPY', dir: 'Short', entry: '195.80', exit: '195.20', pnl: +330,  pct: +0.31, lots: '0.30', date: 'Apr 21, 2026', time: '12:00', duration: '3h 00m'  },
]

const PAGE_SIZE = 10

export function TradeJournal() {
  const [search,   setSearch]   = useState('')
  const [dirFilter, setDirFilter] = useState('All')
  const [page, setPage]         = useState(1)

  const filtered = useMemo(() => ALL_TRADES.filter(t => {
    const matchPair = t.pair.toLowerCase().includes(search.toLowerCase())
    const matchDir  = dirFilter === 'All' || t.dir === dirFilter
    return matchPair && matchDir
  }), [search, dirFilter])

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const [selectedTrade, setSelectedTrade] = useState(null)

  const wins    = filtered.filter(t => t.pnl > 0).length
  const losses  = filtered.filter(t => t.pnl < 0).length
  const winRate = filtered.length ? Math.round((wins / filtered.length) * 100) : 0
  const totalPnl = filtered.reduce((s, t) => s + t.pnl, 0)
  const avgWin  = wins   ? Math.round(filtered.filter(t => t.pnl > 0).reduce((s,t) => s + t.pnl, 0) / wins)   : 0
  const avgLoss = losses ? Math.round(filtered.filter(t => t.pnl < 0).reduce((s,t) => s + t.pnl, 0) / losses) : 0

  return (
    <div className="p-7 max-w-6xl space-y-6">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-black text-ink-primary">Trade Journal</h1>
        <p className="text-sm text-ink-tertiary mt-0.5">Full history of all executed trades on your funded account.</p>
      </motion.div>

      {/* Summary stats */}
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Win Rate',   value: `${winRate}%`,                         color: '#10B981', sub: `${wins}W / ${losses}L`          },
          { label: 'Total P&L',  value: `${totalPnl >= 0 ? '+' : ''}$${Math.abs(totalPnl).toLocaleString()}`, color: totalPnl >= 0 ? '#10B981' : '#EF4444', sub: `${filtered.length} trades` },
          { label: 'Avg Win',    value: `+$${avgWin}`,                         color: '#10B981', sub: 'Per winning trade'              },
          { label: 'Avg Loss',   value: `$${Math.abs(avgLoss)}`,               color: '#EF4444', sub: 'Per losing trade'               },
        ].map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 + i * 0.06 }}
            className="bg-bg-elevated border border-border-subtle rounded-2xl px-5 py-4">
            <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-1">{s.label}</p>
            <p className="text-xl font-black tabular-nums" style={{ color: s.color }}>{s.value}</p>
            <p className="text-[10px] text-ink-muted mt-0.5">{s.sub}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.15 }}
        className="flex flex-wrap gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            placeholder="Search pair (EURUSD, XAUUSD…)"
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="w-full bg-bg-elevated border border-border-default rounded-xl pl-9 pr-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue/30 transition-colors"
          />
        </div>

        {/* Direction filter */}
        <div className="flex gap-1 bg-bg-elevated border border-border-default rounded-xl p-1">
          {['All', 'Long', 'Short'].map(d => (
            <button key={d} onClick={() => { setDirFilter(d); setPage(1) }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                dirFilter === d
                  ? d === 'Long'  ? 'bg-risk-safe text-bg-base'
                  : d === 'Short' ? 'bg-risk-danger text-white'
                  : 'bg-accent-blue text-white'
                  : 'text-ink-tertiary hover:text-ink-primary'
              }`}>{d}</button>
          ))}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}
        className="bg-bg-elevated border border-border-subtle rounded-2xl overflow-hidden">

        {/* Table header */}
        <div className="grid grid-cols-[1fr_auto_auto_auto_auto_auto] gap-4 px-5 py-3 border-b border-border-subtle text-[10px] text-ink-muted font-bold uppercase tracking-widest">
          <span>Pair</span>
          <span className="text-right">Entry → Exit</span>
          <span className="text-right">Lots</span>
          <span className="text-right">Duration</span>
          <span className="text-right">P&L</span>
          <span className="text-right">Date</span>
        </div>

        {/* Rows */}
        <div className="divide-y divide-border-subtle">
          {paginated.map((t, i) => (
            <motion.div key={t.id}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: i * 0.03 }}
              onClick={() => setSelectedTrade(t)}
              className={`grid grid-cols-[1fr_auto_auto_auto_auto_auto] gap-4 items-center px-5 py-3.5 hover:bg-bg-surface/50 transition-colors cursor-pointer ${
                selectedTrade?.id === t.id ? 'bg-accent-blue/4 border-l-2 border-accent-blue' : ''
              }`}>

              {/* Pair + direction */}
              <div className="flex items-center gap-2.5">
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                  t.dir === 'Long' ? 'bg-risk-safe/12' : 'bg-risk-danger/12'
                }`}>
                  {t.dir === 'Long'
                    ? <TrendingUp size={11} className="text-risk-safe" />
                    : <TrendingDown size={11} className="text-risk-danger" />
                  }
                </div>
                <div>
                  <span className="text-sm font-black text-ink-primary">{t.pair}</span>
                  <span className={`ml-2 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide ${
                    t.dir === 'Long' ? 'bg-risk-safe/10 text-risk-safe' : 'bg-risk-danger/10 text-risk-danger'
                  }`}>{t.dir}</span>
                </div>
              </div>

              <span className="text-[11px] font-mono text-ink-tertiary text-right">{t.entry} → {t.exit}</span>
              <span className="text-xs text-ink-secondary text-right">{t.lots}</span>
              <span className="text-[11px] text-ink-muted text-right">{t.duration}</span>

              {/* P&L */}
              <div className="text-right">
                <p className={`text-sm font-black tabular-nums ${t.pnl >= 0 ? 'text-risk-safe' : 'text-risk-danger'}`}>
                  {t.pnl >= 0 ? '+' : '−'}${Math.abs(t.pnl)}
                </p>
                <p className={`text-[9px] font-bold ${t.pnl >= 0 ? 'text-risk-safe/70' : 'text-risk-danger/70'}`}>
                  {t.pct >= 0 ? '+' : ''}{t.pct}%
                </p>
              </div>

              <div className="text-right">
                <p className="text-[11px] text-ink-secondary">{t.date}</p>
                <p className="text-[10px] text-ink-muted">{t.time}</p>
              </div>
            </motion.div>
          ))}

          {paginated.length === 0 && (
            <div className="text-center py-12 text-ink-tertiary text-sm">No trades match your filters.</div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-border-subtle">
            <p className="text-[11px] text-ink-muted">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} trades
            </p>
            <div className="flex gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-border-default text-ink-tertiary hover:text-ink-primary hover:bg-bg-surface disabled:opacity-30 transition-all">
                <ChevronLeft size={14} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-all ${
                    p === page ? 'bg-accent-blue text-white' : 'border border-border-default text-ink-tertiary hover:text-ink-primary hover:bg-bg-surface'
                  }`}>{p}</button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-border-default text-ink-tertiary hover:text-ink-primary hover:bg-bg-surface disabled:opacity-30 transition-all">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </motion.div>
      {/* Trade detail modal */}
      <AnimatePresence>
        {selectedTrade && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40" onClick={() => setSelectedTrade(null)} />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="pointer-events-auto w-full max-w-sm bg-bg-elevated border border-border-default rounded-2xl overflow-hidden shadow-2xl">
                <div className="h-px bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent" />
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-border-subtle">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${selectedTrade.dir === 'Long' ? 'bg-risk-safe/12' : 'bg-risk-danger/12'}`}>
                      {selectedTrade.dir === 'Long' ? <TrendingUp size={14} className="text-risk-safe" /> : <TrendingDown size={14} className="text-risk-danger" />}
                    </div>
                    <div>
                      <p className="text-sm font-black text-ink-primary">{selectedTrade.pair}</p>
                      <p className={`text-[10px] font-bold uppercase ${selectedTrade.dir === 'Long' ? 'text-risk-safe' : 'text-risk-danger'}`}>{selectedTrade.dir}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedTrade(null)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-bg-surface text-ink-tertiary hover:text-ink-primary transition-colors">
                    <X size={14} />
                  </button>
                </div>
                {/* P&L */}
                <div className="px-5 py-5 text-center border-b border-border-subtle"
                  style={{ background: selectedTrade.pnl >= 0 ? '#10B98108' : '#EF444408' }}>
                  <p className="text-[10px] text-ink-tertiary uppercase tracking-widest mb-1">Net P&L</p>
                  <p className={`text-3xl font-black tabular-nums ${selectedTrade.pnl >= 0 ? 'text-risk-safe' : 'text-risk-danger'}`}>
                    {selectedTrade.pnl >= 0 ? '+' : '−'}${Math.abs(selectedTrade.pnl)}
                  </p>
                  <p className={`text-sm font-bold mt-0.5 ${selectedTrade.pnl >= 0 ? 'text-risk-safe/70' : 'text-risk-danger/70'}`}>
                    {selectedTrade.pct >= 0 ? '+' : ''}{selectedTrade.pct}% return
                  </p>
                </div>
                {/* Details grid */}
                <div className="px-5 py-4 space-y-3">
                  {[
                    { icon: Hash,   label: 'Trade ID',    value: `#T-${String(selectedTrade.id).padStart(4,'0')}` },
                    { icon: TrendingUp, label: 'Entry price', value: selectedTrade.entry },
                    { icon: TrendingDown, label: 'Exit price', value: selectedTrade.exit },
                    { icon: Layers,  label: 'Position size', value: `${selectedTrade.lots} lots` },
                    { icon: Clock,   label: 'Duration',    value: selectedTrade.duration },
                    { icon: Clock,   label: 'Opened',      value: `${selectedTrade.date} at ${selectedTrade.time}` },
                  ].map(row => (
                    <div key={row.label} className="flex items-center justify-between text-sm">
                      <span className="text-ink-tertiary flex items-center gap-2">
                        <row.icon size={11} className="text-ink-muted" /> {row.label}
                      </span>
                      <span className="font-semibold text-ink-primary font-mono">{row.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
