export const DATOS_DEL_DIA = [
  "Un modelo de IA aprende de ejemplos: si los datos son incompletos, sus resultados también.",
  "La IA no entiende como una persona: calcula patrones a partir de datos.",
  "Un buen resultado de una IA no es una garantía: conviene contrastarlo con fuentes confiables.",
  "Más datos no siempre significa mejores resultados: importa su calidad.",
  "Antes de compartir información personal con una herramienta, revisa qué hace con tus datos.",
];

/** Devuelve un dato que cambia según la fecha (día del año). */
export function datoDelDia(fecha = new Date()) {
  const inicio = new Date(fecha.getFullYear(), 0, 0);
  const dia = Math.floor((fecha - inicio) / 86400000);
  return DATOS_DEL_DIA[dia % DATOS_DEL_DIA.length];
}
