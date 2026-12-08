import PlantillaSeccion from "../components/PlantillaSeccion.jsx";

export default function QueEsIA() {
  return (
    <PlantillaSeccion
      titulo="¿Qué es la inteligencia artificial?"
      intro="Una tecnología que permite a las computadoras realizar tareas que asociamos con capacidades humanas, como reconocer imágenes, comprender lenguaje o hacer predicciones."
      resumen="La inteligencia artificial (IA) es un campo de la informática que desarrolla sistemas capaces de realizar tareas a partir de datos, reglas o modelos. No significa que una máquina tenga conciencia o piense exactamente como una persona."
      bloques={[
        { id: "definicion", titulo: "Una definición sencilla", parrafos: [
          "La IA reúne técnicas que permiten que un programa analice información y produzca resultados relacionados con una tarea. Por ejemplo, puede identificar objetos en una fotografía, recomendar una canción o convertir voz en texto.",
          "En lugar de seguir únicamente instrucciones rígidas para cada situación, algunos sistemas encuentran patrones en ejemplos y utilizan esos patrones para responder ante información nueva."
        ], ejemplo: "Cuando una aplicación reconoce el rostro de una persona en una fotografía, utiliza un modelo entrenado para detectar características visuales." },
        { id: "historia", titulo: "Un campo que ha evolucionado", parrafos: [
          "La idea de construir máquinas capaces de resolver problemas ha acompañado a la informática desde sus primeras décadas. Con el tiempo aumentaron la capacidad de cómputo, la disponibilidad de datos y el desarrollo de algoritmos.",
          "En años recientes, el aprendizaje profundo y los modelos generativos han impulsado herramientas capaces de producir texto, imágenes, audio y código. Estos avances no aparecieron de un día para otro: son resultado de décadas de investigación."
        ] },
        { id: "caracteristicas", titulo: "¿Qué puede hacer?", puntos: [
          { titulo: "Reconocer:", texto: "identificar patrones en imágenes, sonidos o documentos." },
          { titulo: "Predecir:", texto: "estimar resultados a partir de información previa." },
          { titulo: "Recomendar:", texto: "ordenar opciones según patrones de uso o preferencias." },
          { titulo: "Generar:", texto: "crear contenido nuevo a partir de instrucciones y ejemplos aprendidos." },
          { titulo: "Clasificar:", texto: "agrupar información en categorías, como mensajes deseados y no deseados." }
        ] },
        { id: "tipos", titulo: "Tipos y enfoques de IA", parrafos: [
          "La mayoría de las herramientas que utilizamos hoy son sistemas especializados: están diseñados para tareas concretas. Un traductor, un recomendador y un detector de objetos resuelven problemas distintos.",
          "La llamada inteligencia artificial general describe una capacidad amplia y flexible comparable a la humana en muchas tareas. Es un concepto de investigación y debate; no debe confundirse con las herramientas especializadas disponibles actualmente."
        ], puntos: [
          { titulo: "IA estrecha o especializada:", texto: "se enfoca en una o varias tareas delimitadas." },
          { titulo: "IA generativa:", texto: "produce contenido como texto, imágenes, audio o código." }
        ] },
        { id: "limites", titulo: "Lo que la IA no garantiza", parrafos: [
          "Una respuesta puede sonar segura y aun así contener errores. Un sistema puede interpretar mal una instrucción, utilizar información desactualizada o producir resultados que no corresponden a la realidad.",
          "La IA tampoco posee automáticamente sentido común, experiencias personales, valores o comprensión humana. Sus resultados dependen de su diseño, sus datos y la forma en que se utiliza."
        ] }
      ]}
      recuerda="La inteligencia artificial es una herramienta tecnológica: puede ser muy útil, pero necesita supervisión, contexto y evaluación humana."
    />
  );
}
