import Container from '../../Components/Container/Container'
import Navbar from '../../Components/Navbar/Navbar'

export default function Header({ theme, onToggle }) {
  return (
    <div>
      <Container>
        <Navbar />
      </Container>
    </div>
  )
}
