import Recuadro from "./Recuadro.jsx";
import { useTitulo } from "../hooks.js";

/** Plantilla de contenido con índice lateral opcional y bloques desarrollados. */
export default function PlantillaSeccion({
  titulo,
  intro,
  resumen,
  bloques = [],
  recuerda,
  idRecuerda = "recuerda",
  indice,
  children,
}) {
  useTitulo(titulo);
  const entradas = [
    ...(indice ?? bloques.map((b) => ({ id: b.id, titulo: b.titulo }))),
    { id: idRecuerda, titulo: "Para recordar" },
  ];

  return (
    <div className="contenedor pagina">
      <article className="pagina__contenido">
        <span className="etiqueta">IntelArti · Aprende y comprende</span>
        <h1>{titulo}</h1>
        <p className="pagina__intro">{intro}</p>
        <Recuadro tipo="resumen" titulo="En resumen">{resumen}</Recuadro>
        {children}
        {bloques.map((b, i) => (
          <section key={b.id} id={b.id} className="bloque-contenido" aria-labelledby={`${b.id}-t`}>
            <div className="bloque-contenido__encabezado">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h2 id={`${b.id}-t`}>{b.titulo}</h2>
            </div>
            {b.parrafos ? b.parrafos.map((p, j) => <p key={j}>{p}</p>) : <p>{b.texto}</p>}
            {b.puntos && (
              <ul className="lista-detalle">
                {b.puntos.map((p, j) => <li key={j}>{typeof p === "string" ? p : <><strong>{p.titulo}</strong> {p.texto}</>}</li>)}
              </ul>
            )}
            {b.ejemplo && <div className="ejemplo"><strong>Ejemplo:</strong> {b.ejemplo}</div>}
            {b.nota && <p className="texto-nota">{b.nota}</p>}
          </section>
        ))}
        <Recuadro tipo="recuerda" titulo="Para recordar" id={idRecuerda}>{recuerda}</Recuadro>
      </article>

      <nav className="indice" aria-label="En esta página">
        <h2>En esta página</h2>
        <ul>
          {entradas.map((e) => <li key={e.id}><a href={`#${e.id}`}>{e.titulo}</a></li>)}
        </ul>
        <div className="indice__nota">Puedes recorrer cada sección para consultar los conceptos más importantes.</div>
      </nav>
    </div>
  );
}
