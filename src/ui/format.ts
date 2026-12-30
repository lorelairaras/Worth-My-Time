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

export const hours = (minutes: number) => `${count(minutes / 60, 1)} h`
export const plural = (n: number, one: string, many = `${one}s`) =>
  `${count(n)} ${n === 1 ? one : many}`
