import { createContext, useContext, useState } from 'react'

const CURRENCIES = {
  USD: { code: 'USD', symbol: '$',  name: 'US Dollar',     rate: 1,       locale: 'en-US' },
  NGN: { code: 'NGN', symbol: '₦', name: 'Nigerian Naira', rate: 1620,    locale: 'en-NG' },
}

const CurrencyContext = createContext(null)

export function CurrencyProvider({ children }) {
  const [currencyCode, setCurrencyCode] = useState('USD')
  const currency = CURRENCIES[currencyCode]

  /** Format a USD amount into the selected currency */
  function fmt(usdAmount, opts = {}) {
    const { decimals = 2, compact = false } = opts
    const converted = usdAmount * currency.rate

    if (compact && Math.abs(converted) >= 1_000_000) {
      const m = converted / 1_000_000
      return `${currency.symbol}${m.toFixed(1)}M`
    }
    if (compact && Math.abs(converted) >= 1_000) {
      const k = converted / 1_000
      return `${currency.symbol}${k.toFixed(1)}K`
    }

    return currency.symbol + converted.toLocaleString(currency.locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  }

  /** Format with explicit sign (+/-) */
  function fmtSigned(usdAmount, opts = {}) {
    const abs = fmt(Math.abs(usdAmount), opts)
    return usdAmount >= 0 ? '+' + abs : '-' + abs
  }

  return (
    <CurrencyContext.Provider value={{ currency, currencyCode, setCurrencyCode, CURRENCIES, fmt, fmtSigned }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be inside CurrencyProvider')
  return ctx
}
