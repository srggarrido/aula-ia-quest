/**
 * Constructor guiado de prompts docentes siguiendo la fórmula C-R-O-F.
 */

const ROLE_BY_TYPE = {
  secuencia: 'docente especialista en diseño didáctico activo',
  ficha: 'docente experto/a en creación de materiales claros y progresivos',
  rubrica: 'especialista en evaluación formativa y criterios observables',
  dua: 'especialista en Diseño Universal para el Aprendizaje (DUA) y accesibilidad educativa',
  dinamica: 'diseñador/a de dinámicas participativas y gamificación educativa sin recursos complejos',
  quiz: 'especialista en evaluación diagnóstica y detección de errores frecuentes',
  familias: 'orientador/a educativo/a con comunicación empática, clara y respetuosa con las familias',
};

const OBJECTIVE_BY_TYPE = {
  secuencia: (topic, duration) =>
    `Diseña una secuencia completa de clase sobre «${topic}» para una duración de ${duration}. Incluye inicio activador, explicación breve con ejemplo cotidiano, práctica activa del alumnado y ticket de salida de comprobación.`,
  ficha: (topic, duration) =>
    `Elabora una ficha de actividades sobre «${topic}» pensada para ${duration}. Gradúa las tareas en 3 niveles (2 de base, 2 de aplicación práctica y 1 reto breve de transferencia) e incluye el solucionario separado al final.`,
  rubrica: (topic) =>
    `Crea una rúbrica de evaluación para valorar una tarea o producto sobre «${topic}» con 4 criterios clave y 4 niveles de desempeño (En inicio, En proceso, Logrado, Destacado) usando descriptores concretos y observables. Añade debajo una lista de cotejo de 5 puntos para que el alumnado revise su trabajo antes de entregarlo.`,
  dua: (topic) =>
    `Prepara un kit de adaptación DUA para trabajar «${topic}» manteniendo el mismo objetivo común para todo el grupo: 1) explicación accesible en lectura fácil con frases breves y mini glosario, 2) andamiaje con pasos guiados o inicios de frase, y 3) un reto de ampliación motivador para alumnado de ritmo rápido.`,
  dinamica: (topic, duration) =>
    `Diseña una dinámica gamificada o juego cooperativo de aula para practicar o repasar «${topic}» en ${duration}, realizable con materiales básicos (papel, pizarra o tarjetas) y reglas fáciles de explicar en 2 minutos.`,
  quiz: (topic) =>
    `Crea un cuestionario de repaso de 8 preguntas sobre «${topic}» combinando preguntas de comprensión y aplicación. Incluye distractores basados en errores típicos del alumnado y añade al final la clave comentada explicando cada respuesta.`,
  familias: (topic) =>
    `Redacta una plantilla de comunicación breve, cercana y constructiva para familias relacionada con «${topic}». Deja espacios entre corchetes como [FECHA], [LOGRO] o [RECOMENDACIÓN] para completar manualmente sin introducir datos personales en la IA.`,
};

export function buildCrofPrompt({
  type,
  stage,
  subject,
  topic,
  duration,
  format,
  extra,
}) {
  const cleanStage = (stage || 'tu etapa educativa').trim();
  const cleanSubject = (subject || 'tu materia').trim();
  const cleanTopic = (topic || '[INDICA AQUÍ EL TEMA]').trim();
  const cleanDuration = (duration || '50 minutos').trim();
  const cleanFormat = (format || 'guion paso a paso').trim();
  const cleanExtra = (extra || '').trim();

  const role = ROLE_BY_TYPE[type] || ROLE_BY_TYPE.secuencia;
  const objectiveFn = OBJECTIVE_BY_TYPE[type] || OBJECTIVE_BY_TYPE.secuencia;
  const objective = objectiveFn(cleanTopic, cleanDuration);

  const lines = [
    `[ROL] Actúa como ${role} en el área de ${cleanSubject}.`,
    `[CONTEXTO] Imparto clase en ${cleanStage}. El lenguaje debe ser claro, adecuado a la edad y realista para un aula ordinaria.`,
    `[OBJETIVO] ${objective}`,
    `[FORMATO] Entrega el resultado como ${cleanFormat}, listo para revisar y aplicar en clase.`,
  ];

  if (cleanExtra) {
    lines.push(`[NECESIDADES Y AJUSTES] Ten en cuenta además: ${cleanExtra}`);
  }

  lines.push(
    `[CIERRE] Antes de terminar, añade 2 sugerencias breves sobre cómo podría adaptar o mejorar este recurso según la reacción del grupo.`
  );

  return lines.join('\n\n');
}
