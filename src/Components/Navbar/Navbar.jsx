import ToggleTheme from '../ToggleTheme/ToggleTheme'

export default function Navbar({ theme, onToggle }) {
  const links = ['about', 'projects', 'skills', 'contact']

  return (
    <div className="my-6 flex flex-wrap items-center justify-between">
      <div className="my-2">
        <h1 className="font-extrabold">parsa@portfolio:~$</h1>
      </div>
      <nav className="my-2">
        <ul className="flex flex-wrap items-center gap-6 text-accent">
          {links.map((link) => {
            return (
              <a
                key={link}
                href={`#${link}`}
                className="transition-all duration-200 hover:underline"
              >
                ./{link}
              </a>
            )
          })}
          <li>
            <ToggleTheme> </ToggleTheme>
          </li>
        </ul>
      </nav>
    </div>
  )
}
