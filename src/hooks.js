import { useEffect } from "react";

/** Actualiza el título de la pestaña según la pantalla. */
export function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · intelArti` : "intelArti · Inteligencia artificial explicada para todos";
  }, [titulo]);
}

/** Quita mayúsculas y acentos para comparar textos. */
export const normalizar = (t) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
