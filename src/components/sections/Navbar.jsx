import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X } from 'lucide-react'
import { Button }         from '../ui/Button'
import { RiskGuardLogo }  from '../ui/Logo'
import { useTheme }       from '../../context/ThemeContext'

const NAV_LINKS = [
  { label: 'Challenges',    href: '#how-it-works' },
  { label: 'Funding Plans', href: '#pricing'      },
  { label: 'Payouts',       href: '#payouts'      },
  { label: 'Rules',         href: '#rules'        },
  { label: 'FAQ',           href: '#faq'          },
]

export function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggle }           = useTheme()
  const navigate                    = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-bg-base/90 backdrop-blur-xl border-b border-border-subtle shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">

        {/* Logo */}
        <Link to="/" className="shrink-0">
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <RiskGuardLogo iconSize={30} />
          </motion.div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 flex-1">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm text-ink-secondary hover:text-ink-primary transition-colors duration-200 whitespace-nowrap"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-tertiary hover:text-ink-primary hover:bg-bg-surface border border-transparent hover:border-border-subtle transition-all duration-200"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.8 }}
                  animate={{ rotate: 0,   opacity: 1, scale: 1   }}
                  exit={{    rotate:  90, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Sun size={15} />
                </motion.span>
              ) : (
                <motion.span key="moon"
                  initial={{ rotate:  90, opacity: 0, scale: 0.8 }}
                  animate={{ rotate:  0,  opacity: 1, scale: 1   }}
                  exit={{    rotate: -90, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                >
                  <Moon size={15} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <Link
            to="/login"
            className="text-sm text-ink-secondary hover:text-ink-primary transition-colors"
          >
            Sign in
          </Link>

          <Button size="sm" onClick={() => navigate('/register')}>
            Start Challenge
          </Button>
        </div>

        {/* Mobile actions */}
        <div className="md:hidden flex items-center gap-2">
          <button onClick={toggle} aria-label="Toggle theme"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-tertiary">
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            className="text-ink-secondary hover:text-ink-primary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{    opacity: 0, height: 0      }}
            transition={{ duration: 0.22 }}
            className="md:hidden bg-bg-elevated border-b border-border-subtle overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {NAV_LINKS.map(({ label, href }) => (
                <a key={label} href={href}
                  className="text-sm text-ink-secondary hover:text-ink-primary transition-colors"
                  onClick={() => setMobileOpen(false)}
                >{label}</a>
              ))}
              <div className="flex gap-3 mt-1">
                <Link to="/login" className="flex-1 text-center text-sm py-2 rounded-lg border border-border-default text-ink-secondary">Sign in</Link>
                <Button size="sm" className="flex-1" onClick={() => navigate('/register')}>Start Challenge</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
