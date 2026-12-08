import PlantillaSeccion from "../components/PlantillaSeccion.jsx";

export default function Usos() {
  return (
    <PlantillaSeccion
      titulo="La IA en la vida cotidiana"
      intro="La inteligencia artificial aparece en herramientas que usamos para comunicarnos, estudiar, movernos, comprar y entretenernos."
      resumen="Muchas aplicaciones incorporan IA para reconocer patrones, ordenar información, personalizar recomendaciones o automatizar tareas. A menudo funciona en segundo plano, por eso no siempre es evidente cuándo está presente."
      bloques={[
        { id: "celular", titulo: "En el celular y la comunicación", parrafos: [
          "Los teléfonos integran funciones que pueden utilizar modelos de IA para reconocer voz, mejorar fotografías, sugerir palabras, organizar imágenes o filtrar llamadas y mensajes.",
          "Los asistentes digitales interpretan instrucciones habladas o escritas y responden mediante servicios que pueden combinar reconocimiento de lenguaje, búsqueda y generación de respuestas."
        ], ejemplo: "El teclado puede sugerir la siguiente palabra según el contexto de lo que estás escribiendo." },
        { id: "escuela", titulo: "En la educación", parrafos: [
          "Las herramientas educativas pueden ayudar a explicar un concepto con otras palabras, practicar idiomas, generar ejercicios, organizar apuntes o adaptar actividades al ritmo de aprendizaje.",
          "Su uso requiere honestidad académica. Es importante comprender el contenido, comprobar los datos y respetar las reglas que establezca cada docente o institución."
        ], puntos: [
          "Practicar con preguntas y ejercicios de repaso.",
          "Solicitar ejemplos alternativos para comprender un tema.",
          "Revisar ortografía y claridad de un borrador propio.",
          "Comparar explicaciones y detectar puntos que todavía no se entienden."
        ] },
        { id: "salud", titulo: "En la salud", parrafos: [
          "En entornos médicos, algunos sistemas ayudan a analizar imágenes, organizar información, detectar señales que merecen revisión o apoyar tareas administrativas.",
          "Estas herramientas no sustituyen el diagnóstico ni el criterio de profesionales de la salud. Sus resultados deben validarse y utilizarse bajo controles adecuados."
        ] },
        { id: "transporte", titulo: "En mapas y transporte", parrafos: [
          "Los servicios de navegación estiman tiempos de llegada, identifican rutas y pueden ajustar recomendaciones según el tráfico. Algunos sistemas también ayudan a planificar logística y mantenimiento.",
          "Las estimaciones pueden cambiar por obras, accidentes, clima o datos incompletos, por lo que conviene prestar atención a las condiciones reales."
        ] },
        { id: "entretenimiento", titulo: "En compras y entretenimiento", parrafos: [
          "Las plataformas de música, video y comercio suelen recomendar contenido o productos a partir de señales como búsquedas, reproducciones, valoraciones y preferencias.",
          "La personalización facilita encontrar opciones, pero también puede limitar la variedad de contenidos que vemos. Explorar otras categorías ayuda a evitar una experiencia demasiado repetitiva."
        ] },
        { id: "trabajo", titulo: "En el trabajo y los servicios", parrafos: [
          "La IA puede apoyar la clasificación de documentos, resumir información, traducir textos, atender consultas frecuentes o detectar patrones en grandes conjuntos de datos.",
          "Automatizar una tarea no elimina la necesidad de supervisión. Las organizaciones deben revisar la seguridad, la exactitud y el impacto de estas herramientas sobre las personas."
        ] }
      ]}
      recuerda="Que una aplicación utilice IA no significa que todas sus recomendaciones sean correctas o convenientes. Revisa los resultados y decide con criterio."
    />
  );
}
