import type { Centavos } from '../engine/payroll'

export const count = (n: number, places = 2) =>
  n.toLocaleString('en-PH', { maximumFractionDigits: places })

/** Peso text from centavos. Uses a true minus sign and never shows "−₱0". */
export function peso(centavos: Centavos, places: 0 | 2 = 0) {
  const text = (Math.abs(centavos) / 100).toLocaleString('en-PH', {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  })
  const isZero = !/[1-9]/.test(text)
  return `${centavos < 0 && !isZero ? '−' : ''}₱${text}`
}

/** Pesos as typed, such as 45000 or 850.5. */
export const pesos = (amount: number) => peso(Math.round(amount * 100), amount % 1 ? 2 : 0)
