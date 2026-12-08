import PlantillaSeccion from "../components/PlantillaSeccion.jsx";

export default function Acerca() {
  return (
    <PlantillaSeccion
      titulo="Conoce el proyecto intelArti"
      intro="Un espacio educativo pensado para acercar la inteligencia artificial a cualquier persona, con explicaciones claras, ejemplos cercanos y recomendaciones para utilizarla con responsabilidad."
      resumen="intelArti es un sitio web informativo e introductorio sobre inteligencia artificial. Su propósito es facilitar la comprensión de conceptos esenciales, mostrar aplicaciones cotidianas y promover una actitud crítica ante los resultados que ofrecen estas herramientas."
      bloques={[
        { id: "proposito", titulo: "¿Por qué existe este proyecto?", parrafos: [
          "La inteligencia artificial está presente en cada vez más actividades, desde las aplicaciones del teléfono hasta los servicios de educación, comunicación y entretenimiento. Sin embargo, muchos de sus conceptos pueden parecer complicados cuando se explican con lenguaje demasiado técnico.",
          "intelArti surge como una propuesta para reducir esa barrera. Busca reunir información introductoria en un solo sitio y presentarla de forma ordenada, para que el visitante pueda aprender desde los conceptos básicos hasta los temas de ética y seguridad."
        ] },
        { id: "objetivos", titulo: "Objetivos del sitio", puntos: [
          { titulo: "Explicar:", texto: "presentar qué es la IA y cómo funcionan, de manera general, los sistemas que aprenden de datos." },
          { titulo: "Relacionar:", texto: "mostrar ejemplos de inteligencia artificial en actividades cotidianas." },
          { titulo: "Orientar:", texto: "ofrecer recomendaciones básicas sobre privacidad, verificación y seguridad." },
          { titulo: "Promover:", texto: "fomentar el pensamiento crítico y el uso responsable de las herramientas digitales." }
        ] },
        { id: "publico", titulo: "¿A quién está dirigido?", parrafos: [
          "El contenido está dirigido principalmente a estudiantes, docentes y personas que desean conocer mejor la inteligencia artificial sin necesitar conocimientos avanzados de programación o matemáticas.",
          "Los apartados pueden consultarse en orden o de manera independiente. El glosario funciona como apoyo cuando aparece un término nuevo."
        ] },
        { id: "contenido", titulo: "¿Qué puedes encontrar?", puntos: [
          { titulo: "Qué es la IA:", texto: "definiciones, características, antecedentes y tipos de sistemas." },
          { titulo: "Cómo aprende:", texto: "datos, modelos, entrenamiento y evaluación." },
          { titulo: "Usos cotidianos:", texto: "ejemplos en educación, salud, transporte, comunicación y entretenimiento." },
          { titulo: "Ética y seguridad:", texto: "sesgos, privacidad, errores, seguridad digital y buenas prácticas." },
          { titulo: "Glosario:", texto: "definiciones breves de conceptos clave." }
        ] },
        { id: "metodologia", titulo: "Organización y metodología", parrafos: [
          "El proyecto organiza su desarrollo mediante una dinámica de trabajo por etapas inspirada en Scrum: dividir el trabajo en partes pequeñas, priorizar tareas, revisar avances y realizar mejoras de manera progresiva.",
          "Esta organización permite trabajar primero en la estructura general del sitio y después ampliar el contenido, revisar la navegación y corregir detalles de presentación."
        ] },
        { id: "tecnologia", titulo: "Tecnologías utilizadas", parrafos: [
          "La aplicación está construida con React para desarrollar la interfaz mediante componentes reutilizables. React Router permite navegar entre las distintas secciones sin tener que tratar cada apartado como una página independiente tradicional.",
          "Vite se utiliza como herramienta de desarrollo y compilación del proyecto. Los estilos visuales se organizan en hojas CSS y el contenido educativo se mantiene separado en archivos JavaScript para facilitar su actualización."
        ], puntos: [
          { titulo: "React:", texto: "biblioteca utilizada para construir la interfaz." },
          { titulo: "React Router:", texto: "gestiona las rutas y la navegación entre apartados." },
          { titulo: "Vite:", texto: "proporciona el entorno de desarrollo y genera la versión de producción." },
          { titulo: "CSS:", texto: "define colores, tipografía, distribución y adaptación a distintos tamaños de pantalla." }
        ] },
        { id: "alcance", titulo: "Alcance y límites", parrafos: [
          "intelArti es un recurso educativo introductorio. No es una plataforma para entrenar modelos, no ofrece asesoría profesional y no sustituye cursos especializados, documentación técnica ni la orientación de expertos.",
          "La información se presenta con fines de aprendizaje general. Las herramientas y prácticas de IA cambian con rapidez, por lo que el visitante debe verificar los datos relevantes y consultar información actualizada cuando lo necesite."
        ] }
      ]}
      recuerda="El objetivo de intelArti no es que aceptes todo lo que produce una IA, sino que comprendas mejor esta tecnología y aprendas a evaluarla."
    />
  );
}
