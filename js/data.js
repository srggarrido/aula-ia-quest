/**
 * Aula IA Quest — Datos pedagógicos, misiones, insignias y biblioteca de prompts.
 * Pensado para docentes con poca o ninguna experiencia previa en IA,
 * adaptable dinámicamente a cualquier etapa y materia.
 */

export const LEVELS = [
  { level: 1, minXp: 0, title: 'Explorador/a de Aula' },
  { level: 2, minXp: 150, title: 'Aprendiz de Prompts' },
  { level: 3, minXp: 350, title: 'Diseñador/a Didáctico/a' },
  { level: 4, minXp: 550, title: 'Arquitecto/a de Recursos' },
  { level: 5, minXp: 750, title: 'Especialista en Inclusión IA' },
  { level: 6, minXp: 900, title: 'Mentor/a IA Docente' },
];

export const BADGES = [
  {
    id: 'm1',
    name: 'Brújula Segura',
    caption: 'Dominas los fundamentos y la privacidad en el aula',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  },
  {
    id: 'm2',
    name: 'Maestría C-R-O-F',
    caption: 'Transformas peticiones vagas en prompts precisos',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  },
  {
    id: 'm3',
    name: 'Arquitecto/a de Sesión',
    caption: 'Diseñas secuencias de clase completas en minutos',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  },
  {
    id: 'm4',
    name: 'Atelier de Materiales',
    caption: 'Creas fichas, ejemplos y actividades listas para usar',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
  },
  {
    id: 'm5',
    name: 'Puentes DUA',
    caption: 'Adaptas recursos a distintos ritmos sin triplicar horas',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  },
  {
    id: 'm6',
    name: 'Evaluación con Criterio',
    caption: 'Creas rúbricas claras y feedback formativo humano',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  },
  {
    id: 'lab',
    name: 'Creador/a de Prompts',
    caption: 'Construiste y usaste tu propio prompt en el Laboratorio',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  },
];

export const MISSIONS = [
  {
    id: 'm1',
    number: 1,
    badgeId: 'm1',
    title: 'Primeros pasos sin miedo y privacidad',
    shortDesc:
      'Entiende qué hace realmente la IA, qué datos del alumnado jamás debes introducir y cómo tratarla como un asistente de borrador.',
    duration: '8 min',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      intro:
        'La IA generativa (ChatGPT, Gemini, Claude, Copilot) no «piensa» ni «sabe» como una persona: predice texto muy bien a partir de tus instrucciones. Por eso funciona de maravilla como copiloto para generar borradores, ideas y estructuras que tú después revisas con tu criterio docente.',
      bullets: [
        'Regla de oro de privacidad (RGPD): nunca escribas nombres reales de estudiantes, apellidos, notas individuales, informes médicos ni datos identificables del centro.',
        'Anonimiza siempre: en lugar de «Lucía Pérez tiene dislexia y sacó un 4», escribe «alumnado con dificultades lectoras que necesita enunciados cortos y claros».',
        'La IA puede inventar datos (alucinaciones): verifica fechas, citas bibliográficas, leyes o ejercicios numéricos antes de llevarlos a clase.',
        'No busques perfección al primer intento: conversar con la IA («hazlo más breve», «baja el nivel de vocabulario») es la clave.',
      ],
      beforePrompt:
        'Hazme un informe para los padres de Marcos García de {{stage}} explicando que suspende {{subject}} y tiene TDAH.',
      afterPrompt:
        'Redacta una plantilla de correo respetuosa y constructiva para familias de {{stage}} sobre cómo acompañar hábitos de estudio en {{subject}}. Deja huecos entre corchetes como [FORTALEZA] y [OBJETIVO] para completar yo manualmente.',
    },
    challenge: {
      scenario:
        'Quieres pedir ayuda a la IA para adaptar un examen de {{subject}} a un alumno con dificultades de comprensión lectora. ¿Cuál de estas peticiones es segura y pedagógicamente correcta?',
      options: [
        {
          text: 'Pegar el informe psicopedagógico completo del alumno con su nombre y pedir que reescriba el examen.',
          correct: false,
          feedback:
            'Cuidado: subir informes con datos personales o médicos de menores vulnera la protección de datos (RGPD). Nunca subas datos identificables.',
        },
        {
          text: 'Escribir: «Reescribe estas 5 preguntas de {{subject}} para {{stage}} usando frases más cortas, negritas en las palabras clave y sin reducir el contenido evaluado».',
          correct: true,
          feedback:
            '¡Exacto! Proteges al 100% la privacidad del alumnado y das a la IA criterios didácticos concretos (frases cortas, negritas, mismo rigor curricular).',
        },
        {
          text: 'Escribir solo: «Haz este examen más fácil».',
          correct: false,
          feedback:
            'Aunque no expone datos personales, es demasiado vago: la IA podría eliminar contenidos clave en lugar de hacer accesible el enunciado.',
        },
      ],
    },
    practice: {
      goal: 'Abre tu herramienta de IA favorita y haz una primera conversación segura pidiendo ideas para tu próxima semana de clase.',
      promptTemplate: `Actúa como docente experto/a en didáctica de {{subject}} para {{stage}}.
Estoy preparando la próxima unidad didáctica y quiero ideas frescas sin complicarme.
Propón 3 preguntas detonantes o curiosidades reales para empezar una clase y captar la atención del grupo en 5 minutos.
Formato: lista numerada breve, con lenguaje cercano y aplicable mañana mismo sin materiales caros.`,
      checklist: [
        'He comprobado que mi petición no incluye ningún dato personal del alumnado.',
        'He copiado y probado el prompt en ChatGPT, Gemini, Claude o Copilot.',
        'He pedido al menos un ajuste posterior (por ejemplo: «haz la idea 2 más participativa»).',
      ],
    },
  },
  {
    id: 'm2',
    number: 2,
    badgeId: 'm2',
    title: 'El arte de pedir bien: fórmula C-R-O-F',
    shortDesc:
      'Deja atrás las respuestas genéricas. Aprende los 4 ingredientes que convierten una petición floja en un material excelente.',
    duration: '10 min',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      intro:
        'La diferencia entre una respuesta aburrida y un recurso que ahorra una hora de trabajo está en dar contexto. Para no olvidar nada, usa la fórmula C-R-O-F:',
      bullets: [
        'C — Contexto: indica etapa ({{stage}}), materia ({{subject}}), tiempo disponible y características generales del grupo.',
        'R — Rol: pídele desde qué perspectiva responder (docente de la especialidad, diseñador/a de juegos educativos, especialista en lectura fácil).',
        'O — Objetivo: di exactamente qué necesitas lograr y qué contenido concreto se trabaja.',
        'F — Formato: especifica cómo quieres la entrega (tabla, lista con tiempos, ficha imprimible, 5 preguntas tipo test con explicación).',
      ],
      beforePrompt: 'Dame actividades de {{subject}} para {{stage}}.',
      afterPrompt:
        'Contexto: clase de {{stage}} en {{subject}} con 25 estudiantes en 45 minutos. Rol: docente innovador/a. Objetivo: practicar el tema clave de la unidad con 3 actividades de dificultad creciente. Formato: tabla con columna de actividad, tiempo estimado y qué aprende el alumnado.',
    },
    challenge: {
      scenario:
        'Un compañero se queja: «La IA solo me da respuestas larguísimas y demasiado teóricas para mi clase de {{stage}}». ¿Qué elemento de C-R-O-F le falta principalmente especificar?',
      options: [
        {
          text: 'Saludar más educadamente al inicio de la conversación.',
          correct: false,
          feedback:
            'Ser cordial está bien, pero no cambia la extensión ni el nivel práctico de la respuesta.',
        },
        {
          text: 'Concretar el Contexto (edad/etapa real) y el Formato (extensión breve, pasos accionables o tabla).',
          correct: true,
          feedback:
            '¡Muy bien! Indicar edad/etapa y pedir un formato acotado («máximo 1 página, en tabla, con ejemplos cotidianos») elimina las parrafadas genéricas.',
        },
        {
          text: 'Escribir el prompt en inglés aunque la clase sea en español.',
          correct: false,
          feedback:
            'Los modelos actuales funcionan muy bien en español; el problema no es el idioma sino la falta de contexto y formato.',
        },
      ],
    },
    practice: {
      goal: 'Transforma una necesidad real de tu semana en un prompt usando las 4 letras de C-R-O-F.',
      promptTemplate: `Contexto: Imparto {{subject}} en {{stage}} y quiero explicar un concepto que suele costar al alumnado.
Rol: Actúa como docente con gran capacidad para explicar ideas difíciles de forma visual y clara.
Objetivo: Dame 2 analogías de la vida cotidiana y 1 ejemplo paso a paso para explicar [ESCRIBE AQUÍ TU TEMA].
Formato: Tres bloques breves con títulos claros, en menos de 250 palabras en total.`,
      checklist: [
        'He sustituido [ESCRIBE AQUÍ TU TEMA] por un contenido real que voy a impartir pronto.',
        'He comprobado cómo cambia la calidad de la respuesta al incluir las 4 partes de C-R-O-F.',
        'He guardado o anotado al menos una analogía útil para mi explicación en clase.',
      ],
    },
  },
  {
    id: 'm3',
    number: 3,
    badgeId: 'm3',
    title: 'Planifica una sesión completa en 10 minutos',
    shortDesc:
      'Estructura clases con inicio activador, desarrollo guiado, práctica activa y cierre metacognitivo sin empezar desde la hoja en blanco.',
    duration: '12 min',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      intro:
        'Uno de los usos que más tiempo ahorra a cualquier docente es usar la IA como «arquitecta de borradores de sesión». Tú defines el objetivo de aprendizaje y la IA propone una secuencia cronometrada lista para ajustar.',
      bullets: [
        'Divide la sesión en 4 momentos claros: 1) Activación/gancho (5-8 min), 2) Explicación breve o modelado (10-15 min), 3) Práctica activa del alumnado (20 min), 4) Cierre o ticket de salida (5 min).',
        'Pide explícitamente qué hace el docente y qué hace el alumnado en cada tramo: evita sesiones 100% expositivas.',
        'Añade un «Plan B» de 5 minutos por si la clase termina antes o surge un imprevisto técnico.',
      ],
      beforePrompt: 'Prepárame una clase de 50 minutos sobre un tema de {{subject}}.',
      afterPrompt:
        'Diseña una sesión de 50 minutos de {{subject}} para {{stage}} sobre [TEMA]. Organízala en una tabla con 4 fases (activación 7 min, explicación 12 min, práctica en parejas 25 min, ticket de salida 6 min), indicando qué hace el docente, qué hace el alumnado y qué material se necesita.',
    },
    challenge: {
      scenario:
        'La IA te ha generado una buena secuencia de 50 minutos, pero ves que la explicación dura 35 minutos seguidos y deja solo 10 minutos de práctica. ¿Cuál es el mejor siguiente paso?',
      options: [
        {
          text: 'Descartar la IA porque no sirve para planificar clases activas.',
          correct: false,
          feedback:
            'La primera respuesta es solo un borrador. Iterar 20 segundos suele dar un resultado mucho mejor.',
        },
        {
          text: 'Responderle: «Reduce la explicación a máximo 12 minutos e incluye una actividad cooperativa guiada de 25 minutos con comprobación rápida al final».',
          correct: true,
          feedback:
            '¡Exacto! Dirigir la iteración con tu criterio pedagógico convierte un borrador pasivo en una sesión activa en segundos.',
        },
        {
          text: 'Copiarla tal cual para no perder tiempo.',
          correct: false,
          feedback:
            'Tú conoces a tu grupo: ajustar tiempos y metodología es lo que garantiza que la sesión funcione de verdad.',
        },
      ],
    },
    practice: {
      goal: 'Genera el guion completo de una sesión real que tengas que impartir próximamente.',
      promptTemplate: `Actúa como especialista en diseño didáctico de {{subject}} para {{stage}}.
Diseña una sesión de 50 minutos sobre [TEMA DE TU PRÓXIMA CLASE].
Estructura la respuesta en una tabla con estas columnas: Fase y tiempo | Qué hace el docente | Qué hace el alumnado | Recurso necesario.
Incluye obligatoriamente:
1. Inicio activador (5-7 min) conectado con la vida cotidiana.
2. Explicación breve con ejemplo claro (12 min máx.).
3. Práctica activa individual o en parejas (25 min).
4. Ticket de salida de 2 preguntas para comprobar qué han entendido (6 min).
Añade al final una actividad breve de ampliación para quien termine antes.`,
      checklist: [
        'He generado una secuencia real para una clase próxima.',
        'He revisado los tiempos y ajustado al menos una actividad a mi grupo real.',
        'He incluido el ticket de salida o una pregunta de cierre para comprobar la comprensión.',
      ],
    },
  },
  {
    id: 'm4',
    number: 4,
    badgeId: 'm4',
    title: 'Crea materiales, fichas y actividades listas',
    shortDesc:
      'Produce textos graduados, bancos de ejercicios con solucionario, casos prácticos y dinámicas de repaso sin perder horas maquetando.',
    duration: '12 min',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      intro:
        'Crear ejercicios variados —y con distintos niveles de reto— consume muchísimo tiempo. La IA puede redactar borradores de fichas completas con solucionario separado para que tú solo revises y selecciones.',
      bullets: [
        'Pide actividades escalonadas (por ejemplo: 2 de comprensión básica, 2 de aplicación práctica y 1 reto abierto de pensamiento crítico).',
        'Solicita el solucionario aparte al final para poder entregar la primera parte directamente al alumnado.',
        'En materias de cálculo, ciencias o gramática, revisa SIEMPRE las soluciones generadas antes de imprimir.',
        'Puedes pegar un texto propio (sin datos personales) y pedirle 5 preguntas de comprensión inferencial basadas solo en ese texto.',
      ],
      beforePrompt: 'Haz 10 ejercicios de {{subject}}.',
      afterPrompt:
        'Crea una ficha imprimible de 5 ejercicios de {{subject}} para {{stage}} sobre [TEMA]: 2 sencillos de repaso, 2 de aplicación a situaciones reales y 1 reto creativo. Escribe enunciados claros para el alumnado y añade el solucionario comentado en una sección aparte al final.',
    },
    challenge: {
      scenario:
        'Has pedido a la IA un banco de 8 preguntas con solucionario sobre un texto para {{stage}}. Antes de fotocopiar la ficha, ¿qué revisión es imprescindible?',
      options: [
        {
          text: 'Ninguna, porque las preguntas las generó a partir de un prompt C-R-O-F.',
          correct: false,
          feedback:
            'Incluso con un buen prompt, la IA puede cometer errores en respuestas correctas o incluir ambigüedades.',
        },
        {
          text: 'Verificar el rigor de las respuestas del solucionario, la adecuación del vocabulario a la edad y que no haya preguntas ambiguas.',
          correct: true,
          feedback:
            '¡Correcto! Ese filtro rápido de 2 minutos te da tranquilidad total y mantiene la calidad docente.',
        },
        {
          text: 'Cambiar el tipo de letra únicamente.',
          correct: false,
          feedback:
            'El diseño ayuda, pero revisar el rigor del contenido y la claridad de los enunciados es lo prioritario.',
        },
      ],
    },
    practice: {
      goal: 'Crea una ficha escalonada (básico -> aplicación -> reto) con solucionario listo para revisar.',
      promptTemplate: `Actúa como docente de {{subject}} en {{stage}}.
Crea una ficha de trabajo imprimible sobre [TEMA] pensada para 25 minutos de aula.
Incluye:
- Un recuadro inicial de «Recuerda en 3 líneas» con las ideas clave.
- 2 ejercicios de nivel inicial para ganar confianza.
- 2 ejercicios de aplicación práctica conectados con situaciones reales.
- 1 reto final breve de pensamiento crítico o creación.
Al final, separado por una línea, añade el solucionario para el profesorado con posibles errores frecuentes a vigilar.`,
      checklist: [
        'He creado una ficha escalonada con solucionario separado.',
        'He verificado que todas las respuestas del solucionario son correctas.',
        'He adaptado al menos un enunciado al vocabulario que uso habitualmente en clase.',
      ],
    },
  },
  {
    id: 'm5',
    number: 5,
    badgeId: 'm5',
    title: 'Atención a la diversidad y DUA en minutos',
    shortDesc:
      'Adapta un mismo contenido en tres niveles de apoyo, lectura fácil, andamiajes y retos de ampliación para que nadie se quede atrás.',
    duration: '12 min',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      intro:
        'El Diseño Universal para el Aprendizaje (DUA) propone ofrecer múltiples formas de representación, expresión y participación. Aquí la IA brilla especialmente: a partir de un único material base, genera versiones accesibles en segundos.',
      bullets: [
        'Nivelación de textos: adapta un texto en 3 versiones (lectura fácil con frases cortas y glosario, nivel estándar y versión ampliada) manteniendo los mismos conceptos clave.',
        'Andamiajes (scaffolding): pide bancos de palabras, inicios de frase o esquemas paso a paso para alumnado que se bloquea al empezar.',
        'Altas capacidades o ritmo rápido: genera retos abiertos de profundización sin recurrir a «más ejercicios repetitivos».',
        'Recuerda: describe necesidades de aprendizaje («apoyo visual», «frases breves»), nunca diagnósticos vinculados a nombres reales.',
      ],
      beforePrompt: 'Simplifica este texto para los que no se enteran.',
      afterPrompt:
        'A partir de este texto base de {{subject}} para {{stage}}, crea una versión en lectura fácil (frases de menos de 15 palabras, palabras clave en negrita y un mini glosario de 4 términos) sin eliminar las ideas esenciales del tema. Añade también un reto de ampliación para quien domine el contenido.',
    },
    challenge: {
      scenario:
        'Tienes un grupo muy diverso en {{stage}}: varios estudiantes necesitan apoyo en comprensión lectora y otros terminan enseguida y se aburren. ¿Qué petición aprovecha mejor el enfoque DUA?',
      options: [
        {
          text: 'Pedir que baje todo el nivel de la clase al mínimo común.',
          correct: false,
          feedback:
            'Bajar las expectativas para todo el grupo desmotiva a parte del aula y no ofrece equidad real.',
        },
        {
          text: 'Pedir a partir del mismo objetivo 3 apoyos: versión en lectura fácil con glosario, guía paso a paso para la actividad y un reto abierto de ampliación.',
          correct: true,
          feedback:
            '¡Brillante! Todo el alumnado trabaja el mismo objetivo común, pero cada estudiante entra por el nivel de apoyo o desafío que necesita.',
        },
        {
          text: 'Pedir 20 ejercicios repetitivos extra para los que terminan antes.',
          correct: false,
          feedback:
            'Dar más volumen repetitivo penaliza terminar pronto; los retos abiertos de transferencia son mucho más motivadores.',
        },
      ],
    },
    practice: {
      goal: 'Toma una explicación o actividad tuya y genera su kit DUA (lectura fácil + andamiaje + ampliación).',
      promptTemplate: `Actúa como especialista en Diseño Universal para el Aprendizaje (DUA) y docencia de {{subject}} en {{stage}}.
Quiero trabajar [TEMA O ACTIVIDAD] con un grupo heterogéneo manteniendo el mismo objetivo de aprendizaje para todos.
Genera tres apoyos prácticos:
1. Versión accesible / lectura fácil del contenido clave (frases breves, ideas numeradas y glosario de 4 términos difíciles).
2. Un andamiaje para empezar la tarea (ej.: inicios de frase o lista de 4 pasos guiados).
3. Un reto de ampliación creativa para alumnado que termine antes y quiera profundizar sin hacer ejercicios repetitivos.`,
      checklist: [
        'He generado las tres opciones (accesible, andamiaje y ampliación) para un mismo objetivo.',
        'He comprobado que la versión en lectura fácil mantiene el rigor conceptual.',
        'He elegido al menos un apoyo para incorporarlo a mi próxima sesión.',
      ],
    },
  },
  {
    id: 'm6',
    number: 6,
    badgeId: 'm6',
    title: 'Evaluación formativa, rúbricas y feedback',
    shortDesc:
      'Diseña rúbricas claras y listas de cotejo comprensibles para el alumnado, y agiliza bancos de feedback constructivo sin perder el toque humano.',
    duration: '12 min',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      intro:
        'Evaluar bien no significa solo poner una nota: significa dejar claro qué se espera y cómo mejorar. La IA te ayuda a redactar descriptores observables en minutos, mientras tú conservas siempre la decisión evaluadora.',
      bullets: [
        'Rúbricas comprensibles: pide 4 niveles de desempeño con conductas observables (qué hace el trabajo) y evita palabras vagas como «bien» o «regular».',
        'Versión para el alumnado: pide una lista de cotejo («Antes de entregar, comprueba si...») para fomentar la autoevaluación.',
        'Feedback constructivo: usa la estructura «Qué está bien logrado + Qué mejorar + Siguiente paso concreto».',
        'Ética evaluadora: nunca delegues la calificación final de un estudiante a una IA ni subas trabajos con nombres reales.',
      ],
      beforePrompt: 'Haz una rúbrica para evaluar un trabajo de {{subject}}.',
      afterPrompt:
        'Crea una rúbrica en tabla de 4 criterios y 4 niveles (Iniciado, En proceso, Logrado, Excelente) para evaluar [PRODUCTO/TAREA] en {{subject}} ({{stage}}). Usa descriptores concretos y observables. Añade al final una lista de cotejo de 5 puntos en lenguaje cercano para que el alumnado revise su trabajo antes de entregarlo.',
    },
    challenge: {
      scenario:
        'Quieres usar la IA en el proceso de evaluación de un proyecto de {{subject}}. ¿Qué uso es ético y de mayor impacto en el aprendizaje?',
      options: [
        {
          text: 'Subir los trabajos con el nombre de cada estudiante y pedir que la IA ponga la nota definitiva.',
          correct: false,
          feedback:
            'Nunca subas datos personales ni delegues la calificación final a una IA: la evaluación es una responsabilidad profesional humana.',
        },
        {
          text: 'Crear con la IA una rúbrica con descriptores observables, compartir una lista de autoevaluación antes de la entrega y revisar tú los trabajos usando esos criterios.',
          correct: true,
          feedback:
            '¡Excelente cierre de ruta! Usas la IA para dar claridad y transparencia al aprendizaje, manteniendo el juicio humano y la privacidad.',
        },
        {
          text: 'Usar la rúbrica solo al final sin enseñársela nunca al alumnado.',
          correct: false,
          feedback:
            'Una rúbrica multiplica su valor formativo cuando el alumnado conoce los criterios desde el primer día.',
        },
      ],
    },
    practice: {
      goal: 'Crea una rúbrica observable y su lista de autoevaluación para una tarea real de tu curso.',
      promptTemplate: `Actúa como especialista en evaluación formativa de {{subject}} para {{stage}}.
Crea una rúbrica en formato tabla para evaluar [TIPO DE TAREA: exposición oral, ensayo, proyecto, práctica de laboratorio...].
Requisitos:
- 4 criterios relevantes y equilibrados.
- 4 niveles de logro (En inicio, En proceso, Conseguido, Destacado) con descriptores concretos y observables (sin adjetivos vagos como «regular» o «muy bien»).
- Después de la tabla, redacta una «Lista de comprobación antes de entregar» de 5 puntos en primera persona («He comprobado que...») para entregar al alumnado.`,
      checklist: [
        'He creado una rúbrica con descriptores observables para una tarea real.',
        'He revisado los criterios para que coincidan con mi programación didáctica.',
        'He obtenido la lista de autoevaluación para compartirla con mi alumnado.',
      ],
    },
  },
];

export const PROMPT_CATEGORIES = [
  'Todas',
  'Planificación',
  'Materiales',
  'DUA y Diversidad',
  'Evaluación',
  'Dinámicas y Juegos',
  'Gestión Docente',
  'Favoritas',
];

export const PROMPT_CARDS = [
  {
    id: 'p1',
    category: 'Planificación',
    title: 'Secuencia completa de una sesión de 50 min',
    tip: 'Ideal para preparar una clase estructurada cuando vas con poco tiempo.',
    template: `Actúa como docente experto/a en {{subject}} para {{stage}}.
Diseña una sesión de 50 minutos sobre [TEMA].
Entrégalo en una tabla con 4 fases (activación 6 min, explicación breve 12 min, práctica activa 26 min, cierre/ticket de salida 6 min) detallando qué hace el docente, qué hace el alumnado y qué recurso mínimo se necesita.`,
  },
  {
    id: 'p2',
    category: 'Planificación',
    title: 'Situación de aprendizaje conectada con la vida real',
    tip: 'Convierte un tema curricular en un reto con sentido cercano al alumnado.',
    template: `Actúa como diseñador/a curricular de {{subject}} en {{stage}}.
Propón 3 ideas de situación de aprendizaje para trabajar [TEMA] conectadas con problemas reales del entorno del alumnado.
Para cada idea indica: reto inicial, producto final sencillo, duración estimada (3-4 sesiones) y por qué motiva a esta edad.`,
  },
  {
    id: 'p3',
    category: 'Planificación',
    title: 'Gancho de 5 minutos para empezar la clase',
    tip: 'Rompe el hielo y activa conocimientos previos nada más entrar.',
    template: `Dame 5 inicios breves (máximo 5 minutos) para abrir una clase de {{subject}} en {{stage}} sobre [TEMA].
Incluye: una pregunta provocadora, un mito verdadero/falso, una situación cotidiana, un mini reto visual y un debate relámpago en parejas.`,
  },
  {
    id: 'p4',
    category: 'Materiales',
    title: 'Explicación con 3 analogías cotidianas',
    tip: 'Perfecto para conceptos abstractos que el grupo suele confundir.',
    template: `Explica [CONCEPTO DIFÍCIL] de {{subject}} para alumnado de {{stage}} usando 3 analogías distintas de la vida cotidiana (deporte, cocina, música o redes/tecnología).
Al final, añade una frase resumen de máximo 20 palabras que el alumnado pueda copiar en su cuaderno.`,
  },
  {
    id: 'p5',
    category: 'Materiales',
    title: 'Ficha graduada en 3 niveles con solucionario',
    tip: 'Ahorra tiempo generando ejercicios progresivos en un solo paso.',
    template: `Crea una ficha de práctica de {{subject}} para {{stage}} sobre [TEMA] con 6 actividades:
- 2 actividades básicas de reconocimiento.
- 2 actividades de aplicación práctica.
- 2 retos de análisis o creación.
Escribe los enunciados claros y añade el solucionario comentado en una sección separada al final.`,
  },
  {
    id: 'p6',
    category: 'Materiales',
    title: 'Guion para presentación sin diapositivas sobrecargadas',
    tip: 'Te da la estructura de 6 diapositivas limpias con notas para tu explicación.',
    template: `Prepara el esquema de una presentación visual de 6 diapositivas para enseñar [TEMA] de {{subject}} en {{stage}}.
Para cada diapositiva indica:
1. Título breve (máximo 6 palabras).
2. Máximo 3 puntos cortos en pantalla.
3. Sugerencia de imagen o diagrama.
4. Qué digo yo en voz alta (2-3 frases) y 1 pregunta para el grupo.`,
  },
  {
    id: 'p7',
    category: 'DUA y Diversidad',
    title: 'Adaptar un texto a Lectura Fácil + glosario',
    tip: 'Pega debajo un texto propio (sin datos personales) para hacerlo accesible.',
    template: `Actúa como especialista en lectura fácil y DUA para {{stage}}.
Reescribe el siguiente texto de {{subject}} para alumnado con dificultades lectoras sin perder los conceptos clave:
- Frases de máximo 15 palabras.
- Una idea por párrafo y negritas en palabras clave.
- Mini glosario final con 5 palabras explicadas con ejemplos sencillos.

Texto a adaptar:
[PEGA AQUÍ TU TEXTO]`,
  },
  {
    id: 'p8',
    category: 'DUA y Diversidad',
    title: 'Andamiajes para alumnado que se bloquea al empezar',
    tip: 'Crea apoyos concretos para iniciar redacciones, problemas o proyectos.',
    template: `Para la tarea «[DESCRIPCIÓN DE LA TAREA]» en {{subject}} ({{stage}}), crea una pequeña hoja de apoyo (andamiaje) que incluya:
1. Los pasos ordenados del 1 al 5 en formato checklist.
2. Un banco de 8 conectores o palabras clave útiles.
3. Tres inicios de frase modelo para arrancar sin quedarse en blanco.`,
  },
  {
    id: 'p9',
    category: 'DUA y Diversidad',
    title: 'Retos de ampliación para altas capacidades o ritmo rápido',
    tip: 'Profundiza con creatividad en lugar de mandar más ejercicios iguales.',
    template: `Propón 3 retos opcionales de ampliación para alumnado de {{stage}} que ya domina [TEMA] en {{subject}}.
Cada reto debe durar unos 15-20 minutos, requerir pensamiento crítico o transferencia a otra área y poder realizarse de forma autónoma.`,
  },
  {
    id: 'p10',
    category: 'Evaluación',
    title: 'Rúbrica observable en tabla + lista de cotejo',
    tip: 'Transparencia total desde el inicio del trabajo.',
    template: `Crea una rúbrica en tabla de 4 criterios y 4 niveles (En inicio, En proceso, Logrado, Excelente) para evaluar [TAREA O PROYECTO] en {{subject}} ({{stage}}).
Usa descripciones concretas y observables. Después, añade una lista de autoevaluación de 5 ítems para que el alumnado revise su entrega.`,
  },
  {
    id: 'p11',
    category: 'Evaluación',
    title: 'Cuestionario tipo test con distractores pedagógicos',
    tip: 'Detecta errores conceptuales frecuentes, no solo memoria mecánica.',
    template: `Elabora 6 preguntas tipo test (4 opciones, solo 1 correcta) sobre [TEMA] de {{subject}} para {{stage}}.
Diseña las opciones incorrectas basándote en errores habituales del alumnado. Al final incluye la clave de respuestas explicando brevemente por qué es correcta cada una.`,
  },
  {
    id: 'p12',
    category: 'Evaluación',
    title: 'Banco de comentarios de feedback constructivo',
    tip: 'Agiliza tus comentarios manteniendo un tono cercano y orientador.',
    template: `Crea un banco de 9 frases modelo de feedback formativo para tareas de {{subject}} en {{stage}}:
- 3 para trabajos bien logrados (cómo dar un paso más).
- 3 para trabajos en proceso (qué consolidar y qué revisar).
- 3 para trabajos que necesitan apoyo (ánimo + 1 acción concreta alcanzable).
Usa la estructura: logro observado + consejo accionable.`,
  },
  {
    id: 'p13',
    category: 'Dinámicas y Juegos',
    title: 'Mini Escape Room de aula en papel (sin ordenadores)',
    tip: 'Repasa una unidad entera en equipos de 4 con 4 enigmas imprimibles.',
    template: `Diseña un mini Escape Room en papel de 35 minutos para repasar [TEMA] de {{subject}} en {{stage}}.
Incluye:
- Una historia breve introductoria (1 párrafo).
- 4 pruebas breves conectadas donde cada respuesta da un dígito del código final de 4 cifras.
- Solucionario para el profesorado y pistas de ayuda por si un equipo se atasca.`,
  },
  {
    id: 'p14',
    category: 'Dinámicas y Juegos',
    title: 'Juego de «Encuentra el error» por equipos',
    tip: 'Fomenta el pensamiento crítico analizando soluciones con fallos sutiles.',
    template: `Crea 5 ejemplos breves resueltos sobre [TEMA] de {{subject}} para {{stage}}, pero introduce exactamente UN error típico y realista en 4 de ellos (y deja 1 completamente correcto).
Añade al final la guía docente indicando dónde está cada fallo y qué pregunta hacer para que el alumnado lo descubra.`,
  },
  {
    id: 'p15',
    category: 'Dinámicas y Juegos',
    title: 'Tarjetas de debate o rol para participación oral',
    tip: 'Excelente para trabajar argumentación y escucha activa.',
    template: `Diseña 4 roles distintos para un debate de 25 minutos en {{stage}} sobre [TEMA POLÉMICO O CASO PRÁCTICO DE {{subject}}].
Para cada rol redacta una tarjeta de 5 líneas con: su postura, 2 argumentos de partida y 1 pregunta que puede hacer a los demás grupos.`,
  },
  {
    id: 'p16',
    category: 'Gestión Docente',
    title: 'Correo claro y empático para familias',
    tip: 'Recuerda rellenar los datos concretos fuera de la IA para proteger la privacidad.',
    template: `Redacta una plantilla de mensaje breve, respetuoso y colaborativo para enviar a familias de {{stage}} sobre [MOTIVO: inicio de proyecto, excursión, consejos de estudio en {{subject}} o convocatoria de tutoría].
Usa párrafos cortos, tono cercano y deja huecos entre corchetes como [FECHA] y [DETALLE] para personalizarlo yo.`,
  },
  {
    id: 'p17',
    category: 'Gestión Docente',
    title: 'Resumir normativa o documento largo en puntos accionables',
    tip: 'Ahorra tiempo extrayendo qué cambia realmente en tu aula.',
    template: `Resume el siguiente documento educativo (sin datos personales) para un/a docente de {{subject}} en {{stage}}.
Entrégalo en 3 apartados:
1. Ideas clave en 5 viñetas claras.
2. Qué acciones concretas implica para mi práctica diaria.
3. Fechas o requisitos clave si aparecen en el texto.

Texto:
[PEGA AQUÍ EL DOCUMENTO PÚBLICO]`,
  },
  {
    id: 'p18',
    category: 'Gestión Docente',
    title: 'Reunión de departamento: orden del día y acuerdos',
    tip: 'Prepara reuniones más breves, enfocadas y con compromisos claros.',
    template: `Propón un orden del día de 45 minutos para una reunión del departamento de {{subject}} ({{stage}}) cuyo objetivo es [OBJETIVO: coordinar evaluación, unificar criterios o compartir recursos de IA].
Incluye tiempos por punto y una plantilla breve de acta con columnas: Acuerdo | Persona responsable | Plazo.`,
  },
];
