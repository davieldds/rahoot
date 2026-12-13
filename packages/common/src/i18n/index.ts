import cs from "./cs"
import en from "./en"

export type Messages = typeof en

type Locale = "en" | "cs"
const locales: Record<Locale, Partial<Messages>> = { en, cs }

export function resolveLocale(requested?: string): Locale {
  const locale = requested?.trim().toLowerCase()
  return locale && Object.hasOwn(locales, locale) ? (locale as Locale) : "en"
}

export function getMessages(locale?: string): Messages {
  return { ...en, ...locales[resolveLocale(locale)] }
}
