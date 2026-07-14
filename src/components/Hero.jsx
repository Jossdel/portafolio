import { perfil } from '../data.js'

export default function Hero() {
  return (
    <header className="hero" id="inicio">
      <p className="hero-eyebrow">
        {perfil.ubicacion} {perfil.disponible && '· Disponible para nuevos proyectos'}
      </p>
      <h1 className="hero-nombre">{perfil.nombre}</h1>
      <p className="hero-rol">{perfil.rol}</p>
      <p className="hero-bio">{perfil.bio}</p>
      <div className="hero-links">
        <a href={`https://github.com/${perfil.usuarioGithub}`} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={`https://${perfil.linkedin}`} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </div>
    </header>
  )
}
