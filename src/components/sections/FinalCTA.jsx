import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, DollarSign } from 'lucide-react'
import { Button } from '../ui/Button'
import { GradientText } from '../ui/GradientText'

export function FinalCTA() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-28 relative overflow-hidden">
      {/* Radial background glows */}
      <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 via-accent-violet/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-accent-violet/7 rounded-full blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent-gradient mb-8 shadow-glow">
            <DollarSign size={28} className="text-white" />
          </div>

          <h2 className="text-5xl lg:text-6xl font-black text-ink-primary leading-[1.05] mb-6">
            Stop trading with ₦50K.
            <br />
            <GradientText>Get funded with millions.</GradientText>
          </h2>

          <p className="text-xl text-ink-secondary max-w-xl mx-auto mb-10 leading-relaxed">
            Nigeria's traders are skilled. All they need is capital. Get funded today
            and trade accounts 100× bigger than anything you've built on your own.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl">
              Start Your Challenge
              <ArrowRight size={20} />
            </Button>
            <Button variant="secondary" size="xl">
              View Funding Plans
            </Button>
          </div>

          {/* Reinforcing micro-copy */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-ink-tertiary"
          >
            {[
              'Pay in Naira — no dollar card needed',
              'Withdraw to GTBank, OPay & more',
              'Profits paid within 24 hours',
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-risk-safe" />
                {item}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

