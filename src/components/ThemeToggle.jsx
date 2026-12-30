import useTheme from "../hooks/useTheme.js";
import { IconLuna, IconSol } from "./Icons.jsx";

export default function ThemeToggle() {
  const { tema, alternar } = useTheme();
  const oscuro = tema === "dark";

  return (
    <button
      type="button"
      className="tema-toggle"
      onClick={alternar}
      aria-label={oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={oscuro ? "Modo claro" : "Modo oscuro"}
    >
      <span className={`tema-icono ${oscuro ? "is-activo" : ""}`}>
        <IconLuna />
      </span>
      <span className={`tema-icono ${!oscuro ? "is-activo" : ""}`}>
        <IconSol />
      </span>
      <span className="tema-perilla" data-tema={tema} aria-hidden="true" />
    </button>
  );
}
