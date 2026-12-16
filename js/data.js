/**
 * Aula IA Quest — Formación práctica y guiada en IA para docentes.
 * Enfoque dual: Formación a distancia para personas adultas y Educación ordinaria para adolescentes.
 * Incluye pasos secuenciales guiados, entregables breves útiles y guion privado del formador (Sergio).
 */

export const ANTIGRAVITY_URL = 'https://antigravity.google/';

/**
 * Control de apertura de sesiones para los participantes.
 * Cambia `open: false` a `open: true` cuando quieras abrir una sesión de forma permanente para todo el mundo.
 * Mientras siga en `false`, también puedes abrirla en directo en clase con `unlockCode` o copiando el enlace desde Modo Formador.
 */
export const SESSION_RELEASE_CONFIG = {
  s1: { open: true, unlockCode: '' },
  s2: { open: false, unlockCode: 'AMUNT' },
  s3: { open: false, unlockCode: 'VALENCIA' },
};

export const MODALITIES = {
  distancia_adultos: {
    id: 'distancia_adultos',
    shortLabel: 'A distancia · Adultos',
    fullLabel: 'Formación a distancia para personas adultas',
    audience: 'alumnado adulto en formación a distancia',
    environment: 'el aula virtual y el estudio autónomo asincrónico',
    keyNeeds:
      'instrucciones autocontenidas muy claras, ejemplos conectados con la vida cotidiana/laboral, flexibilidad y autoevaluación para avanzar sin depender de una clase presencial',
    typicalTask: 'una tarea evaluable que se entrega a través del aula virtual',
  },
  ordinaria_adolescentes: {
    id: 'ordinaria_adolescentes',
    shortLabel: 'Ordinaria · Adolescentes',
    fullLabel: 'Educación ordinaria con adolescentes (ESO / Bachillerato / FP)',
    audience: 'alumnado adolescente en educación ordinaria',
    environment: 'una sesión presencial en clase',
    keyNeeds:
      'actividades dinámicas y visuales, ritmo variado, motivación cercana a su realidad, apoyos DUA para distintos ritmos y trabajo activo en el aula',
    typicalTask: 'un proyecto o actividad evaluable realizada en clase',
  },
};

export const LEVELS = [
  { level: 1, minXp: 0, title: 'Explorador/a del Claustro' },
  { level: 2, minXp: 150, title: 'Creador/a con Antigravity' },
  { level: 3, minXp: 300, title: 'Guía de IA Crítica' },
  { level: 4, minXp: 450, title: 'Docente IA Completo/a' },
];

export const BADGES = [
  {
    id: 's1',
    name: 'Creador/a Antigravity',
    caption: 'Antigravity · Creaste y entregaste tu primer recurso interactivo',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  },
  {
    id: 's2',
    name: 'Guía de IA Crítica',
    caption: 'IA con alumnado · Diseñaste tu mini-guía y prompts socráticos',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  },
  {
    id: 's3',
    name: 'Arquitecto/a de Rúbricas',
    caption: 'Rúbricas · Construiste tu rúbrica observable, lista de comprobación y feedback',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  },
  {
    id: 'lab',
    name: 'Tallerista C-R-O-F',
    caption: 'Bonus · Construiste y guardaste un prompt propio en el Laboratorio',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  },
];

export const MISSIONS = [
  {
    id: 's1',
    slug: 'antigravity',
    shortTitle: 'Antigravity',
    badgeId: 's1',
    title: 'Diseño de materiales con IA: Antigravity',
    shortDesc:
      'Pasa de pedir texto plano a crear actividades interactivas, fichas autoevaluables o mini-webs listas para el aula virtual o presencial, sin saber programar.',
    duration: 'Sesión guiada',
    deliverableBadge: 'Producto: 1 recurso interactivo + ficha breve',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      generalTitle: '1. En general: ¿qué es Google Antigravity y cómo se utiliza?',
      generalIntro:
        'Google Antigravity es un entorno de creación asistido por agentes de IA. A diferencia de un chat tradicional que solo te devuelve texto plano, en Antigravity describes en lenguaje natural lo que necesitas y la IA planifica, construye los archivos reales, los muestra funcionando y los va ajustando contigo. En el día a día sirve, por ejemplo, para crear un planificador interactivo de viajes o presupuesto familiar, un recetario con lista de la compra automática o una página web personal / invitación interactiva para un evento.',
      flowSteps: [
        {
          label: '1. Describes qué necesitas',
          detail: 'Escribes en tu idioma qué recurso quieres, para quién y con qué objetivo (sin código).',
        },
        {
          label: '2. Antigravity lo construye',
          detail: 'Crea el material interactivo real y te lo enseña funcionando al momento.',
        },
        {
          label: '3. Pides ajustes cortos',
          detail: 'Conversas para pulirlo («letra más grande», «añade pistas») hasta dejarlo listo.',
        },
      ],
      teachingTitle: '2. Enfoque inmediato en la docencia',
      intro:
        'Llevado a nuestras clases, eso significa dejar de pelearte con formatos o programación: describes el recurso que imaginas para {{audience}} en {{subject}} y sales con una actividad interactiva real (tarjetas de repaso, ejercicios con pistas inmediatas o guías visuales) lista para el aula virtual o presencial.',
      bullets: [
        'Fórmula rápida de 4 piezas (M-O-I-E): 1) Modalidad y público ({{modalityLabel}}), 2) Objetivo concreto de {{subject}}, 3) Interacción deseada (autocomprobación, pistas, tarjetas o pasos guiados), 4) Estilo limpio y legible.',
        'Regla anti-saturación: pide UN recurso pequeño y útil para tu próxima unidad (por ejemplo, 5 preguntas con explicación), nunca una plataforma gigante el primer día.',
        'En adultos a distancia, pide siempre instrucciones autocontenidas y botón de «Ver pista»; en adolescentes en ordinaria, pide retos breves, progreso visual y ejemplos cercanos.',
        'Conversar para pulir es parte del método: tras la primera versión, pide 1 o 2 mejoras cortas («añade un botón para repetir las falladas», «simplifica el enunciado»).',
      ],
      beforePrompt:
        'Antigravity, créame una web completa para todo el curso de {{subject}} con muchos juegos y exámenes.',
      afterPrompt:
        'Crea una página web interactiva sencilla (un solo archivo HTML sin servidor) para {{audience}} en {{subject}} sobre [TEMA]. Incluye 1 resumen visual inicial y 5 ejercicios interactivos con pistas paso a paso y corrección inmediata. Prioriza {{keyNeeds}}.',
    },
    challenge: {
      scenario:
        'En tu departamento queréis usar Antigravity por primera vez para crear un material útil de {{subject}} dirigido a {{audience}}. ¿Cuál de estos encargos dará un recurso práctico sin agobiarse?',
      options: [
        {
          text: 'Pedirle: «Hazme una plataforma completa con registro de alumnos, base de datos, notas y todos los temas del curso».',
          correct: false,
          feedback:
            'Demasiado complejo para empezar: añade fricción técnica, cuentas innecesarias y problemas de privacidad (RGPD). Mejor un recurso ligero sin registro.',
        },
        {
          text: 'Pedirle: «Crea una actividad interactiva en una sola página sobre [TEMA] para {{audience}} con 5 retos prácticos, pista opcional, feedback inmediato y diseño limpio sin cuentas».',
          correct: true,
          feedback:
            '¡Clavado! Es concreto, ligero, 100 % útil para mañana mismo, respeta la privacidad (sin cuentas) y permite iterar en un momento si quieres cambiar algo.',
        },
        {
          text: 'Escribir únicamente: «Hazme algo bonito de {{subject}}».',
          correct: false,
          feedback:
            'Al no indicar modalidad ({{modalityLabel}}), tema ni tipo de interacción, el resultado será genérico y tendrás que rehacerlo casi entero.',
        },
      ],
    },
    practice: {
      goal: 'Ahora que ya se ha abierto Google Antigravity en una ventana nueva, copia este prompt guiado, sustituye [TEMA] por un contenido real tuyo y pide una mejora breve tras ver la primera versión.',
      promptTemplate: `Quiero crear un material educativo interactivo ligero (un solo archivo HTML autocontenido, sin cuentas ni servidor) para {{audience}} en {{subject}}.

Tema concreto: [ESCRIBE AQUÍ UN TEMA REAL DE TU PRÓXIMA UNIDAD]
Contexto de uso: {{environment}}.
Prioridades pedagógicas: {{keyNeeds}}.

Qué debe incluir el material:
1. Una introducción muy clara en 4 líneas con lo esencial del tema.
2. Una práctica interactiva de 5 actividades o casos progresivos con botón «Ver pista» y explicación breve cuando el alumnado responde (tanto si acierta como si falla).
3. Un resumen final de «Qué has dominado hoy» con botón para repetir las preguntas falladas.
4. Diseño limpio, cálido, muy legible en ordenador y móvil, sin sobrecargar la pantalla.`,
      checklist: [
        'He abierto Google Antigravity y pegado el prompt con un tema concreto de mi materia.',
        'He probado la primera versión interactiva que me ha generado Antigravity.',
        'He pedido al menos 1 ajuste de mejora (ej.: cambiar el nivel, añadir pistas o mejorar la legibilidad).',
      ],
    },
    deliverable: {
      title: 'Producto final · Diseño de materiales con IA: Antigravity',
      description:
        'Rellena estos 3 datos breves sobre el recurso interactivo que acabas de crear y descarga o copia tu ficha de entrega para enviársela a Sergio (junto a tu archivo HTML o una captura si quieres).',
      fields: [
        {
          id: 'topic',
          label: '1. Título y tema del recurso que has creado',
          placeholder: 'Ej.: Repaso interactivo de porcentajes y regla de tres — Matemáticas (Adultos a distancia)',
          multiline: false,
        },
        {
          id: 'output',
          label: '2. ¿Qué tipo de actividad interactiva te generó Antigravity? (puedes pegar enlace o nombre del archivo)',
          placeholder: 'Ej.: Una ficha HTML de 5 preguntas con botón de pista, explicación inmediata y repaso de fallos.',
          multiline: true,
        },
        {
          id: 'reflection',
          label: '3. ¿Qué mejora le pediste tras la primera versión y cómo lo usarás?',
          placeholder: 'Ej.: Le pedí letra más grande y ejemplos cotidianos; lo subiré al aula virtual como repaso voluntario.',
          multiline: true,
        },
      ],
    },
    trainerScript: {
      overview:
        'Ritmo de la sesión: 1) Explica brevemente qué es Google Antigravity y cómo funciona en general → 2) Aterriza enseguida en la docencia (esta misma web está hecha así) → 3) Reto breve para fijar criterio → 4) En el Paso 3 se les abre la ventana flotante de Antigravity para practicar → 5) Ficha entregable.',
      steps: {
        guia: {
          say: '«Antes de tocar nada, vamos en dos tiempos rápidos. Primero, en general: ¿qué es Google Antigravity? A diferencia de un chat que solo te da texto, aquí describes en lenguaje natural lo que quieres construir y sus agentes de IA lo fabrican y te lo enseñan funcionando (Describir → Ver funcionando → Pedir ajustes). En la vida diaria sirve para hacerse un planificador de viajes o presupuesto familiar, un recetario con lista de la compra o una web de invitación para un evento. Segundo, llevado enseguida a nuestra docencia: esta misma web está hecha así, sin programar. Vamos a abrir un momento el botón “Ver 20 ideas con demo en vivo por asignatura” para que cada departamento vea qué cosas puede construir en minutos, cerrando con las 3 “Ideas brillantes” del final.»',
          ask: '«¿Qué actividad repetitiva de vuestra materia os gustaría tener en versión interactiva para que el alumnado practique solo con pistas?»',
          watchOut:
            'Antigravity todavía NO se abre en este Paso 1 para que puedan atender a tu explicación sin distracciones; se abrirá automáticamente en una ventana nueva al pasar al Paso 3. Aclara que no hace falta entender nada de código.',
        },
        reto: {
          say: '«Antes de que se abra Antigravity, hacemos el reto rápido del Paso 2. Fijaos en por qué pedir “todo el curso con cuentas y base de datos” es la trampa más común al empezar.»',
          ask: '«¿Por qué creéis que un archivo único sin registro es mucho más práctico para nuestro alumnado adulto a distancia?»',
          watchOut:
            'Si alguien falla el reto, normalízalo con humor: «¡Para eso está el reto, mejor equivocarnos aquí en 10 segundos que perder media tarde!».',
        },
        aula: {
          say: '«Al entrar en este Paso 3 veréis que se abre Google Antigravity en una ventana nueva flotante (sin tapar del todo esta guía). Copiad el prompt, cambiad solo lo que está entre corchetes por un tema real que vayáis a dar pronto y pegadlo allí. Cuando os enseñe el resultado, probad a pedirle un cambio en una sola frase, como si hablarais con un diseñador.»',
          ask: '«¿Alguien quiere compartir en 30 segundos qué cambio le ha pedido a Antigravity?»',
          watchOut:
            'Si a alguien su navegador le bloqueó la ventana emergente, dile que pulse «Abrir Antigravity ↗» arriba. Recuerda que NO pongan nombres reales ni datos personales.',
        },
        entrega: {
          say: '«Para cerrar y que os quede constancia real sin deberes para casa: completad las 3 líneas del Paso 4, descargad o copiad vuestra ficha de entrega y subidla al espacio del curso. Así ya tenéis vuestro primer producto terminado y vuestra primera insignia.»',
          ask: '«¿Os imaginabais hace un rato salir de aquí con una actividad interactiva propia funcionando?»',
          watchOut:
            'Asegúrate de que todos pulsen «Completar sesión» al final para guardar sus +100 XP e insignia antes de cerrar el navegador.',
        },
      },
    },
  },
  {
    id: 's2',
    slug: 'ia-alumnado',
    shortTitle: 'IA con alumnado',
    badgeId: 's2',
    title: 'Enseñar al alumnado a usar la IA',
    shortDesc:
      'Convierte la IA en tutora de estudio y pensamiento crítico: semáforo de uso ético, prompts socráticos y cómo evitar el copia-pega vacío tanto en adultos como en adolescentes.',
    duration: 'Sesión guiada',
    deliverableBadge: 'Producto: Mini-guía de IA + 3 prompts para tu alumnado',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      generalTitle: '1. En general: qué hace bien la IA y dónde falla',
      generalIntro:
        'La IA generativa es extraordinaria para explicar con ejemplos, proponer preguntas de práctica o revisar borradores, pero no «comprende» la verdad: predice texto verosímil y puede inventarse datos o citas con total seguridad (alucinaciones). Si sustituye al esfuerzo de pensar, el aprendizaje desaparece.',
      flowSteps: [
        {
          label: '1. Sustitución (riesgo)',
          detail: 'Pedir la tarea hecha y copiar sin entender ni comprobar nada.',
        },
        {
          label: '2. Reglas claras (Semáforo)',
          detail: 'Acordar qué usos suman (Verde), cuáles exigen revisión (Ámbar) y qué es línea roja (Rojo).',
        },
        {
          label: '3. Tutoría socrática',
          detail: 'Usar la IA para recibir pistas, ejemplos y preguntas guía, no la respuesta final.',
        },
      ],
      teachingTitle: '2. Enfoque inmediato en la docencia',
      intro:
        'Tanto el alumnado adulto a distancia (que a menudo estudia solo por la noche) como los adolescentes en ordinaria ya tienen acceso a la IA. Nuestro papel no es convertirnos en «detectives del copia-pega», sino darles reglas transparentes y prompts concretos para estudiar mejor.',
      bullets: [
        'Cambio de pregunta clave: pasar de «Hazme este ejercicio» (sustitución) a «Explícame mi error y hazme 2 preguntas guía sin darme la solución» (tutoría socrática).',
        'Semáforo visual de aula: VERDE (pedir ejemplos cotidianos, practicar preguntas de examen, repasar vocabulario), ÁMBAR (pedir sugerencias de mejora sobre un borrador propio), ROJO (entregar texto generado como propio o subir datos personales).',
        'Entrenar el ojo crítico («Caza-alucinaciones»): enseñarles que la IA inventa citas, fechas o pasos matemáticos con mucha seguridad aparente, y que verificar fuentes es obligatorio.',
        'Declaración breve de transparencia: pedir 2 líneas al final de una tarea («He usado IA para... / No la he usado») reduce la picaresca y normaliza el buen uso, especialmente en educación a distancia.',
      ],
      beforePrompt:
        'Prohibido usar Inteligencia Artificial en esta asignatura bajo sanción.',
      afterPrompt:
        'Redacta una guía breve y motivadora (1 página) para {{audience}} en {{subject}} explicando con un semáforo (Verde/Ámbar/Rojo) cómo usar la IA como apoyo de estudio, incluyendo 3 prompts socráticos listos para copiar y un aviso claro de privacidad.',
    },
    challenge: {
      scenario:
        'En {{subject}} con {{audience}}, notas que varios estudiantes usan la IA para generar respuestas completas sin comprenderlas. ¿Qué medida didáctica funciona mejor sin multiplicar tu carga de corrección?',
      options: [
        {
          text: 'Pasar todas las entregas por un «detector automático de IA» y suspender directamente si marca un porcentaje alto.',
          correct: false,
          feedback:
            'Los detectores de IA cometen muchos falsos positivos (especialmente con textos bien estructurados o estudiantes no nativos) y no son fiables para sancionar.',
        },
        {
          text: 'Compartir un Semáforo de Uso claro, darles 3 prompts de tutor socrático para estudiar y pedir una breve nota de proceso («qué dudé, qué comprobé o qué cambié de mi borrador»).',
          correct: true,
          feedback:
            '¡Exacto! Clarifica las reglas, enseña un uso valioso para su autonomía y te permite evaluar su comprensión real sin convertirte en policía digital.',
        },
        {
          text: 'Ignorar el tema y no mencionar la IA en clase ni en el aula virtual.',
          correct: false,
          feedback:
            'El alumnado la usará igualmente, pero sin criterios éticos, sin saber detectar errores y con mayor riesgo de dependencia o mal uso.',
        },
      ],
    },
    practice: {
      goal: 'Con Google Antigravity abierto en la ventana nueva, genera en 1 paso la «Mini-guía de uso inteligente de la IA» lista para subir a tu aula virtual o entregar en clase.',
      promptTemplate: `Actúa como docente experto/a en alfabetización en IA y didáctica de {{subject}}.
Redacta una «Guía rápida de uso inteligente de la IA» (máximo 1 página, lenguaje cercano y respetuoso) dirigida directamente a {{audience}} para usar en {{environment}}.

Incluye exactamente estos 4 bloques claros:
1. Semáforo de uso en nuestra materia:
   - VERDE (usos recomendados para aprender mejor).
   - ÁMBAR (usos válidos solo si partes de tu propio borrador y lo revisas).
   - ROJO (qué no cuenta como trabajo propio y qué datos personales nunca debes escribir).
2. Tres «prompts de estudio» listos para que el alumnado los copie:
   - Uno para pedir explicaciones con ejemplos sencillos sobre un tema difícil.
   - Uno en modo «tutor socrático» que haga preguntas guía sin regalar la solución.
   - Uno para preparar un repaso autoevaluable antes de una prueba.
3. Regla de verificación en 30 segundos (cómo detectar si la IA se ha inventado un dato).
4. Plantilla breve de 2 líneas de «Transparencia de uso» para añadir opcionalmente a las tareas.`,
      checklist: [
        'He generado la mini-guía adaptada a mi materia y modalidad (adultos a distancia o adolescentes).',
        'He revisado el Semáforo Verde/Ámbar/Rojo para que encaje con las normas reales de mi asignatura.',
        'He comprobado que los 3 prompts de estudio guían al estudiante sin darle la tarea resuelta.',
      ],
    },
    deliverable: {
      title: 'Producto final · Enseñar al alumnado a usar la IA',
      description:
        'Guarda lo más útil que acabas de crear (tu Semáforo o tus 3 prompts socráticos) en esta ficha breve y descárgala o cópiala para entregársela a Sergio — ¡te quedará lista también para tu alumnado!',
      fields: [
        {
          id: 'topic',
          label: '1. Materia y grupo destinatario',
          placeholder: 'Ej.: Lengua y Literatura — Adultos a distancia (y adaptable a 4.º ESO)',
          multiline: false,
        },
        {
          id: 'output',
          label: '2. Pega aquí tu Semáforo resumido o tus 3 prompts socráticos para el alumnado',
          placeholder: 'Ej.: VERDE: repasar con tutor socrático · ÁMBAR: feedback sobre borrador propio · ROJO: entregar texto copiado...',
          multiline: true,
        },
        {
          id: 'reflection',
          label: '3. ¿Cómo vas a presentar esta guía a tus estudiantes?',
          placeholder: 'Ej.: Colgarla fijada al inicio del aula virtual y hacer 1 ejercicio corto de «Caza el error» en la unidad 2.',
          multiline: true,
        },
      ],
    },
    trainerScript: {
      overview:
        'Ritmo de la sesión: 1) Qué hace bien la IA y por qué falla (alucinaciones / sustitución) → 2) Aterrizaje docente: Semáforo + tutor socrático para bajar la ansiedad sobre el copia-pega → 3) Reto sobre detectores vs. proceso → 4) En el Paso 3 se abre Antigravity para crear la mini-guía de 1 página → 5) Ficha entregable.',
      steps: {
        guia: {
          say: '«Empezamos igual, en dos tiempos. Primero, en general: la IA es buenísima para explicar con ejemplos y practicar, pero puede inventarse datos con total convicción y, si hace el trabajo por ti, no aprendes. Segundo, llevado enseguida a nuestra docencia: tanto en adultos a distancia a las 11 de la noche como en adolescentes en ordinaria, el alumnado ya la usa. Por eso pasamos de prohibir a darles un Semáforo claro y prompts de tutor socrático.»',
          ask: '«¿Os habéis encontrado ya entregas sospechosas de IA? ¿Cómo os sentisteis al corregirlas?»',
          watchOut:
            'Insiste en el dato clave que verán en el Paso 2: los detectores de IA fallan muchísimo y pueden acusar injustamente a un alumno adulto que redacta de forma formal. Mejor transparencia y proceso.',
        },
        reto: {
          say: '«Abrid el Paso 2 y resolved el reto en pareja o individualmente. Fijaos en el matiz entre sancionar a ciegas y pedir una nota breve de proceso.»',
          ask: '«¿Qué diferencia notáis si en lugar de prohibir pedimos 2 líneas explicando cómo han usado (o no) la IA?»',
          watchOut:
            'Si surge el debate sobre exámenes a distancia, recuerda que el foco de hoy es cómo enseñarles a estudiar mejor y dejar claras las reglas del juego.',
        },
        aula: {
          say: '«Al entrar al Paso 3 se abre Antigravity en su ventana flotante. Vais a generar vuestra propia hoja de 1 página para el alumnado; si queréis darle un plus, podéis pedirle incluso que os la convierta en una tarjeta visual imprimible o página web limpia para el aula virtual.»',
          ask: '«Al leer los 3 prompts que os ha propuesto, ¿hay alguno que cambiaríais para hacerlo más claro para vuestro grupo?»',
          watchOut:
            'Anima a probar uno de los 3 prompts socráticos haciendo ellos mismos de «alumno que falla a propósito» para comprobar si realmente guía sin soltar la respuesta.',
        },
        entrega: {
          say: '«Pegad en el Paso 4 vuestro Semáforo o vuestros 3 prompts y descargad la ficha. Os lleváis el documento ya hecho para vuestra asignatura y a mí me queda constancia de vuestro trabajo de hoy.»',
          ask: '«¿Nos animamos a consensuar un Semáforo común para todo el centro partiendo de lo que habéis creado hoy?»',
          watchOut:
            'Recuerda pulsar «Completar sesión» para desbloquear la insignia «Guía de IA Crítica».',
        },
      },
    },
  },
  {
    id: 's3',
    slug: 'rubricas',
    shortTitle: 'Rúbricas',
    badgeId: 's3',
    title: 'Diseñar materiales con IA: rúbricas',
    shortDesc:
      'Crea rápidamente rúbricas con criterios observables, listas de comprobación antes de entregar y bancos de feedback formativo, conservando siempre el juicio humano.',
    duration: 'Sesión guiada',
    deliverableBadge: 'Producto: Rúbrica 4×4 + Lista «Antes de entregar»',
    xpChallenge: 50,
    xpPractice: 100,
    guide: {
      generalTitle: '1. En general: por qué la IA ayuda tanto a estructurar criterios',
      generalIntro:
        'Los modelos de IA destacan especialmente al transformar una idea general en estructuras ordenadas: tablas, niveles progresivos y redacción clara. Te quitan el bloqueo de la página en blanco en segundos, mientras tú conservas siempre el criterio y la decisión final.',
      flowSteps: [
        {
          label: '1. Borrador en segundos',
          detail: 'Convierte tu tarea en una matriz de criterios y 4 niveles progresivos al instante.',
        },
        {
          label: '2. Filtro humano docente',
          detail: 'Eliminas adjetivos vagos, ajustas pesos y adaptas la exigencia a tu programación.',
        },
        {
          label: '3. Claridad al entregar',
          detail: 'Sumas una lista «Antes de entregar» y frases de feedback para evaluar más rápido.',
        },
      ],
      teachingTitle: '2. Enfoque inmediato en la docencia',
      intro:
        'Aplicado a nuestras materias, no se trata solo de ahorrar tiempo corrigiendo: una rúbrica con conductas observables y una lista previa reducen drásticamente las dudas repetitivas en formación a distancia y dan autonomía al alumnado adolescente en ordinaria.',
      bullets: [
        'Regla de oro de redacción: pide 4 criterios clave × 4 niveles de desempeño con conductas observables (qué muestra el trabajo) y prohíbe adjetivos vagos como «regular», «adecuado» o «muy bien».',
        'En formación a distancia con adultos, acompaña siempre la rúbrica de una «Lista de comprobación antes de subir la tarea»: reduce dudas repetitivas y eleva la calidad de las entregas.',
        'En educación ordinaria con adolescentes, pide una versión simplificada en lenguaje cercano para hacer autoevaluación o coevaluación rápida en clase.',
        'Límite ético y RGPD: nunca subas trabajos con nombres del alumnado a una IA ni delegues en ella la calificación definitiva.',
      ],
      beforePrompt:
        'Hazme una rúbrica para evaluar una tarea de {{subject}}.',
      afterPrompt:
        'Crea una rúbrica en tabla (4 criterios × 4 niveles: En inicio, En proceso, Logrado, Destacado) para evaluar {{typicalTask}} de {{subject}} para {{audience}} sobre [TEMA]. Usa descriptores observables sin palabras vagas. Añade una lista de comprobación de 5 puntos «Antes de entregar» y 6 frases breves de feedback constructivo.',
    },
    challenge: {
      scenario:
        'Estás revisando el borrador de rúbrica que te dio la IA para {{typicalTask}} de {{subject}}. ¿Qué descriptor es realmente útil y formativo para {{audience}}?',
      options: [
        {
          text: 'Nivel Logrado: «El trabajo está bastante bien hecho y demuestra un conocimiento aceptable del tema».',
          correct: false,
          feedback:
            'Demasiado vago: «bastante bien» y «aceptable» no aclaran al estudiante qué debe incluir ni te facilitan corregir de forma homogénea.',
        },
        {
          text: 'Nivel Logrado: «Explica las 3 ideas principales con sus propias palabras, aporta al menos 1 ejemplo pertinente y organiza el texto en apartados claros sin errores graves».',
          correct: true,
          feedback:
            '¡Perfecto! Es concreto, observable y transparente: tanto el estudiante antes de entregar como tú al corregir sabéis exactamente qué se espera.',
        },
        {
          text: 'Subir los trabajos con nombre y apellidos a la IA y pedirle que aplique la rúbrica y ponga la nota final.',
          correct: false,
          feedback:
            'Nunca subas datos identificables del alumnado (RGPD) ni delegues la evaluación final en la IA: la calificación es siempre decisión docente.',
        },
      ],
    },
    practice: {
      goal: 'Con Google Antigravity abierto en la ventana nueva, genera tu kit completo de evaluación para una tarea real (Rúbrica 4×4 + Lista «Antes de entregar» + 6 frases de feedback) y revisa los descriptores con tu criterio docente.',
      promptTemplate: `Actúa como especialista en evaluación formativa en {{subject}} para {{audience}}.
Crea un kit completo de evaluación para {{typicalTask}} sobre [ESCRIBE AQUÍ TU TAREA O TEMA].

Entrega el resultado en 3 bloques listos para usar (si lo genero en Antigravity, puedes darme también una versión HTML imprimible limpia):
1. Rúbrica en formato tabla:
   - 4 criterios relevantes y equilibrados (incluye ponderación sugerida que sume 100 %).
   - 4 niveles de logro (En inicio, En proceso, Logrado, Destacado) con descriptores concretos y observables (sin adjetivos vagos como «bien», «regular» o «suficiente»).
2. Lista de comprobación «Antes de entregar» (5 ítems en primera persona: «He comprobado que...») redactada para {{environment}}.
3. Banco rápido de 6 comentarios de feedback constructivo (2 para nivel alto, 2 en proceso, 2 con apoyo) siguiendo la fórmula: logro concreto + paso práctico de mejora.`,
      checklist: [
        'He creado la rúbrica 4×4 para una tarea real de mi materia.',
        'He revisado y corregido cualquier adjetivo vago para que todos los criterios sean observables.',
        'Tengo lista la lista «Antes de entregar» y el banco de feedback para usarlos en la próxima entrega.',
      ],
    },
    deliverable: {
      title: 'Producto final · Diseñar materiales con IA: rúbricas',
      description:
        'Resume o pega tu rúbrica y lista de autoevaluación en esta ficha breve para entregársela a Sergio y dejarla lista para tu próxima tarea evaluable.',
      fields: [
        {
          id: 'topic',
          label: '1. Tarea evaluable y materia',
          placeholder: 'Ej.: Comentario de texto histórico o informe práctico (Unidad 3) — Geografía e Historia',
          multiline: false,
        },
        {
          id: 'output',
          label: '2. Pega aquí tu rúbrica (o tus 4 criterios con porcentajes + lista «Antes de entregar»)',
          placeholder: 'Ej.: 1) Contenido 30%, 2) Organización 25%, 3) Vocabulario 25%, 4) Corrección 20% + 5 ítems de comprobación.',
          multiline: true,
        },
        {
          id: 'reflection',
          label: '3. ¿Qué ajuste hiciste tú como docente sobre el borrador inicial de la IA?',
          placeholder: 'Ej.: Ajusté los porcentajes a mi programación y concreté el número mínimo de ejemplos en cada nivel.',
          multiline: true,
        },
      ],
    },
    trainerScript: {
      overview:
        'Ritmo de la sesión: 1) Por qué la IA brilla estructurando tablas y niveles (sin sustituir el juicio humano) → 2) Foco docente: rúbrica observable + lista «Antes de entregar» + feedback → 3) Reto de descriptores observables vs. vagos → 4) En el Paso 3 se abre Antigravity para crear el kit real → 5) Entrega y cierre.',
      steps: {
        guia: {
          say: '«De nuevo en dos tiempos rápidos. Primero, en general: la IA es excelente para quitar la hoja en blanco cuando toca ordenar criterios en tablas y progresiones, siempre manteniendo el juicio final en manos humanas. Segundo, llevado a nuestra docencia: vamos a pedirle no solo una rúbrica sin palabras vagas, sino dos extras que ahorran muchísimo tiempo: la lista “Antes de entregar” para el alumnado y 6 frases de feedback para nosotros.»',
          ask: '«¿Cuántos correos de “profe, ¿qué exactamente tengo que poner en la tarea?” os llegan antes de una fecha de entrega?»',
          watchOut:
            'Recalca la línea roja ética y legal: la IA crea la herramienta de evaluación, pero jamás metemos trabajos con nombres reales del alumnado ni dejamos que ponga la nota.',
        },
        reto: {
          say: '«Haced el reto del Paso 2. Mirad cómo cambia la claridad entre “está bastante bien” y un descriptor observable con evidencias concretas.»',
          ask: '«Si un estudiante lee ese descriptor antes de empezar la tarea, ¿creéis que entrega un trabajo mejor desde el principio?»',
          watchOut:
            'Si alguien pregunta cómo pasar la tabla a Moodle/Aules, comenta que pidiéndola en tabla clara o incluso en CSV/HTML desde Antigravity se copia o importa en segundos.',
        },
        aula: {
          say: '«Al pasar al Paso 3 se abre Antigravity en su ventana nueva. Elegid una tarea real que tengáis que evaluar pronto y lanzad el prompt. Cuando salga la tabla, vuestra misión docente es retocar al menos un criterio o porcentaje para que sea 100 % vuestra.»',
          ask: '«¿Qué os ha parecido el banco de 6 frases de feedback? ¿Ahorra tiempo al corregir en el aula virtual?»',
          watchOut:
            'Invita a probar también el interruptor «Ordinaria · Adolescentes» para ver cómo cambia el tono de la lista de autoevaluación hacia coevaluación en clase.',
        },
        entrega: {
          say: '«Completad la ficha final del Paso 4, descargad vuestra entrega y pulsad “Completar sesión”. ¡Y si pasáis por la pestaña “Guías y progreso” podéis sacar vuestra constancia con todas las insignias conseguidas!»',
          ask: '«Entre «Diseño de materiales con IA: Antigravity», «Enseñar al alumnado a usar la IA» y «Diseñar materiales con IA: rúbricas», ¿qué idea vais a aplicar primero esta misma semana?»',
          watchOut:
            'Recuérdales que pueden exportar su `.json` o descargar las guías de bolsillo de 1 hoja en la última pestaña para llevarse todo.',
        },
      },
    },
  },
];

export const PROMPT_CATEGORIES = [
  'Todas',
  'Antigravity',
  'IA con Alumnado',
  'Rúbricas',
  'Distancia · Adultos',
  'Ordinaria · Adolescentes',
  'Favoritas',
];

export const PROMPT_CARDS = [
  {
    id: 'p1',
    category: 'Antigravity',
    title: 'Ficha interactiva autoevaluable (1 archivo HTML)',
    tip: 'Ideal para pegar en Antigravity y subir luego al aula virtual o abrir en clase.',
    template: `Crea en Antigravity una página web interactiva autocontenida (HTML/CSS/JS sin servidor ni cuentas) para {{audience}} en {{subject}} sobre [TEMA].
Incluye un resumen breve de 4 puntos, 6 preguntas prácticas con botón «Ver pista», feedback inmediato al responder y pantalla final con resumen de aciertos. Prioriza {{keyNeeds}}.`,
  },
  {
    id: 'p2',
    category: 'Antigravity',
    title: 'Tarjetas de repaso giratorias (Flashcards)',
    tip: 'Perfecto para vocabulario, definiciones, fórmulas o conceptos clave en móvil y ordenador.',
    template: `Crea con Antigravity una aplicación web ligera de tarjetas de repaso (flashcards) sobre [TEMA] de {{subject}} para {{audience}}.
Incluye 12 tarjetas que se giran al hacer clic, botón «Ya me la sé / Repasar luego», barra de progreso y diseño limpio y legible en móvil.`,
  },
  {
    id: 'p3',
    category: 'Antigravity',
    title: 'Simulador de casos prácticos paso a paso',
    tip: 'Convierte un tema teórico en 3 decisiones reales con consecuencias explicadas.',
    template: `Diseña con Antigravity una mini-actividad interactiva de «Elige tu decisión» con 3 situaciones prácticas sobre [TEMA] en {{subject}} dirigidas a {{audience}}.
En cada paso el estudiante elige entre 3 opciones, recibe feedback pedagógico inmediato y al final obtiene un resumen imprimible de lo aprendido.`,
  },
  {
    id: 'p4',
    category: 'Antigravity',
    title: 'Guía visual interactiva con glosario y checklist',
    tip: 'Genial para sustituir PDFs largos por una página clara y agradable de estudiar.',
    template: `Crea con Antigravity una guía interactiva de estudio en una sola página sobre [TEMA] de {{subject}} para {{audience}}.
Estructura: 3 bloques desplegables claros, mini-glosario interactivo con 6 términos clave, un ejemplo resuelto paso a paso y una checklist final de autocomprobación.`,
  },
  {
    id: 'p5',
    category: 'IA con Alumnado',
    title: 'Prompt de «Tutor Socrático» para entregar al alumnado',
    tip: 'Dáselo a tus estudiantes para que la IA les guíe sin hacerles los deberes.',
    template: `Copia y pega esto para estudiar {{subject}} sobre [TEMA]:
«Actúa como mi tutor/a paciente de {{subject}}. Estoy preparando [TEMA]. NO me des la solución directa: hazme preguntas de una en una, dame pistas breves si me atasco y felicítame cuando razone bien un paso. Empieza con una pregunta sencilla de comprobación.»`,
  },
  {
    id: 'p6',
    category: 'IA con Alumnado',
    title: 'Actividad «Caza el error de la IA»',
    tip: 'Entrena el pensamiento crítico demostrando que la IA puede equivocarse con total seguridad.',
    template: `Crea para {{audience}} en {{subject}} un texto breve (150 palabras) o 4 ejercicios resueltos sobre [TEMA] que parezcan muy convincentes, pero introduce exactamente 3 errores conceptuales sutiles y realistas.
Añade al final una clave separada para el profesorado explicando cada fallo y qué pregunta hacer al alumnado para descubrirlo.`,
  },
  {
    id: 'p7',
    category: 'IA con Alumnado',
    title: 'Semáforo de uso ético de IA para el aula virtual',
    tip: 'Dejar claras las reglas desde el día 1 evita malentendidos y fomenta la transparencia.',
    template: `Redacta un aviso breve y positivo (máximo 200 palabras) para publicar en {{environment}} de {{subject}} dirigido a {{audience}} explicando nuestro Semáforo de IA:
- Verde: qué usos fomento para estudiar mejor.
- Ámbar: qué usos requieren borrador propio y revisión.
- Rojo: qué no está permitido y recordatorio de privacidad (no introducir datos personales).`,
  },
  {
    id: 'p8',
    category: 'IA con Alumnado',
    title: 'Prompt para que el alumnado pida feedback a su borrador',
    tip: 'Enseña a mejorar textos propios en lugar de pedir que la IA los escriba enteros.',
    template: `Plantilla para entregar a {{audience}} en {{subject}}:
«Lee mi borrador sobre [TEMA]. NO reescribas el texto por mí. Señala: 1) dos aspectos claros y bien logrados, 2) tres aspectos concretos que debo revisar (estructura, claridad o rigor) y 3) una pregunta que me ayude a mejorar el cierre por mí mismo/a.»`,
  },
  {
    id: 'p9',
    category: 'Rúbricas',
    title: 'Rúbrica observable (4×4) + ponderación en %',
    tip: 'Evita palabras vagas y deja listos los criterios para aula virtual o papel.',
    template: `Crea una rúbrica en tabla de 4 criterios (con porcentaje que sume 100 %) y 4 niveles (En inicio, En proceso, Logrado, Destacado) para evaluar {{typicalTask}} de {{subject}} dirigida a {{audience}} sobre [TEMA].
Usa únicamente conductas concretas y observables. Evita palabras vagas como «bien», «regular» o «adecuado».`,
  },
  {
    id: 'p10',
    category: 'Rúbricas',
    title: 'Traducir una rúbrica técnica a lista «Antes de entregar»',
    tip: 'Oro puro para adultos a distancia y adolescentes: clarifica qué revisar antes de enviar.',
    template: `Transforma esta rúbrica de {{subject}} en una lista de autoevaluación de 6 puntos claros en primera persona («He comprobado que...») dirigida a {{audience}}, con lenguaje cercano y directo para revisar antes de entregar {{typicalTask}}.

Pega aquí tus criterios:
[PEGA AQUÍ LOS CRITERIOS O RÚBRICA]`,
  },
  {
    id: 'p11',
    category: 'Rúbricas',
    title: 'Banco de feedback formativo para corregir más rápido',
    tip: 'Agiliza tus correcciones en el aula virtual manteniendo un tono cercano y útil.',
    template: `Crea un banco de 9 mensajes breves de feedback constructivo para corregir {{typicalTask}} de {{subject}} en {{audience}}:
- 3 para entregas excelentes (refuerzo + reto de ampliación).
- 3 para entregas en proceso (logro concreto + qué pulir).
- 3 para entregas con dificultad (ánimo + 1 paso pequeño alcanzable para reintentar).`,
  },
  {
    id: 'p12',
    category: 'Rúbricas',
    title: 'Rúbrica rápida de coevaluación entre pares',
    tip: 'Muy útil para que el alumnado aprenda a valorar trabajos con respeto y criterio.',
    template: `Diseña una ficha sencilla de coevaluación (3 criterios claros en escala de 3 niveles + un recuadro «Lo mejor de tu trabajo / Una sugerencia de mejora») para que {{audience}} valore una entrega de {{subject}} sobre [TEMA].`,
  },
  {
    id: 'p13',
    category: 'Distancia · Adultos',
    title: 'Guía de estudio semanal autocontenida (asincrónica)',
    tip: 'Pensada para personas adultas que compaginan estudios con trabajo y familia.',
    template: `Prepara una guía semanal de estudio autónomo de {{subject}} sobre [TEMA] para alumnado adulto en formación a distancia repartida en 3 bloques cortos y claros.
Incluye: qué objetivo lograrán, orden claro de pasos, un ejemplo aplicado a la vida real/laboral y 3 preguntas de autoevaluación con solución explicada.`,
  },
  {
    id: 'p14',
    category: 'Distancia · Adultos',
    title: 'Mensaje motivador de seguimiento para aula virtual',
    tip: 'Cercano, breve y sin datos personales (rellena los corchetes fuera de la IA).',
    template: `Redacta 2 plantillas breves y empáticas para publicar en el foro o mensajería de un curso a distancia para adultos de {{subject}}:
1) Recordatorio amable a mitad de unidad ofreciendo orientación para [TAREA].
2) Mensaje de ánimo tras las entregas destacando puntos fuertes comunes y 2 consejos rápidos para la siguiente unidad. Deja huecos [ENTRE CORCHETES].`,
  },
  {
    id: 'p15',
    category: 'Ordinaria · Adolescentes',
    title: 'Sesión presencial activa + adaptación DUA',
    tip: 'Estructura práctica para aula ordinaria con adolescentes y distintos ritmos.',
    template: `Diseña una sesión presencial activa de {{subject}} para adolescentes en educación ordinaria sobre [TEMA] en una tabla con 4 fases: gancho motivador, explicación breve con analogía cercana, práctica cooperativa o por parejas y ticket de salida.
Añade un apoyo rápido DUA (lectura fácil o pasos guiados) y un reto breve para quien termine antes.`,
  },
];
