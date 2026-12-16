import Header from './Sections/Header/Header'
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
