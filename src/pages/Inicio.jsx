import { Link } from "react-router-dom";
import Tarjeta from "../components/Tarjeta.jsx";
import Recuadro from "../components/Recuadro.jsx";
import Aviso from "../components/Aviso.jsx";
import { TEMAS } from "../data/temas.js";
import { datoDelDia } from "../data/datos-del-dia.js";
import { useTitulo } from "../hooks.js";

const PASOS = [
  { numero: "01", titulo: "Recibe información", texto: "El sistema obtiene ejemplos, instrucciones o datos de entrada." },
  { numero: "02", titulo: "Busca patrones", texto: "El modelo utiliza lo aprendido para relacionar la información." },
  { numero: "03", titulo: "Genera una salida", texto: "Produce una predicción, recomendación, clasificación o respuesta." },
];

const CONSEJOS = [
  ["Pregunta y verifica", "Pide explicaciones, compara la respuesta con otras fuentes y comprueba los datos importantes."],
  ["Protege tu información", "Evita compartir contraseñas, direcciones, documentos privados o datos personales."],
  ["Usa tu criterio", "La IA puede ayudarte a explorar ideas, pero las decisiones y la responsabilidad siguen siendo humanas."],
];

export default function Inicio() {
  useTitulo("");
  return (
    <>
      <section className="hero contenedor" aria-labelledby="hero-titulo">
        <div className="hero__texto">
          <span className="etiqueta">Guía introductoria · Tecnología para todos</span>
          <h1 id="hero-titulo">La inteligencia artificial explicada de forma sencilla.</h1>
          <p>Descubre qué es la IA, cómo aprende, dónde la encontramos y qué debemos considerar para utilizarla de manera crítica, segura y responsable.</p>
          <div className="hero__botones">
            <a className="boton boton--primario" href="#explora">Comenzar a explorar</a>
            <Link className="boton boton--secundario" to="/acerca">Conocer el proyecto</Link>
          </div>
        </div>
        <div className="hero__visual" aria-label="Representación del proceso de inteligencia artificial">
          <div className="hero__visual-kicker">De la información a las ideas</div>
          <ol className="flujo">
            <li><span>01</span>Datos</li>
            <li className="flujo__flecha" aria-hidden="true">→</li>
            <li><span>02</span>Modelo</li>
            <li className="flujo__flecha" aria-hidden="true">→</li>
            <li className="flujo__resultado"><span>03</span>Resultado</li>
          </ol>
          <p>Un proceso que transforma ejemplos en respuestas útiles, aunque no infalibles.</p>
        </div>
      </section>

      <section className="franja contenedor" aria-label="Presentación">
        <div><strong>Aprende</strong><span>Conceptos sin tecnicismos</span></div>
        <div><strong>Identifica</strong><span>Aplicaciones en tu entorno</span></div>
        <div><strong>Reflexiona</strong><span>Beneficios y riesgos reales</span></div>
      </section>

      <section className="contenedor seccion-inicio" id="explora" aria-labelledby="explora-titulo">
        <div className="encabezado-seccion">
          <span className="etiqueta">Ruta de aprendizaje</span>
          <h2 id="explora-titulo">Explora los temas principales</h2>
          <p>Avanza a tu ritmo. Cada apartado presenta conceptos, ejemplos y recomendaciones para comprender mejor esta tecnología.</p>
        </div>
        <div className="tarjetas">
          {TEMAS.map((t, i) => <Tarjeta key={t.ruta} {...t} numero={String(i + 1).padStart(2, "0")} />)}
        </div>
      </section>

      <section className="seccion-tinta">
        <div className="contenedor seccion-inicio">
          <div className="encabezado-seccion encabezado-seccion--claro">
            <span className="etiqueta">En pocas palabras</span>
            <h2>¿Cómo funciona una IA?</h2>
            <p>Los sistemas de inteligencia artificial procesan información mediante modelos y métodos matemáticos. El proceso cambia según la tarea, pero esta secuencia ayuda a entender la idea general.</p>
          </div>
          <div className="pasos">
            {PASOS.map((p) => (
              <article className="paso" key={p.numero}>
                <span className="paso__numero">{p.numero}</span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </article>
            ))}
          </div>
          <p className="nota-clara">Importante: no todos los sistemas funcionan igual y una respuesta convincente no siempre es correcta.</p>
        </div>
      </section>

      <section className="contenedor seccion-inicio">
        <div className="dos-columnas">
          <div>
            <span className="etiqueta">Uso consciente</span>
            <h2>La mejor herramienta es la que utilizas con criterio.</h2>
            <p className="texto-destacado">La IA puede ahorrar tiempo y abrir posibilidades, pero también puede cometer errores, reproducir sesgos o manejar información de formas que no esperamos.</p>
            <Link className="enlace-flecha" to="/etica-seguridad">Aprende a usarla responsablemente →</Link>
          </div>
          <div className="consejos">
            {CONSEJOS.map(([titulo, texto], i) => (
              <article className="consejo" key={titulo}>
                <span>0{i + 1}</span><div><h3>{titulo}</h3><p>{texto}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contenedor avisos">
        <Recuadro tipo="recuerda" titulo="Idea para recordar">{datoDelDia()}</Recuadro>
        <Aviso />
      </section>
    </>
  );
}
