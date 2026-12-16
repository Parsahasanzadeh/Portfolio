import ThemeProvider from './Context/ThemeContext/ThemeContext'
import Container from './Components/Container/Container'
import Header from './Sections/Header/Header'
import About from './sections/About/About'

export default function App() {
  return (
    <>
      <ThemeProvider>
        <Container>
          <Header />
          <About />
        </Container>
      </ThemeProvider>
    </>
  )
}
