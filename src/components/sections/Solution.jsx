import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { GradientText } from '../ui/GradientText'

/* ─── Rules data ─── */
const RULES = [
  {
    label:        'Profit Target',
    challenge:    '8%',
    verification: '5%',
    funded:       'None',
    fundedGood:   true,
  },
  {
    label:        'Max Daily Loss',
    challenge:    '5%',
    verification: '5%',
    funded:       '5%',
    fundedGood:   true,
  },
  {
    label:        'Max Total Loss',
    challenge:    '10%',
    verification: '10%',
    funded:       '10%',
    fundedGood:   true,
  },
  {
    label:        'Min Trading Days',
    challenge:    '5 days',
    verification: '5 days',
    funded:       'None',
    fundedGood:   true,
  },
  {
    label:        'Time Limit',
    challenge:    'None',
    verification: 'None',
    funded:       'None',
    allGood:      true,
  },
  {
    label:        'Weekend Holding',
    challenge:    true,
    verification: true,
    funded:       true,
    allBool:      true,
  },
  {
    label:        'News Trading',
    challenge:    true,
    verification: true,
    funded:       true,
    allBool:      true,
  },
  {
    label:        'EAs / Copy Trading',
    challenge:    false,
    verification: false,
    funded:       true,
    allBool:      true,
    fundedOnly:   true,
  },
]

function Cell({ value, good, isBool, isFirst }) {
  if (isFirst) {
    return (
      <td className="py-3.5 pr-6 text-sm font-medium text-ink-secondary whitespace-nowrap">
        {value}
      </td>
    )
  }

  if (isBool) {
    return (
      <td className="py-3.5 text-center">
        {value ? (
          <Check size={15} className="mx-auto text-risk-safe" />
        ) : (
          <X size={14} className="mx-auto text-ink-muted" />
        )}
      </td>
    )
  }

  const isGreen  = good || value === 'None'
  const color    = isGreen ? 'text-risk-safe' : 'text-ink-primary'

  return (
    <td className={`py-3.5 text-center text-sm font-semibold tabular-nums ${color}`}>
      {value}
    </td>
  )
}

/* ─── Rules Made Simple ─── */
export function Solution() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="rules" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-ink-primary mb-4">
            Rules, made{' '}
            <GradientText>simple.</GradientText>
          </h2>
          <p className="text-ink-secondary text-lg">
            No hidden gotchas. No consistency rules that trap you. No surprise
            disqualifications. Every rule is visible before you pay a single dollar.
          </p>
        </motion.div>

        {/* Table card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl bg-bg-elevated border border-border-default overflow-hidden max-w-3xl mx-auto"
        >
          {/* Table top glow */}
          <div className="h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent" />

          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Column headers */}
              <thead>
                <tr className="border-b border-border-subtle">
                  <th className="py-4 pr-6 pl-6 text-left text-xs font-bold text-ink-tertiary uppercase tracking-widest">
                    Rule
                  </th>
                  {['Challenge', 'Verification', 'Funded'].map((h) => (
                    <th
                      key={h}
                      className={`py-4 text-center text-xs font-bold uppercase tracking-widest ${
                        h === 'Funded' ? 'text-risk-safe' : 'text-ink-tertiary'
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {RULES.map(({ label, challenge, verification, funded, allBool, fundedOnly }, i) => (
                  <tr
                    key={label}
                    className={`border-b border-border-subtle last:border-0 ${
                      i % 2 === 0 ? 'bg-transparent' : 'bg-bg-surface/40'
                    }`}
                  >
                    <td className="py-3.5 pl-6 pr-6 text-sm font-medium text-ink-secondary whitespace-nowrap">
                      {label}
                    </td>
                    {allBool ? (
                      <>
                        <td className="py-3.5 text-center">
                          {challenge ? (
                            <Check size={15} className="mx-auto text-risk-safe" />
                          ) : (
                            <X size={14} className="mx-auto text-ink-muted opacity-40" />
                          )}
                        </td>
                        <td className="py-3.5 text-center">
                          {verification ? (
                            <Check size={15} className="mx-auto text-risk-safe" />
                          ) : (
                            <X size={14} className="mx-auto text-ink-muted opacity-40" />
                          )}
                        </td>
                        <td className="py-3.5 text-center">
                          {funded ? (
                            <Check size={15} className="mx-auto text-risk-safe" />
                          ) : (
                            <X size={14} className="mx-auto text-ink-muted opacity-40" />
                          )}
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="py-3.5 text-center text-sm font-semibold text-ink-primary tabular-nums">
                          {challenge}
                        </td>
                        <td className="py-3.5 text-center text-sm font-semibold text-ink-primary tabular-nums">
                          {verification}
                        </td>
                        <td
                          className={`py-3.5 text-center text-sm font-semibold tabular-nums ${
                            funded === 'None' || funded === true
                              ? 'text-risk-safe'
                              : 'text-ink-primary'
                          }`}
                        >
                          {typeof funded === 'string' ? funded : funded ? '✓' : '✗'}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom note */}
          <div className="px-6 py-4 bg-bg-surface/60 border-t border-border-subtle">
            <p className="text-xs text-ink-tertiary leading-relaxed">
              <span className="text-ink-secondary font-semibold">No consistency rule.</span>{' '}
              No best-day rule. No cap on daily earnings. Trade freely within the drawdown limits.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
