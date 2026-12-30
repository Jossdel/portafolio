import { useEffect, useState } from "react";
import { perfil } from "../data.js";
import {
  IconDescarga,
  IconFlecha,
  IconGithub,
  IconLinkedin,
} from "./Icons.jsx";

function useHoraLocal(zona) {
  const formato = () =>
    new Intl.DateTimeFormat("es-DO", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: zona,
    }).format(new Date());
  const [hora, setHora] = useState(formato);
  useEffect(() => {
    const id = setInterval(() => setHora(formato()), 15000);
    return () => clearInterval(id);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return hora;
}

export default function Hero() {
  const hora = useHoraLocal(perfil.zonaHoraria);
  const [nombre, ...apellidos] = perfil.nombre.split(" ");

  return (
    <header className="hero" id="inicio">
      <div className="hero-reticula" aria-hidden="true" />

      <div className="hero-superior">
        <span
          className={`estado ${perfil.disponible ? "estado--on" : "estado--off"}`}
        >
          <i className="estado-punto" aria-hidden="true" />
          {perfil.disponible ? perfil.textoDisponible : perfil.textoNoDisponible}
        </span>
        <span className="hero-coordenadas">
          {perfil.ubicacion} · {hora}
        </span>
      </div>

      <div className="hero-principal">
        <div className="hero-titulos">
          <p className="hero-rol">
            <span className="hero-rol-barra" aria-hidden="true" />
            {perfil.rol}
          </p>
          <h1 className="hero-nombre">
            <span className="hero-linea">
              <span>{nombre}</span>
            </span>
            <span className="hero-linea hero-linea--sangria">
              <span>
                {apellidos.join(" ")}
                <em className="hero-punto">.</em>
              </span>
            </span>
          </h1>
        </div>
      </div>

      <div className="hero-inferior">
        <div className="hero-texto">
          <p className="hero-descripcion">{perfil.descripcion}</p>

          <div className="hero-acciones">
            <a href="#proyectos" className="boton boton--primario">
              Ver proyectos
              <IconFlecha />
            </a>
            <a href={perfil.cv} download className="boton boton--fantasma">
              Descargar CV
              <IconDescarga />
            </a>
          </div>

          <div className="hero-redes">
            <a
              href={`https://github.com/${perfil.usuarioGithub}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="icono-enlace"
            >
              <IconGithub />
            </a>
            <a
              href={perfil.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="icono-enlace"
            >
              <IconLinkedin />
            </a>
          </div>
        </div>

        <aside className="consola" aria-label="Resumen del perfil">
          <div className="consola-barra" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>perfil.json</span>
          </div>
          <dl className="consola-cuerpo">
            <div>
              <dt>"rol"</dt>
              <dd>"{perfil.rol}"</dd>
            </div>
            <div>
              <dt>"base"</dt>
              <dd>"{perfil.ubicacion}"</dd>
            </div>
            <div>
              <dt>"hora_local"</dt>
              <dd>"{hora}"</dd>
            </div>
            <div>
              <dt>"enfoque"</dt>
              <dd>["full stack", "apis", "web"]</dd>
            </div>
            <div>
              <dt>"disponible"</dt>
              <dd className={perfil.disponible ? "is-true" : "is-false"}>
                {String(perfil.disponible)}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </header>
  );
}
