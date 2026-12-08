import PlantillaSeccion from "../components/PlantillaSeccion.jsx";

export default function Etica() {
  return (
    <PlantillaSeccion
      titulo="Ética, seguridad y uso responsable"
      intro="Comprender cómo funciona la IA también implica reconocer sus límites y pensar en las consecuencias de utilizarla."
      resumen="Los sistemas de IA pueden facilitar actividades, pero también generar errores, reproducir prejuicios, afectar la privacidad o utilizarse para engañar. Un uso responsable combina tecnología, transparencia, supervisión y respeto por las personas."
      bloques={[
        { id: "sesgos", titulo: "Sesgos y discriminación", parrafos: [
          "Un sesgo aparece cuando los datos, el diseño o la forma de aplicar un sistema favorecen ciertos resultados de manera injusta. Si los ejemplos de entrenamiento no representan a todas las personas, el modelo puede funcionar peor para algunos grupos.",
          "No basta con que un sistema parezca neutral. Es necesario revisar qué datos utiliza, cómo se evalúa y quién puede verse afectado por sus decisiones."
        ], ejemplo: "Si un sistema se entrena con ejemplos que representan principalmente a un solo grupo, podría reconocer peor a personas que no aparecen suficientemente en esos datos." },
        { id: "privacidad", titulo: "Privacidad y protección de datos", parrafos: [
          "Algunas herramientas almacenan instrucciones, archivos o datos que las personas comparten. Antes de utilizarlas conviene leer sus políticas, revisar sus controles y comprender qué información se conserva.",
          "Evita introducir contraseñas, números de identificación, datos bancarios, expedientes, direcciones privadas o información confidencial. En contextos escolares y laborales, respeta también las reglas de tu institución."
        ], puntos: [
          "Comparte únicamente la información necesaria.",
          "Utiliza configuraciones de privacidad cuando estén disponibles.",
          "No subas documentos de otras personas sin autorización.",
          "Cierra sesión en equipos compartidos y protege tus cuentas."
        ] },
        { id: "errores", titulo: "Errores y desinformación", parrafos: [
          "Los modelos generativos pueden producir datos falsos, referencias inexistentes o explicaciones que mezclan información correcta con incorrecta. A este comportamiento se le suele llamar alucinación.",
          "Para reducir riesgos, verifica nombres, fechas, cifras y afirmaciones importantes. Cuando una respuesta influya en una decisión relevante, busca fuentes confiables y asesoría especializada."
        ] },
        { id: "seguridad", titulo: "Seguridad digital", parrafos: [
          "La IA también puede utilizarse para crear mensajes fraudulentos, imitar voces o fabricar imágenes y videos engañosos. Por eso es importante no confiar únicamente en la apariencia de un contenido.",
          "Desconfía de solicitudes urgentes de dinero o códigos, confirma la identidad por otro medio y evita abrir enlaces o archivos sospechosos."
        ] },
        { id: "responsabilidad", titulo: "Responsabilidad y supervisión humana", parrafos: [
          "Las decisiones que afectan derechos, oportunidades, seguridad o bienestar necesitan controles adecuados. Una recomendación automatizada debe poder revisarse y cuestionarse.",
          "Quienes desarrollan y utilizan IA deben considerar para qué se usa, qué riesgos existen, quién responde por los errores y cómo se puede corregir un daño."
        ] },
        { id: "buenas-practicas", titulo: "Una lista práctica antes de usar IA", puntos: [
          "Define para qué necesitas la herramienta y si es apropiada para esa tarea.",
          "Comprueba la información importante con más de una fuente confiable.",
          "No compartas datos privados ni información confidencial.",
          "Identifica cuándo un contenido fue generado o modificado artificialmente.",
          "Revisa el resultado antes de publicarlo, entregarlo o tomar una decisión.",
          "Reconoce la ayuda recibida y respeta las normas de tu escuela o trabajo."
        ] }
      ]}
      recuerda="La responsabilidad no se puede delegar por completo a una herramienta. Las personas deben revisar, decidir y hacerse cargo del uso que hacen de la IA."
    />
  );
}
