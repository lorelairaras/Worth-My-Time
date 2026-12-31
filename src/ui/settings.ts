import { useEffect, useState } from 'react'
import { languages, type Language } from '../text'

export const themes = ['light', 'dark'] as const
export type Theme = (typeof themes)[number]

const darkDevice = () => window.matchMedia('(prefers-color-scheme: dark)')
const inAddress = () => new URLSearchParams(window.location.search)

/**
 * Language and colours. They live in the page address, such as ?lang=fil&theme=dark,
 * so a reload or a bookmark keeps them and nothing is stored on the device.
 */
export function useSettings() {
  const [language, setLanguage] = useState<Language>(() =>
    inAddress().get('lang') === 'fil' ? 'fil' : 'en'
  )
  const [chosen, setChosen] = useState<Theme | undefined>(() =>
    themes.find((theme) => theme === inAddress().get('theme'))
  )
  // Until someone chooses, follow the device.
  const [deviceIsDark, setDeviceIsDark] = useState(() => darkDevice().matches)
  const theme = chosen ?? (deviceIsDark ? 'dark' : 'light')

  useEffect(() => {
    const device = darkDevice()
    const update = () => setDeviceIsDark(device.matches)
    device.addEventListener('change', update)
    return () => device.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en-PH' : language
    document.title = languages[language].text.title
  }, [language])

  const remember = (name: string, value: string) => {
    const address = new URL(window.location.href)
    address.searchParams.set(name, value)
    window.history.replaceState(null, '', address)
  }
  return {
    language,
    theme,
    chooseLanguage: (next: Language) => {
      setLanguage(next)
      remember('lang', next)
    },
    chooseTheme: (next: Theme) => {
      setChosen(next)
      remember('theme', next)
    },
  }
}
