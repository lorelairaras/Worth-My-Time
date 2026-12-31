import { createContext, useContext } from 'react'
import { en, type Text } from './en'
import { fil } from './fil'

export { en, type Text }

/** To add a language, add its file here and TypeScript will list what is missing. */
export const languages = {
  en: { name: 'English', text: en },
  fil: { name: 'Filipino', text: fil },
} as const
export type Language = keyof typeof languages

export const TextContext = createContext<Text>(en)
export const useText = () => useContext(TextContext)
