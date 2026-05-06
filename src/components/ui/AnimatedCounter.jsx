import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/**
 * AnimatedCounter — counts from `from` to `to` using easeOutExpo when it
 * enters the viewport. Supports optional prefix/suffix and decimal places.
 */
export function AnimatedCounter({
  from = 0,
  to,
  duration = 2000,
  delay = 0,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}) {
  const [value, setValue] = useState(from)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true

    const timeout = setTimeout(() => {
      const startTime = performance.now()
      const range = to - from

      const tick = (now) => {
        const elapsed = now - startTime
        const t = Math.min(elapsed / duration, 1)
        // easeOutExpo
        const ease = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
        setValue(from + range * ease)
        if (t < 1) requestAnimationFrame(tick)
      }

      requestAnimationFrame(tick)
    }, delay)

    return () => clearTimeout(timeout)
  }, [inView, from, to, duration, delay])

  const formatted = value
    .toFixed(decimals)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  return (
    <span ref={ref} className={className}>
      {prefix}{formatted}{suffix}
    </span>
  )
}
