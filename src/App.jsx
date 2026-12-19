import ThemeProvider from './Context/ThemeContext/ThemeContext'
import Container from './Components/Container/Container'
import Header from './sections/Header/Header'
import About from './sections/About/About'
import Projects from './sections/Projects/Projects'
import SkillsList from './sections/SkillsList/SkillsList'
import Contact from './sections/Contact/Contact'
import Footer from './sections/Footer/Footer'

export default function App() {
  return (
    <>
      <ThemeProvider>
        <Container>
          <Header />
          <About />
          <Projects />
          <SkillsList />
          <Contact />
          <Footer />
        </Container>
      </ThemeProvider>
    </>
  )
}
