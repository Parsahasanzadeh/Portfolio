import { useContext } from 'react'
import { ThemeContext } from '../../Context/ThemeContext/ThemeContext'

export default function ToggleTheme() {
  const { theme, toggle } = useContext(ThemeContext)

  return (
    <button
      type="button"
      onClick={toggle}
      className="min-h-11 cursor-pointer rounded-lg border border-line bg-card px-4 text-ink"
    >
      Theme: {theme}
    </button>
  )
}
