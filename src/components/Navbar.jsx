const enlaces = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#tecnologias', label: 'Tecnologías' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#contacto', label: 'Contacto' }
]

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#inicio" className="navbar-marca">Portafolio</a>
      <ul className="navbar-links">
        {enlaces.map((e) => (
          <li key={e.href}>
            <a href={e.href}>{e.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
