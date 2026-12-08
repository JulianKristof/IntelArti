import { Link } from "react-router-dom";

export default function Tarjeta({ nombre, resumen, ruta, numero = "01", icono = "✳" }) {
  return (
    <article className="tarjeta">
      <div className="tarjeta__superior"><span className="tarjeta__icono" aria-hidden="true">{icono}</span><span className="tarjeta__numero">{numero}</span></div>
      <h3>{nombre}</h3>
      <p>{resumen}</p>
      <Link to={ruta} aria-label={`Ver más sobre ${nombre}`}>Explorar apartado <span aria-hidden="true">→</span></Link>
    </article>
  );
}
