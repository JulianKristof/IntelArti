import { Link } from "react-router-dom";
import { useTitulo } from "../hooks.js";

export default function NoEncontrada() {
  useTitulo("Página no encontrada");
  return (
    <section className="contenedor error404">
      <h1>
        <span aria-hidden="true">404</span>
        <span className="visualmente-oculto">Error 404</span>
      </h1>
      <p>Esta página no existe o cambió de lugar.</p>
      <Link className="boton boton--primario" to="/">Volver al inicio</Link>
    </section>
  );
}
