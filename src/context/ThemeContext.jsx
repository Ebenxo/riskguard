import { createContext, useContext, useState, useEffect } from 'react'

const ThemeCtx = createContext({ theme: 'dark', toggle: () => {} })

const DARK  = { bg: '#0B0F14', color: '#F8FAFC' }
const LIGHT = { bg: '#F8FAFC', color: '#0F172A' }

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('rg-theme') ?? 'dark' } catch { return 'dark' }
  })

  useEffect(() => {
    const { bg, color } = theme === 'light' ? LIGHT : DARK
    // Set data-theme for CSS component overrides
    document.documentElement.setAttribute('data-theme', theme)
    // Drive body colours directly — avoids @layer base cascade fight
    document.body.style.backgroundColor = bg
    document.body.style.color           = color
    try { localStorage.setItem('rg-theme', theme) } catch {}
  }, [theme])

  const toggle = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeCtx.Provider value={{ theme, toggle }}>
      {children}
    </ThemeCtx.Provider>
  )
}

export const useTheme = () => useContext(ThemeCtx)
