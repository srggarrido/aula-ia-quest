import { getLocalizedData, normalizeLang } from './i18n.js';

/**
 * Constructor guiado de prompts alineado con las sesiones del módulo (Castellano / Valencià).
 */

const DURATION_TEXT = {
  es: {
    '15m': '15 minutos (micro-práctica breve)',
    '25m': '20-25 minutos de trabajo autónomo o de aula',
    '50m': '50 minutos (una sesión presencial)',
    '1page': '1 página lista para aula virtual o imprimir',
  },
  va: {
    '15m': '15 minuts (micropràctica breu)',
    '25m': "20-25 minuts de treball autònom o d'aula",
    '50m': '50 minuts (una sessió presencial)',
    '1page': '1 pàgina llesta per a aula virtual o imprimir',
  },
};

const FORMAT_TEXT = {
  es: {
    web: 'página web interactiva limpia en un solo archivo HTML',
    table: 'tabla estructurada fácil de copiar al aula virtual',
    printable: 'hoja imprimible directa para el alumnado',
    guide: 'guía paso a paso con solucionario o criterios al final',
  },
  va: {
    web: 'pàgina web interactiva neta en un sol arxiu HTML',
    table: "taula estructurada fàcil de copiar a l'aula virtual",
    printable: "full imprimible directe per a l'alumnat",
    guide: 'guia pas a pas amb solucionari o criteris al final',
  },
};

const ROLE_BY_TYPE = {
  es: {
    antigravity:
      'desarrollador/a educativo/a en Google Antigravity experto/a en crear recursos interactivos sencillos sin backend',
    alumnado_guia: 'docente especialista en alfabetización en IA y tutoría socrática',
    caza_error: 'especialista en pensamiento crítico y diseño de actividades de verificación',
    rubrica: 'especialista en evaluación formativa y diseño de rúbricas con criterios observables',
    feedback: 'docente experto/a en feedback formativo constructivo y motivador',
    adaptacion_dual:
      'especialista en Diseño Universal para el Aprendizaje (DUA) y adaptación entre formación a distancia y presencial',
  },
  va: {
    antigravity:
      'desenvolupador/a educatiu/iva en Google Antigravity expert/a a crear recursos interactius senzills sense backend',
    alumnado_guia: 'docent especialista en alfabetització en IA i tutoria socràtica',
    caza_error: "especialista en pensament crític i disseny d'activitats de verificació",
    rubrica: 'especialista en avaluació formativa i disseny de rúbriques amb criteris observables',
    feedback: 'docent expert/a en feedback formatiu constructiu i motivador',
    adaptacion_dual:
      "especialista en Disseny Universal per a l'Aprenentatge (DUA) i adaptació entre formació a distància i presencial",
  },
};

const OBJECTIVE_BY_TYPE = {
  es: {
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
  },
  va: {
    antigravity: (topic, mod, duration) =>
      `Crea en Google Antigravity una pàgina web interactiva lleugera (un sol arxiu HTML sense servidor ni comptes) sobre «${topic}» pensada per a ${duration}. Inclou un resum inicial clar, 5 activitats interactives amb botó «Vore pista», correcció immediata amb explicació breu i pantalla final de repàs.`,
    alumnado_guia: (topic, mod) =>
      `Redacta una miniguia pràctica (1 pàgina) dirigida directament a ${mod.audience} sobre com usar la IA de manera ètica per a aprendre «${topic}». Inclou un Semàfor d'Ús (Verd/Ambre/Roig), 3 prompts en mode tutor socràtic (que guien sense donar la resposta feta) i una regla ràpida de verificació d'errors.`,
    caza_error: (topic, mod) =>
      `Crea una activitat breu de «Caça l'error de la IA» sobre «${topic}» per a ${mod.audience}: redacta una explicació o 4 exercicis resolts aparentment molt convincents, però introdueix exactament 3 errades conceptuals subtils. Afig la clau comentada per al professorat en una secció a part al final.`,
    rubrica: (topic, mod) =>
      `Dissenya una rúbrica en taula de 4 criteris (ponderats sumant 100 %) × 4 nivells (En inici, En procés, Assolit, Destacat) amb descriptors concrets i observables (sense paraules vagues) per a avaluar ${mod.typicalTask} sobre «${topic}». Afig davall una llista de comprovació «Abans d'entregar» de 5 ítems per a ${mod.audience}.`,
    feedback: (topic, mod) =>
      `Prepara un banc de 9 comentaris de feedback formatiu per a corregir ${mod.typicalTask} sobre «${topic}» en ${mod.environment}: 3 per a nivell excel·lent, 3 en procés i 3 amb dificultat, combinant sempre un assoliment concret + una acció pràctica de millora.`,
    adaptacion_dual: (topic) =>
      `Prepara dues versions complementàries d'una activitat sobre «${topic}» mantenint el mateix objectiu d'aprenentatge: 1) Versió per a formació a distància amb persones adultes (autocontinguda, pas a pas, amb autoavaluació), i 2) Versió per a educació ordinària amb adolescents (dinàmica presencial de 50 min, participativa i amb suport DUA).`,
  },
};

export function buildCrofPrompt({
  type,
  modality,
  subject,
  topic,
  duration,
  format,
  extra,
  lang = 'es',
}) {
  const safeLang = normalizeLang(lang);
  const { MODALITIES } = getLocalizedData(safeLang);
  const mod = MODALITIES[modality] || MODALITIES.distancia_adultos;

  const isVa = safeLang === 'va';
  const cleanSubject = (subject || (isVa ? 'la teua matèria' : 'tu materia')).trim();
  const cleanTopic = (topic || (isVa ? '[INDICA ACÍ EL TEMA]' : '[INDICA AQUÍ EL TEMA]')).trim();
  const cleanDuration =
    DURATION_TEXT[safeLang][duration] ||
    duration ||
    DURATION_TEXT[safeLang]['25m'];
  const cleanFormat =
    FORMAT_TEXT[safeLang][format] ||
    format ||
    FORMAT_TEXT[safeLang].table;
  const cleanExtra = (extra || '').trim();

  const role = ROLE_BY_TYPE[safeLang][type] || ROLE_BY_TYPE[safeLang].antigravity;
  const objectiveFn =
    OBJECTIVE_BY_TYPE[safeLang][type] || OBJECTIVE_BY_TYPE[safeLang].antigravity;
  const objective = objectiveFn(cleanTopic, mod, cleanDuration);

  if (isVa) {
    const subjPhrase = /^(?:[AEIOUÀÈÉÍÒÓÚaeiouàèéíòóú]|h[aeiouàèéíòóú])/i.test(cleanSubject)
      ? `d'${cleanSubject}`
      : `de ${cleanSubject}`;
    const lines = [
      `[ROL] Actua com a ${role} en la matèria ${subjPhrase}.`,
      `[CONTEXT] Modalitat: ${mod.fullLabel}. Entorn: ${mod.environment}. Prioritats: ${mod.keyNeeds}.`,
      `[OBJECTIU] ${objective}`,
      `[FORMAT] Entrega el resultat com a ${cleanFormat}, net i llest per a revisar i aplicar.`,
    ];
    if (cleanExtra) {
      lines.push(`[AJUSTOS DEL GRUP] Tingues en compte a més: ${cleanExtra}`);
    }
    lines.push(
      `[TANCAMENT] Afig al final 2 idees breus per a ajustar aquest recurs en 1 minut si necessite adaptar-lo a un altre ritme d'aprenentatge.`
    );
    return lines.join('\n\n');
  }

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
