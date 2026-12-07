import type { Lang } from '../text'
import type { Wine } from './data'

const locale = (lang: Lang) => (lang === 'pt' ? 'pt-PT' : 'en-GB')
export const money = (cents: number, lang: Lang) =>
  new Intl.NumberFormat(locale(lang), { style: 'currency', currency: 'EUR' }).format(cents / 100)
export const size = (ml: number, lang: Lang) =>
  ml >= 1000 ? `${new Intl.NumberFormat(locale(lang)).format(ml / 1000)} l` : `${ml} ml`
export const percent = (tenths: number, lang: Lang) => `${new Intl.NumberFormat(locale(lang)).format(tenths / 10)}%`
export const text = (t: { pt?: string; en?: string } | null, lang: Lang) => t?.[lang] ?? t?.[lang === 'pt' ? 'en' : 'pt'] ?? null
export const cheapest = (w: Wine) => [...w.offers].sort((a, b) => a.cents - b.cents)[0]
export const mb = (bytes: number, lang: Lang) =>
  new Intl.NumberFormat(locale(lang), { maximumFractionDigits: 1 }).format(Math.ceil((bytes / 1048576) * 10) / 10)
