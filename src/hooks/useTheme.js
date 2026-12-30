import { useCallback, useState } from "react";

const CLAVE = "tema";

function aplicar(tema) {
  const root = document.documentElement;
  root.dataset.theme = tema;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", tema === "light" ? "#F5F6F8" : "#090B10");
  try {
    localStorage.setItem(CLAVE, tema);
  } catch {
    /* almacenamiento no disponible: el tema solo dura esta visita */
  }
}

// Tema oscuro por defecto; la preferencia se guarda en localStorage.
// index.html aplica el tema guardado antes del primer pintado.
export default function useTheme() {
  const [tema, setTema] = useState(
    () => document.documentElement.dataset.theme || "dark",
  );

  const alternar = useCallback(
    (evento) => {
      const siguiente = tema === "dark" ? "light" : "dark";
      const root = document.documentElement;
      const reducido = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Con View Transitions: círculo que crece desde el botón
      if (document.startViewTransition && !reducido && evento) {
        const r = evento.currentTarget.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        const radio = Math.hypot(
          Math.max(x, innerWidth - x),
          Math.max(y, innerHeight - y),
        );
        const transicion = document.startViewTransition(() => {
          aplicar(siguiente);
          setTema(siguiente);
        });
        transicion.ready.then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radio}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 600,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        });
        return;
      }

      // Respaldo: fundido de colores
      root.classList.add("tema-transicion");
      aplicar(siguiente);
      setTema(siguiente);
      setTimeout(() => root.classList.remove("tema-transicion"), 500);
    },
    [tema],
  );

  return { tema, alternar };
}
