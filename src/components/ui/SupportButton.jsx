import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, ExternalLink, Mail, Phone } from 'lucide-react'

export function SupportButton() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-72 bg-bg-elevated border border-border-default rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-border-subtle"
              style={{ background: 'linear-gradient(135deg, #0f1824, #161e2a)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white">Support Center</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-risk-safe animate-pulse" />
                    <span className="text-[10px] text-risk-safe font-semibold">Online · Avg reply 3 min</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Options */}
            <div className="p-3 space-y-2">
              <a
                href="#"
                onClick={e => e.preventDefault()}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bg-surface transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-accent-blue/12 flex items-center justify-center shrink-0 group-hover:bg-accent-blue/20 transition-colors">
                  <MessageCircle size={16} className="text-accent-blue" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-ink-primary">Live Chat</p>
                  <p className="text-[10px] text-ink-tertiary">Available 24/7</p>
                </div>
                <ExternalLink size={12} className="text-ink-muted group-hover:text-ink-tertiary transition-colors" />
              </a>

              <a
                href="mailto:support@riskguard.capital"
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bg-surface transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-accent-violet/12 flex items-center justify-center shrink-0 group-hover:bg-accent-violet/20 transition-colors">
                  <Mail size={16} className="text-accent-violet" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-ink-primary">Email Support</p>
                  <p className="text-[10px] text-ink-tertiary">support@riskguard.capital</p>
                </div>
              </a>

              <a
                href="https://wa.me/2348012345678"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-bg-surface transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-risk-safe/12 flex items-center justify-center shrink-0 group-hover:bg-risk-safe/20 transition-colors">
                  <Phone size={16} className="text-risk-safe" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-ink-primary">WhatsApp</p>
                  <p className="text-[10px] text-ink-tertiary">+234 801 234 5678</p>
                </div>
                <ExternalLink size={12} className="text-ink-muted group-hover:text-ink-tertiary transition-colors" />
              </a>
            </div>

            <div className="px-5 py-3 border-t border-border-subtle bg-bg-surface/40">
              <p className="text-[10px] text-ink-tertiary text-center">
                Response time: &lt; 5 minutes during business hours
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(o => !o)}
        className="w-13 h-13 w-[52px] h-[52px] rounded-full bg-accent-gradient shadow-glow flex items-center justify-center text-white transition-all"
        aria-label="Support"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={20} />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <MessageCircle size={20} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
