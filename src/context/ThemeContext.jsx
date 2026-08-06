import { useCallback, useMemo, useState } from 'react'
import { ThemeContext } from './theme-context'

function getInitialTheme() {
  const appliedTheme = document.documentElement.dataset.theme
  if (appliedTheme === 'light' || appliedTheme === 'dark') return appliedTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = nextTheme
      localStorage.setItem('portfolio-theme', nextTheme)
      return nextTheme
    })
  }, [])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
