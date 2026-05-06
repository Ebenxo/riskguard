import { RiskGuardMark } from "../ui/Logo"

const LINKS = {
  'Get Funded': [
    'Start a Challenge',
    '$25K Account',
    '$50K Account',
    '$100K Account',
    '$200K Account',
  ],
  Resources: [
    'How It Works',
    'Rules & Parameters',
    'Payout Policy',
    'Trading Platforms',
    'FAQ',
  ],
  Company: [
    'About RiskGuard',
    'Blog',
    'Careers',
    'Contact Support',
    'Affiliate Program',
  ],
  Legal: [
    'Terms of Service',
    'Privacy Policy',
    'Risk Disclosure',
    'Cookie Policy',
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-elevated">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-4"><RiskGuardMark size={32} /></div>
            <p className="text-sm text-ink-tertiary leading-relaxed max-w-[200px]">
              A proprietary trading firm funding skilled traders with up to $400K in real capital.
            </p>
            <div className="mt-5 flex items-center gap-1.5 text-xs text-ink-tertiary">
              <span className="w-1.5 h-1.5 rounded-full bg-risk-safe" />
              All systems operational
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([category, items]) => (
            <div key={category}>
              <div className="text-xs font-bold text-ink-secondary uppercase tracking-widest mb-4">
                {category}
              </div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-ink-tertiary hover:text-ink-secondary transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Risk disclaimer */}
        <div className="mt-12 pt-6 border-t border-border-subtle">
          <p className="text-xs text-ink-muted leading-relaxed max-w-4xl mb-4">
            <span className="font-semibold text-ink-tertiary">Risk Disclosure:</span>{' '}
            Trading foreign exchange, indices, commodities, and other financial instruments on margin carries
            a high level of risk and may not be suitable for all investors. Past performance is not indicative
            of future results. The value of investments can go down as well as up and you may receive back
            less than your original investment. RiskGuard Capital provides simulated funded accounts using
            proprietary capital; challenge fees are non-refundable. Please ensure you fully understand the
            risks involved before trading.
          </p>
          <p className="text-xs text-ink-muted leading-relaxed max-w-4xl">
            RiskGuard Capital is not a registered broker-dealer, investment advisor, or financial institution.
            Funded accounts are proprietary trading arrangements and are not covered by any investor
            protection scheme. Challenge evaluations and funded accounts are subject to our published
            Terms of Service.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} RiskGuard Capital. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Twitter / X', 'Discord', 'Telegram'].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-ink-muted hover:text-ink-tertiary transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
