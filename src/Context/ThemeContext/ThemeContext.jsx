import { createContext } from 'react'
import { useTheme } from '../../Hooks/useTheme'

export const ThemeContext = createContext(null)

export default function ThemeProvider({ children }) {
  const value = useTheme() // {theme, toggle}

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
