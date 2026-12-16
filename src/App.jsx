import Header from './sections/Header/Header'
import ThemeProvider from './Context/ThemeContext/ThemeContext'

export default function App() {
  return (
    <>
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    </>
  )
}
