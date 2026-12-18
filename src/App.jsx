import ThemeProvider from './Context/ThemeContext/ThemeContext'
import Container from './Components/Container/Container'
import Header from './Sections/Header/Header'
import About from './sections/About/About'
import Projects from './sections/Projects/Projects'
import SkillsList from './sections/SkillsList/SkillsList'

export default function App() {
  return (
    <>
      <ThemeProvider>
        <Container>
          <Header />
          <About />
          <Projects />
          <SkillsList />
        </Container>
      </ThemeProvider>
    </>
  )
}
