import { useEffect } from "react";

// Anima la entrada de los elementos con [data-reveal] al entrar en pantalla.
// data-reveal-delay="1..3" escalona elementos vecinos.
// Un MutationObserver vigila elementos añadidos después (p. ej. recarga en caliente).
export default function useReveal() {
  useEffect(() => {
    const mostrar = (el) => el.classList.add("is-visible");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach(mostrar);
      return;
    }

    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((en) => {
          if (en.isIntersecting) {
            mostrar(en.target);
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const observarPendientes = () =>
      document
        .querySelectorAll("[data-reveal]:not(.is-visible)")
        .forEach((el) => io.observe(el));

    observarPendientes();
    const mo = new MutationObserver(observarPendientes);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
