export const dicts = {
  fa: { brand: 'دیدگر پرو', tagline: 'پلتفرمی لوکس و هوشمند' },
  en: { brand: 'Didgar Pro', tagline: 'A luxury AI platform for creation & growth' }
}
export function t(locale: 'fa'|'en', key: string) {
  return dicts[locale]?.[key] || dicts['en'][key] || key
}
