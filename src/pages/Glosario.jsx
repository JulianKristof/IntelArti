import PlantillaSeccion from "../components/PlantillaSeccion.jsx";
import { GLOSARIO } from "../data/glosario.js";
import { useTitulo } from "../hooks.js";

export default function Glosario() {
  useTitulo("Glosario");
  return (
    <PlantillaSeccion
      titulo="Glosario de inteligencia artificial"
      intro="Un vocabulario de consulta para comprender palabras que aparecen al hablar de inteligencia artificial, datos y aprendizaje automático."
      resumen="Estos conceptos te ayudarán a seguir las explicaciones de los demás apartados. Las definiciones son introductorias y buscan explicar cada término con lenguaje sencillo."
      recuerda="Si encuentras una palabra técnica que no conoces, identifica primero cómo se utiliza dentro del contexto."
      bloques={[]}
    >
      <div className="glosario-intro"><strong>{GLOSARIO.length} conceptos esenciales</strong><span>Consulta las definiciones de la A a la Z.</span></div>
      <dl className="glosario">
        {GLOSARIO.map((t) => (
          <div key={t.id} id={t.id} className="glosario__fila">
            <dt>{t.termino}</dt>
            <dd>{t.definicion}</dd>
          </div>
        ))}
      </dl>
    </PlantillaSeccion>
  );
}
