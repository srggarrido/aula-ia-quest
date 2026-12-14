import { MODALITIES } from './data.js';

/**
 * Constructor guiado de prompts alineado con las sesiones del módulo:
 *  «Diseño de materiales con IA: Antigravity», «Enseñar al alumnado a usar la IA» y «Diseñar materiales con IA: rúbricas».
 * Adaptable a Formación a distancia (Adultos) y Educación ordinaria (Adolescentes).
 */

const ROLE_BY_TYPE = {
  antigravity: 'desarrollador/a educativo/a en Google Antigravity experto/a en crear recursos interactivos sencillos sin backend',
  alumnado_guia: 'docente especialista en alfabetización en IA y tutoría socrática',
  caza_error: 'especialista en pensamiento crítico y diseño de actividades de verificación',
  rubrica: 'especialista en evaluación formativa y diseño de rúbricas con criterios observables',
  feedback: 'docente experto/a en feedback formativo constructivo y motivador',
  adaptacion_dual: 'especialista en Diseño Universal para el Aprendizaje (DUA) y adaptación entre formación a distancia y presencial',
};

const OBJECTIVE_BY_TYPE = {
  antigravity: (topic, mod, duration) =>
    `Crea en Google Antigravity una página web interactiva ligera (un solo archivo HTML sin servidor ni cuentas) sobre «${topic}» pensada para ${duration}. Incluye un resumen inicial claro, 5 actividades interactivas con botón «Ver pista», corrección inmediata con explicación breve y pantalla final de repaso.`,
  alumnado_guia: (topic, mod) =>
    `Redacta una mini-guía práctica (1 página) dirigida directamente a ${mod.audience} sobre cómo usar la IA de forma ética para aprender «${topic}». Incluye un Semáforo de Uso (Verde/Ámbar/Rojo), 3 prompts en modo tutor socrático (que guíen sin dar la respuesta hecha) y una regla rápida de verificación de errores.`,
  caza_error: (topic, mod) =>
    `Crea una actividad breve de «Caza el error de la IA» sobre «${topic}» para ${mod.audience}: redacta una explicación o 4 ejercicios resueltos aparentemente muy convincentes, pero introduce exactamente 3 fallos conceptuales sutiles. Añade la clave comentada para el profesorado en una sección aparte al final.`,
  rubrica: (topic, mod) =>
    `Diseña una rúbrica en tabla de 4 criterios (ponderados sumando 100 %) × 4 niveles (En inicio, En proceso, Logrado, Destacado) con descriptores concretos y observables (sin palabras vagas) para evaluar ${mod.typicalTask} sobre «${topic}». Añade debajo una lista de comprobación «Antes de entregar» de 5 ítems para ${mod.audience}.`,
  feedback: (topic, mod) =>
    `Prepara un banco de 9 comentarios de feedback formativo para corregir ${mod.typicalTask} sobre «${topic}» en ${mod.environment}: 3 para nivel excelente, 3 en proceso y 3 con dificultad, combinando siempre un logro concreto + una acción práctica de mejora.`,
  adaptacion_dual: (topic) =>
    `Prepara dos versiones complementarias de una actividad sobre «${topic}» manteniendo el mismo objetivo de aprendizaje: 1) Versión para formación a distancia con personas adultas (autocontenida, paso a paso, con autoevaluación), y 2) Versión para educación ordinaria con adolescentes (dinámica presencial de 50 min, participativa y con apoyo DUA).`,
};

export function buildCrofPrompt({
  type,
  modality,
  subject,
  topic,
  duration,
  format,
  extra,
}) {
  const mod = MODALITIES[modality] || MODALITIES.distancia_adultos;
  const cleanSubject = (subject || 'tu materia').trim();
  const cleanTopic = (topic || '[INDICA AQUÍ EL TEMA]').trim();
  const cleanDuration = (duration || '20 minutos de práctica').trim();
  const cleanFormat = (format || 'estructura clara lista para usar').trim();
  const cleanExtra = (extra || '').trim();

  const role = ROLE_BY_TYPE[type] || ROLE_BY_TYPE.antigravity;
  const objectiveFn = OBJECTIVE_BY_TYPE[type] || OBJECTIVE_BY_TYPE.antigravity;
  const objective = objectiveFn(cleanTopic, mod, cleanDuration);

  const lines = [
    `[ROL] Actúa como ${role} en la materia de ${cleanSubject}.`,
    `[CONTEXTO] Modalidad: ${mod.fullLabel}. Entorno: ${mod.environment}. Prioridades: ${mod.keyNeeds}.`,
    `[OBJETIVO] ${objective}`,
    `[FORMATO] Entrega el resultado como ${cleanFormat}, limpio y listo para revisar y aplicar.`,
  ];

  if (cleanExtra) {
    lines.push(`[AJUSTES DEL GRUPO] Ten en cuenta además: ${cleanExtra}`);
  }

  lines.push(
    `[CIERRE] Añade al final 2 ideas breves para ajustar este recurso en 1 minuto si necesito adaptarlo a otro ritmo de aprendizaje.`
  );

  return lines.join('\n\n');
}
