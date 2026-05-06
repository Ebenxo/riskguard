import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { GradientText } from '../ui/GradientText'

const FAQS = [
  {
    q: 'How do I actually get paid?',
    a: 'Request a payout anytime through your dashboard — processed within 24 hours. Nigerian traders receive funds directly to GTBank, Access Bank, Zenith, UBA, First Bank, OPay, or PalmPay, credited in Naira at current market rates. No CBN approval delays — we use direct local settlement. USDT (TRC20) and international wire are also available. No minimum withdrawal. No lock-in period.',
  },
  {
    q: 'What happens if I break a rule during the challenge?',
    a: "If you breach the daily or total loss limit during the Challenge or Verification phase, the account is closed for that attempt. You can re-attempt with a discounted reset fee — typically 20% off the original challenge price. In funded accounts, we work with you to reset rather than terminate; your track record matters to us.",
  },
  {
    q: 'Can I use my own strategy, EA, or copy trading?',
    a: 'Yes. Any legitimate trading strategy is permitted — including Expert Advisors (EAs) and copy trading on funded accounts. The only prohibited strategies are latency arbitrage, tick scalping, and any approach that exploits platform or data-feed imperfections rather than market movements.',
  },
  {
    q: 'Is there a time limit to pass the challenge?',
    a: 'No. There is no time limit on any phase. Take as long as you need. The only requirements are reaching the profit target and meeting the minimum trading days (5). Trade at your own pace — consistency matters more than speed.',
  },
  {
    q: 'What platforms and instruments can I trade?',
    a: 'We support MetaTrader 4 and MetaTrader 5. Tradeable instruments include 50+ forex pairs, gold (XAUUSD), silver (XAGUSD), crude oil (WTI & Brent), and major indices including S&P 500, NASDAQ 100, DAX 40, and FTSE 100.',
  },
  {
    q: 'Do I need a dollar card or foreign account to pay?',
    a: 'No. Nigerian traders can pay the challenge fee entirely in Naira via bank transfer, OPay, or PalmPay — no dollar card, no domiciliary account required. We accept direct NGN payments at our listed Naira prices, already discounted for the Nigerian market.',
  },
  {
    q: 'How does the profit split work — and does it scale?',
    a: 'You keep 80% of profits by default on all accounts. After your first three successful withdrawals, your split increases to 90% — permanently. There is no cap on total earnings; withdraw whenever your account is in profit.',
  },
  {
    q: 'Are there any consistency rules or best-day limits?',
    a: 'None. We have no consistency rule, no best-day rule, and no cap on how much you can earn in a single session. A great day should stay a great day. Scale up freely within the drawdown limits.',
  },
  {
    q: 'What happens after I\'m funded — can I scale further?',
    a: 'After three months of consistent funded performance, you become eligible for a scale-up to $400K in total capital. The process is straightforward: maintain profitability and respect risk rules, and we increase your allocation automatically. No new challenge required.',
  },
]

/* ─── Single accordion item ─── */
function FAQItem({ item, index, isOpen, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
        isOpen
          ? 'bg-bg-elevated border-accent-blue/30'
          : 'bg-bg-surface border-border-subtle hover:border-border-default'
      }`}
    >
      {/* Question row */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-sm font-semibold text-ink-primary leading-snug">
          {item.q}
        </span>
        <div
          className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center border transition-colors duration-200 ${
            isOpen
              ? 'bg-accent-blue/15 border-accent-blue/30 text-accent-blue'
              : 'bg-bg-overlay border-border-default text-ink-tertiary'
          }`}
        >
          {isOpen ? <Minus size={12} /> : <Plus size={12} />}
        </div>
      </button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-5 text-sm text-ink-secondary leading-relaxed border-t border-border-subtle pt-4">
              {item.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── FAQ Section ─── */
export function FAQ() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="faq" className="py-28 bg-bg-elevated border-y border-border-subtle relative">
      <div className="absolute inset-0 bg-gradient-radial from-accent-blue/4 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-ink-primary mb-4">
            Questions{' '}
            <GradientText>answered.</GradientText>
          </h2>
          <p className="text-ink-secondary text-lg max-w-lg mx-auto">
            Skeptical? Good. Here are the questions every serious trader asks before committing.
          </p>
        </motion.div>

        {/* Accordion grid — 2 columns on large screens */}
        <div className="grid lg:grid-cols-2 gap-3 max-w-5xl mx-auto">
          {FAQS.map((item, i) => (
            <FAQItem
              key={item.q}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}




