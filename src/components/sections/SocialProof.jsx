import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star } from 'lucide-react'
import { GradientText } from '../ui/GradientText'

const TESTIMONIALS = [
  {
    quote: "I passed the $100K challenge in 14 trading days from Lagos. The payout hit my GTBank account within 2 days — ₦2.4M straight to my account. I've been telling every trader I know in Nigeria: this is the real deal.",
    name:     'Chukwuemeka A.',
    country:  'Lagos, Nigeria',
    account:  '$100K Funded',
    initials: 'CA',
    from:     '#10B981',
    to:       '#4F7BFF',
  },
  {
    quote: "I've been trading for 3 years but never had the capital to grow. With RiskGuard I passed in 9 days and withdrew ₦1.1M straight to my OPay account. This changed everything for me.",
    name:     'Fatima A.',
    country:  'Abuja, Nigeria',
    account:  '$50K Funded',
    initials: 'FA',
    from:     '#8B5CF6',
    to:       '#10B981',
  },
  {
    quote: "Trading from Port Harcourt, I never thought a firm like this would take Nigerian traders seriously. First payout of ₦720,000 hit my Access Bank account in under 24 hours. No excuses anymore — capital is not the problem.",
    name:     'Tunde B.',
    country:  'Port Harcourt, Nigeria',
    account:  '$25K Funded',
    initials: 'TB',
    from:     '#F59E0B',
    to:       '#EF4444',
  },
  {
    quote: "Passed the $100K challenge in 11 trading days. First withdrawal hit my account in 18 hours. I was skeptical going in — I'm not anymore. This is a real firm that actually pays.",
    name:     'Marcus T.',
    country:  'United Kingdom',
    account:  '$100K Funded',
    initials: 'MT',
    from:     '#4F7BFF',
    to:       '#8B5CF6',
  },
  {
    quote: "Been trading funded for 8 months. $14,000 withdrawn total. This is real income. The $100K challenge was the best money I've ever spent — I made it back within my first funded week.",
    name:     'James L.',
    country:  'United States',
    account:  '$200K Funded',
    initials: 'JL',
    from:     '#06B6D4',
    to:       '#4F7BFF',
  },
]

function Stars() {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={13} className="text-risk-warning fill-risk-warning" />
      ))}
    </div>
  )
}

function GradientAvatar({ initials, from, to }) {
  return (
    <div
      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-sm shrink-0"
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {initials}
    </div>
  )
}

function TestimonialCard({ t, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1 + index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col gap-5 rounded-2xl bg-bg-elevated border border-border-subtle p-7 hover:border-border-default transition-colors duration-300"
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${t.from}60, transparent)` }}
      />

      <Stars />

      <blockquote className="text-ink-secondary text-sm leading-relaxed flex-1">
        "{t.quote}"
      </blockquote>

      <div className="flex items-center gap-3 pt-2 border-t border-border-subtle">
        <GradientAvatar initials={t.initials} from={t.from} to={t.to} />
        <div className="flex-1 min-w-0">
          <div className="font-bold text-ink-primary text-sm">{t.name}</div>
          <div className="text-xs text-ink-tertiary">{t.country}</div>
        </div>
        <div
          className="text-xs font-bold shrink-0"
          style={{ color: t.from }}
        >
          {t.account}
        </div>
      </div>
    </motion.div>
  )
}

export function SocialProof() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-violet/3 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl lg:text-5xl font-black text-ink-primary mb-4">
            Traders who stopped{' '}
            <GradientText>trading small.</GradientText>
          </h2>
          <p className="text-ink-secondary text-lg">
            Real traders. Real withdrawals. Real results.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} inView={inView} />
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-14 flex flex-wrap justify-center gap-10"
        >
          {[
            { stat: '14,000+', label: 'funded traders worldwide' },
            { stat: '97%',     label: 'payout success rate'      },
            { stat: '< 24h',   label: 'average payout time'      },
            { stat: '4.9 / 5', label: 'average trader rating'    },
          ].map(({ stat, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-black text-ink-primary tabular-nums">{stat}</div>
              <div className="text-xs text-ink-tertiary mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}




