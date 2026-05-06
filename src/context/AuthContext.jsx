import { createContext, useContext, useState } from 'react'

const AuthCtx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('rg-user') ?? 'null') } catch { return null }
  })

  const login = (email) => {
    const u = {
      email,
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      accountId: 'RG-29471',
      joinedDate: new Date().toISOString(),
    }
    try { localStorage.setItem('rg-user', JSON.stringify(u)) } catch {}
    setUser(u)
    return u
  }

  const register = (name, email) => {
    const u = {
      email,
      name,
      accountId: `RG-${Math.floor(10000 + Math.random() * 90000)}`,
      joinedDate: new Date().toISOString(),
    }
    try { localStorage.setItem('rg-user', JSON.stringify(u)) } catch {}
    setUser(u)
    return u
  }

  const logout = () => {
    try { localStorage.removeItem('rg-user') } catch {}
    setUser(null)
  }

  return (
    <AuthCtx.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthCtx.Provider>
  )
}

export const useAuth = () => useContext(AuthCtx)
