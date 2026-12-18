import Navbar from '../../Components/Navbar/Navbar'
import Hero from '../../Components/Hero/Hero'

export default function Header({ theme, onToggle }) {
  return (
    <div>
      <>
        <Navbar />
        <Hero />
      </>
    </div>
  )
}
