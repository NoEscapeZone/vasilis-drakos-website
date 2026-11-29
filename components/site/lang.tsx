'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

export type Lang = 'en' | 'el'
export type Tr = { en: string; el: string }

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (v: Tr) => string }>({
  lang: 'en',
  setLang: () => {},
  t: (v) => v.en,
})

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    const saved = localStorage.getItem('lang')
    if (saved === 'el') setLangState('el')
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    localStorage.setItem('lang', l)
  }, [])

  const t = useCallback((v: Tr) => v[lang], [lang])

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

export function LangSwitch() {
  const { lang, setLang } = useLang()
  const options: { code: Lang; flag: string; label: string }[] = [
    { code: 'en', flag: 'gb', label: 'English' },
    { code: 'el', flag: 'gr', label: 'Ελληνικά' },
  ]
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      {options.map((o) => (
        <button
          key={o.code}
          type="button"
          className={`lang-btn ${lang === o.code ? 'active' : ''}`}
          onClick={() => setLang(o.code)}
          aria-pressed={lang === o.code}
          aria-label={o.label}
          title={o.label}
        >
          <img src={`https://flagcdn.com/w40/${o.flag}.png`} alt="" width={22} height={16} />
        </button>
      ))}
    </div>
  )
}
