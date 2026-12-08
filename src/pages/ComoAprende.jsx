import PlantillaSeccion from "../components/PlantillaSeccion.jsx";

export default function ComoAprende() {
  return (
    <PlantillaSeccion
      titulo="¿Cómo aprende una inteligencia artificial?"
      intro="Muchos sistemas actuales utilizan aprendizaje automático: métodos que encuentran relaciones en los datos para realizar predicciones o tomar decisiones."
      resumen="Durante el entrenamiento, un modelo procesa ejemplos y ajusta sus parámetros para reducir errores. Después se evalúa con datos que no utilizó para aprender, con el fin de comprobar si puede responder ante casos nuevos."
      bloques={[
        { id: "datos", titulo: "1. Los datos: ejemplos para aprender", parrafos: [
          "Los datos son la materia prima de muchos sistemas de IA. Pueden ser fotografías, grabaciones, textos, mediciones, historiales o registros organizados en tablas.",
          "La calidad de los datos importa tanto como su cantidad. Si los ejemplos contienen errores, están incompletos o representan solo a una parte de la población, el modelo puede aprender patrones poco útiles."
        ], puntos: [
          { titulo: "Cantidad:", texto: "debe ser suficiente para la tarea y la variedad de situaciones." },
          { titulo: "Calidad:", texto: "los registros deben ser relevantes y estar razonablemente limpios." },
          { titulo: "Representación:", texto: "los ejemplos deben contemplar distintos casos y contextos." },
          { titulo: "Permisos:", texto: "los datos deben obtenerse y utilizarse respetando la privacidad y las normas aplicables." }
        ], ejemplo: "Para reconocer perros y gatos, el sistema necesita fotografías variadas, no imágenes tomadas siempre desde el mismo ángulo." },
        { id: "modelo", titulo: "2. El modelo: una estructura que encuentra patrones", parrafos: [
          "Un modelo es una representación matemática que procesa entradas y calcula una salida. Durante el aprendizaje se ajustan valores internos, conocidos como parámetros, para que sus resultados se acerquen al objetivo.",
          "Existen modelos sencillos y otros con muchas capas y parámetros. La elección depende del problema, los recursos disponibles y el nivel de precisión necesario."
        ] },
        { id: "entrenamiento", titulo: "3. Entrenamiento: practicar y ajustar", parrafos: [
          "En el entrenamiento, el sistema recibe ejemplos y produce resultados. Una función de pérdida estima qué tan lejos está la respuesta del objetivo; un procedimiento de optimización modifica los parámetros para reducir ese error.",
          "Este proceso se repite muchas veces. El objetivo no es memorizar cada ejemplo, sino aprender relaciones que puedan ser útiles al recibir datos diferentes."
        ], ejemplo: "Un modelo que aprende a identificar correos no deseados analiza ejemplos etiquetados y ajusta su comportamiento para reconocer señales similares en mensajes nuevos." },
        { id: "evaluacion", titulo: "4. Evaluación: comprobar antes de utilizar", parrafos: [
          "Después del entrenamiento, se prueba el modelo con datos separados. Así se observa si funciona con ejemplos que no ha visto y se detectan errores que podrían pasar desapercibidos durante la práctica.",
          "La evaluación debe considerar distintos grupos y escenarios. Una buena cifra general no siempre revela fallos importantes en situaciones particulares."
        ], puntos: [
          "Precisión: qué proporción de las predicciones realizadas fue correcta.",
          "Errores: qué tipos de casos confunde el sistema.",
          "Equidad: si el rendimiento cambia injustificadamente entre grupos.",
          "Robustez: si mantiene un comportamiento adecuado ante variaciones de los datos."
        ] },
        { id: "uso", titulo: "5. Uso y mejora continua", parrafos: [
          "Una vez evaluado, el modelo puede integrarse en una aplicación o servicio. Su desempeño debe vigilarse porque el contexto y los datos pueden cambiar con el tiempo.",
          "Cuando se detectan problemas, puede ser necesario corregir los datos, ajustar el modelo, modificar el proceso o incluso dejar de utilizarlo."
        ] }
      ]}
      recuerda="Un modelo no aprende como un estudiante humano. Ajusta parámetros a partir de ejemplos y necesita evaluación para saber si sus resultados son confiables."
    />
  );
}
