import { useState } from "react";
import { perfil } from "../data.js";

export default function Contact() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });

  function actualizar(campo) {
    return (evento) =>
      setForm((prev) => ({ ...prev, [campo]: evento.target.value }));
  }

  function enviar(evento) {
    evento.preventDefault();
    const asunto = encodeURIComponent(
      `Contacto desde el portafolio — ${form.nombre}`,
    );
    const cuerpo = encodeURIComponent(
      `${form.mensaje}\n\n— ${form.nombre} (${form.email})`,
    );
    window.location.href = `mailto:${perfil.email}?subject=${asunto}&body=${cuerpo}`;
  }

  return (
    <section
      className="contacto"
      id="contacto"
      aria-labelledby="contacto-titulo"
    >
      <h2 className="seccion-titulo" id="contacto-titulo">
        Hablemos
      </h2>
      <p className="contacto-intro">
        ¿Tienes un proyecto en mente? Escríbeme y te respondo lo antes posible.
      </p>

      <form className="contacto-form" onSubmit={enviar}>
        <div className="contacto-campo">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            type="text"
            required
            value={form.nombre}
            onChange={actualizar("nombre")}
          />
        </div>
        <div className="contacto-campo">
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={actualizar("email")}
          />
        </div>
        <div className="contacto-campo">
          <label htmlFor="mensaje">Mensaje</label>
          <textarea
            id="mensaje"
            rows="4"
            required
            value={form.mensaje}
            onChange={actualizar("mensaje")}
          />
        </div>
        <button type="submit" className="contacto-boton">
          Enviar mensaje
        </button>
      </form>

      <div className="contacto-links">
        <a href={`mailto:${perfil.email}`}>Email</a>
        <a
          href={`https://github.com/${perfil.usuarioGithub}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href={`https://${perfil.linkedin}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
