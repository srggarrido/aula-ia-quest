import { normalizeLang } from './i18n.js';

/**
 * Galería de inspiración docente (Castellano / Valencià):
 * 17 ejemplos organizados en contenedores por asignatura + un contenedor transversal,
 * TODOS con demo interactiva real en vivo para proyectar delante del claustro.
 */

export const SHOWCASE_GROUPS = [
  {
    id: 'ciencias_nat',
    icon: '🧪',
    es: {
      title: 'Física, Química y Biología',
      subtitle: 'Simuladores visuales manipulables y diagramas interactivos sin equipo de laboratorio.',
    },
    va: {
      title: 'Física, Química i Biologia',
      subtitle: 'Simuladors visuals manipulables i diagrames interactius sense equip de laboratori.',
    },
  },
  {
    id: 'matematicas',
    icon: '📐',
    es: {
      title: 'Matemáticas',
      subtitle: 'Resolución paso a paso con pistas graduadas y práctica infinita autogenerada.',
    },
    va: {
      title: 'Matemàtiques',
      subtitle: 'Resolució pas a pas amb pistes graduades i pràctica infinita autogenerada.',
    },
  },
  {
    id: 'lengua_lit',
    icon: '✍️',
    es: {
      title: 'Lengua, Valencià y Literatura',
      subtitle: 'Análisis de textos por colores, figuras literarias, cohesión y comentario guiado.',
    },
    va: {
      title: 'Llengua, Valencià i Literatura',
      subtitle: 'Anàlisi de textos per colors, figures retòriques, cohesió i comentari guiat.',
    },
  },
  {
    id: 'idiomas_ipe',
    icon: '🌍',
    es: {
      title: 'Idiomas, IPE y Orientación',
      subtitle: 'Vocabulario con imagen y audio, Itinerario Personal para la Empleabilidad (IPE) y orientación laboral.',
    },
    va: {
      title: 'Idiomes, IPO (IPE) i Orientació',
      subtitle: "Vocabulari amb imatge i àudio, Itinerari Personal per a l'Ocupabilitat (IPO/IPE) i orientació laboral.",
    },
  },
  {
    id: 'humanidades',
    icon: '🏛️',
    es: {
      title: 'Geografía, Historia, Arte y Filosofía',
      subtitle: 'Líneas del tiempo, dilemas ramificados y comparadores interactivos de corrientes.',
    },
    va: {
      title: 'Geografia, Història, Art i Filosofia',
      subtitle: 'Línies del temps, dilemes ramificats i comparadors interactius de corrents.',
    },
  },
  {
    id: 'economia_fp',
    icon: '💼',
    es: {
      title: 'Economía, FP y Tecnología',
      subtitle: 'Calculadoras de vida real y simuladores de diagnóstico o protocolo técnico.',
    },
    va: {
      title: 'Economia, FP i Tecnologia',
      subtitle: 'Calculadores de vida real i simuladors de diagnòstic o protocol tècnic.',
    },
  },
  {
    id: 'transversal',
    icon: '✨',
    es: {
      title: 'Para cualquier asignatura (transversales y DUA)',
      subtitle: 'Recursos adaptables a cualquier materia: pensamiento crítico, autoevaluación, 3 ritmos DUA y repaso gamificado.',
    },
    va: {
      title: 'Per a qualsevol assignatura (transversals i DUA)',
      subtitle: 'Recursos adaptables a qualsevol matèria: pensament crític, autoavaluació, 3 ritmes DUA i repàs gamificat.',
    },
  },
];

export const SHOWCASE_EXAMPLES = [
  /* ===== 1. FÍSICA, QUÍMICA Y BIOLOGÍA ===== */
  {
    id: 'ex_simulador_ph',
    group: 'ciencias_nat',
    demoId: 'simulador_ph',
    icon: '🧪',
    es: {
      dept: 'Física y Química',
      modality: 'Distancia y Ordinaria',
      title: 'Simulador visual de laboratorio (Escala de pH 0–14)',
      desc: 'Permite manipular variables en directo y ver cómo reacciona el líquido, el color y el ejemplo cotidiano en cada punto exacto del pH 0 al 14.',
      classroomUse: 'Ideal para proyectar en clase o que el alumnado a distancia experimente desde casa.',
      prompt: `Crea en Google Antigravity un simulador educativo interactivo en un solo archivo HTML (sin cuentas ni servidor) sobre [FENÓMENO: ej. escala de pH 0-14 / ley de Ohm / ósmosis celular].
Incluye:
1. Un deslizador o controles interactivos que cambien una visualización en tiempo real (colores, valores o diagrama) con un ejemplo distinto en cada paso.
2. Ejemplos cotidianos claros y explicación breve para cada nivel.
3. Un mini-reto de 3 preguntas rápidas basadas en lo que acaban de probar.
Diseño limpio, cálido y legible en ordenador y móvil.`,
    },
    va: {
      dept: 'Física i Química',
      modality: 'Distància i Ordinària',
      title: 'Simulador visual de laboratori (Escala de pH 0–14)',
      desc: 'Permet manipular variables en directe i vore com reacciona el líquid, el color i l’exemple quotidià en cada punt exacte del pH 0 al 14.',
      classroomUse: "Ideal per a projectar a classe o perquè l'alumnat a distància experimente des de casa.",
      prompt: `Crea en Google Antigravity un simulador educatiu interactiu en un sol arxiu HTML (sense comptes ni servidor) sobre [FENOMEN: ex. escala de pH 0-14 / llei d'Ohm / osmosi cel·lular].
Inclou:
1. Un lliscador o controls interactius que canvien una visualització en temps real (colors, valors o diagrama) amb un exemple distint en cada pas.
2. Exemples quotidians clars i explicació breu per a cada nivell.
3. Un minirepte de 3 preguntes ràpides basades en el que acaben de provar.
Disseny net, càlid i llegible en ordinador i mòbil.`,
    },
  },
  {
    id: 'ex_esquema_clicable',
    group: 'ciencias_nat',
    demoId: 'esquema_clicable',
    icon: '🧬',
    es: {
      dept: 'Biología y Geología',
      modality: 'Distancia y Ordinaria',
      title: 'Esquema interactivo o mapa mudo clicable en SVG',
      desc: 'Un diagrama limpio en SVG (la célula, órganos, ecosistemas o mapa mudo) con «Modo Explorar» (tocas y ves la función) y «Modo Ponte a prueba».',
      classroomUse: 'Sustituye la fotocopia en blanco y negro por un recurso táctil con autoevaluación inmediata.',
      prompt: `Crea en Google Antigravity un diagrama interactivo en SVG (un solo archivo HTML) sobre [TEMA: ej. partes de la célula eucariota / aparato circulatorio / ríos de España].
Incluye 2 modos: «Modo Explorar» (al clicar cada zona muestra nombre y función) y «Modo Prueba» (pide localizar cada elemento en el dibujo con contador de aciertos).`,
    },
    va: {
      dept: 'Biologia i Geologia',
      modality: 'Distància i Ordinària',
      title: 'Esquema interactiu o mapa mut clicable en SVG',
      desc: 'Un diagrama net en SVG (la cèl·lula, òrgans, ecosistemes o mapa mut) amb «Mode Explorar» (toques i veus la funció) i «Mode Posa’t a prova».',
      classroomUse: 'Substitueix la fotocòpia en blanc i negre per un recurs tàctil amb autoavaluació immediata.',
      prompt: `Crea en Google Antigravity un diagrama interactiu en SVG (un sol arxiu HTML) sobre [TEMA: ex. parts de la cèl·lula eucariota / aparell circulatori / rius].
Inclou 2 modes: «Mode Explorar» (en clicar cada zona mostra nom i funció) i «Mode Prova» (demana localitzar cada element al dibuix amb comptador d'encerts).`,
    },
  },

  /* ===== 2. MATEMÁTICAS ===== */
  {
    id: 'ex_entrenador_pistas',
    group: 'matematicas',
    demoId: 'entrenador_pistas',
    icon: '📐',
    es: {
      dept: 'Matemáticas',
      modality: 'Ideal adultos a distancia',
      title: 'Entrenador de problemas con pistas graduadas',
      desc: 'En lugar de soltar la solución de golpe, el alumnado desbloquea Pista 1 (planteamiento), Pista 2 (operación) y Pista 3 (resultado) y puede cambiar de problema.',
      classroomUse: 'Reduce bloqueos estudiando solo en casa y evita que pidan la solución hecha.',
      prompt: `Crea en Google Antigravity un entrenador interactivo de problemas (un solo archivo HTML) sobre [TEMA: ej. porcentajes y descuentos / proporcionalidad / problemas de ecuaciones].
Incluye:
1. Un botón «Nuevo problema» que cambie los datos numéricos automáticamente.
2. Tres botones progresivos de ayuda: «Pista 1: Qué datos tengo», «Pista 2: Planteamiento» y «Pista 3: Solución explicada».
3. Una casilla para introducir la respuesta con corrección inmediata y mensaje de ánimo.`,
    },
    va: {
      dept: 'Matemàtiques',
      modality: 'Ideal adults a distància',
      title: 'Entrenador de problemes amb pistes graduades',
      desc: "En compte de soltar la solució de colp, l'alumnat desbloqueja Pista 1 (plantejament), Pista 2 (operació) i Pista 3 (resultat) i pot canviar de problema.",
      classroomUse: 'Redueix bloquejos estudiant sol a casa i evita que demanen la solució feta.',
      prompt: `Crea en Google Antigravity un entrenador interactiu de problemes (un sol arxiu HTML) sobre [TEMA: ex. percentatges i descomptes / proporcionalitat / problemes d'equacions].
Inclou:
1. Un botó «Nou problema» que canvie les dades numèriques automàticament.
2. Tres botons progressius d'ajuda: «Pista 1: Quines dades tinc», «Pista 2: Plantejament» i «Pista 3: Solució explicada».
3. Una casella per a introduir la resposta amb correcció immediata i missatge d'ànim.`,
    },
  },
  {
    id: 'ex_generador_infinito',
    group: 'matematicas',
    demoId: 'generador_infinito',
    icon: '♾️',
    es: {
      dept: 'Matemáticas',
      modality: 'Distancia y Ordinaria',
      title: 'Generador infinito de ejercicios con paso a paso',
      desc: 'Genera ejercicios nuevos al azar según dificultad (Básico, Intermedio o Reto), comprueba el resultado al instante y despliega la resolución completa paso a paso.',
      classroomUse: 'Fin a preparar 5 fichas distintas para practicar lo mismo o para recuperaciones.',
      prompt: `Crea en Google Antigravity un generador interactivo de ejercicios (un solo archivo HTML) sobre [TIPO DE EJERCICIO: ej. ecuaciones de 1.er grado / fracciones / derivadas].
Incluye selector de dificultad (Básico / Intermedio / Reto), botón «Generar nuevo ejercicio», campo de respuesta con comprobación inmediata y despliegue del procedimiento paso a paso.`,
    },
    va: {
      dept: 'Matemàtiques',
      modality: 'Distància i Ordinària',
      title: "Generador infinit d'exercicis amb pas a pas",
      desc: 'Genera exercicis nous a l’atzar segons dificultat (Bàsic, Intermedi o Repte), comprova el resultat a l’instant i desplega la resolució completa pas a pas.',
      classroomUse: 'Fi a preparar 5 fitxes distintes per a practicar el mateix o per a recuperacions.',
      prompt: `Crea en Google Antigravity un generador interactiu d'exercicis (un sol arxiu HTML) sobre [TIPUS D'EXERCICI: ex. equacions de 1r grau / fraccions / derivades].
Inclou selector de dificultat (Bàsic / Intermedi / Repte), botó «Generar nou exercici», camp de resposta amb comprovació immediata i desplegament del procediment pas a pas.`,
    },
  },

  /* ===== 3. LENGUA, VALENCIÀ Y LITERATURA ===== */
  {
    id: 'ex_comentarios_colores',
    group: 'lengua_lit',
    demoId: 'comentarios_colores',
    icon: '🖍️',
    es: {
      dept: 'Lengua, Valencià y Literatura',
      modality: 'Distancia y Ordinaria',
      title: 'Analizador visual de textos por código de colores',
      desc: 'Alterna entre 2 textos modelo, activa capas de color (tesis, argumentos, conectores y conclusión), toca cada fragmento para ver su explicación y resuelve una comprobación rápida.',
      classroomUse: 'Hace visible la estructura invisible de un texto argumentativo o periodístico y comprueba la comprensión al instante.',
      prompt: `Crea en Google Antigravity un analizador visual de textos modelo (un solo archivo HTML) para Lengua, Valencià o Literatura.
Incluye:
1. Selector entre 2 textos breves (ej. artículo de opinión y columna periodística).
2. Botones interruptor para resaltar por colores tesis, argumentos, conectores y conclusión, con nota explicativa al hacer clic en cada fragmento.
3. Dos preguntas rápidas de comprensión con corrección inmediata y explicación.`,
    },
    va: {
      dept: 'Llengua, Valencià i Literatura',
      modality: 'Distància i Ordinària',
      title: 'Analitzador visual de textos per codi de colors',
      desc: 'Alterna entre 2 textos model, activa capes de color (tesi, arguments, connectors i conclusió), toca cada fragment per a vore la seua explicació i resol una comprovació ràpida.',
      classroomUse: "Fa visible l'estructura invisible d'un text argumentatiu o periodístic i comprova la comprensió a l'instant.",
      prompt: `Crea en Google Antigravity un analitzador visual de textos model (un sol arxiu HTML) per a Llengua, Valencià o Literatura.
Inclou:
1. Selector entre 2 textos breus (ex. article d'opinió i columna periodística).
2. Botons interruptor per a ressaltar per colors tesi, arguments, connectors i conclusió, amb nota explicativa en fer clic en cada fragment.
3. Dues preguntes ràpides de comprensió amb correcció immediata i explicació.`,
    },
  },
  {
    id: 'ex_taller_lengua_lit',
    group: 'lengua_lit',
    demoId: 'taller_lengua_lit',
    icon: '📚',
    es: {
      dept: 'Lengua, Valencià y Literatura',
      modality: 'ESO, Bachillerato y Adultos',
      title: 'Taller completo de Literatura, Cohesión y Comentario de texto',
      desc: 'Tres laboratorios en una sola app: identificador de figuras literarias y métrica con versos clásicos, transformador en vivo de conectores textuales y esquema guiado de comentario en 5 fases.',
      classroomUse: 'Reúne en un solo recurso proyectable literatura, expresión escrita y estructura del comentario de texto.',
      prompt: `Crea en Google Antigravity un taller interactivo de Lengua y Literatura (un solo archivo HTML) con 3 pestañas:
1. «Figuras y métrica»: 4 fragmentos poéticos clásicos (Machado, Bécquer, Quevedo, Lorca o autores en valencià) para identificar el recurso estilístico con feedback inmediato y esquema métrico.
2. «Laboratorio de conectores»: un párrafo borrador repetitivo con 3 desplegables integrados para sustituir conectores informales por marcadores académicos y ver la mejora de cohesión en tiempo real.
3. «Comentario guiado»: 5 pasos interactivos (Tema, Estructura, Tesis, Recursos, Valoración) con fórmulas iniciales listas para escribir y un ejemplo resuelto.`,
    },
    va: {
      dept: 'Llengua, Valencià i Literatura',
      modality: 'ESO, Batxillerat i Adults',
      title: 'Taller complet de Literatura, Cohesió i Comentari de text',
      desc: "Tres laboratoris en una sola app: identificador de figures retòriques i mètrica amb versos d'Ausiàs March i Estellés, transformador en directe de connectors i esquema guiat de comentari en 5 fases.",
      classroomUse: 'Reuneix en un sol recurs projectable literatura valenciana/castellana, expressió escrita i comentari de text.',
      prompt: `Crea en Google Antigravity un taller interactiu de Llengua, Valencià i Literatura (un sol arxiu HTML) amb 3 pestanyes:
1. «Figures i mètrica»: 4 fragments poètics clàssics (Ausiàs March, Vicent Andrés Estellés...) per a identificar el recurs estilístic amb feedback immediat i esquema mètric.
2. «Laboratori de connectors»: un paràgraf esborrany repetitiu amb 3 desplegables integrats per a substituir connectors informals per marcadors acadèmics i vore la millora de cohesió en temps real.
3. «Comentari guiat»: 5 passos interactius (Tema, Estructura, Tesi, Recursos, Valoració) amb fórmules inicials llestes per a escriure i un exemple resolt.`,
    },
  },

  /* ===== 4. IDIOMAS, IPE Y ORIENTACIÓN ===== */
  {
    id: 'ex_flashcards',
    group: 'idiomas_ipe',
    demoId: 'flashcards',
    icon: '🗂️',
    es: {
      dept: 'Idiomas y Vocabulario técnico',
      modality: 'Distancia y Ordinaria',
      title: 'Tarjetas giratorias (Flashcards) con imagen y audio',
      desc: 'Baraja interactiva con ilustración visual en cada tarjeta, giro al tocar, lectura en voz alta del navegador y seguimiento de tarjetas dominadas.',
      classroomUse: 'Perfecta para vocabulario visual, modismos, expresiones en idiomas o términos técnicos.',
      prompt: `Crea en Google Antigravity una app ligera de tarjetas giratorias (flashcards) en un solo archivo HTML sobre [TEMA O VOCABULARIO DE IDIOMAS].
Incluye:
1. 10 tarjetas con imagen o ilustración SVG visual + término/expresión en el anverso, y significado + ejemplo real en el reverso.
2. Botón de audio opcional (usando Web Speech API del navegador) para escuchar la pronunciación.
3. Botones «Ya me la sé» y «Repetir luego» para repasar al final solo las pendientes.`,
    },
    va: {
      dept: 'Idiomes i Vocabulari tècnic',
      modality: 'Distància i Ordinària',
      title: 'Targetes giratòries (Flashcards) amb imatge i àudio',
      desc: 'Baralla interactiva amb il·lustració visual en cada targeta, gir en tocar, lectura en veu alta del navegador i seguiment de targetes dominades.',
      classroomUse: 'Perfecta per a vocabulari visual, modismes, expressions en idiomes o termes tècnics.',
      prompt: `Crea en Google Antigravity una app lleugera de targetes giratòries (flashcards) en un sol arxiu HTML sobre [TEMA O VOCABULARI D'IDIOMES].
Inclou:
1. 10 targetes amb imatge o il·lustració SVG visual + terme/expressió a l'anvers, i significat + exemple real al revers.
2. Botó d'àudio opcional (usant Web Speech API del navegador) per a escoltar la pronunciació.
3. Botons «Ja me la sé» i «Repetir després» per a repassar al final només les pendents.`,
    },
  },
  {
    id: 'ex_simulador_entrevista',
    group: 'idiomas_ipe',
    demoId: 'simulador_entrevista',
    icon: '💬',
    es: {
      dept: 'IPE (Empleabilidad), Orientación e Idiomas',
      modality: 'Ideal adultos y FP',
      title: 'Simulador de conversación o entrevista laboral',
      desc: 'Diálogo interactivo por turnos (entrevista de trabajo, reclamación formal o situación en otro idioma) donde cada respuesta recibe feedback de tono y registro.',
      classroomUse: 'Quita el miedo escénico practicando situaciones reales en un entorno seguro.',
      prompt: `Crea en Google Antigravity un simulador interactivo de diálogo en 5 turnos (un solo archivo HTML) para practicar [SITUACIÓN: ej. entrevista de trabajo / atención al cliente / diálogo en otro idioma].
En cada turno muestra 3 respuestas posibles (una adecuada, una demasiado informal y una mejorable), explica por qué funciona o falla cada registro y ofrece un resumen final de consejos.`,
    },
    va: {
      dept: 'IPO (Ocupabilitat), Orientació i Idiomes',
      modality: 'Ideal adults i FP',
      title: 'Simulador de conversa o entrevista laboral',
      desc: "Diàleg interactiu per torns (entrevista de treball, reclamació formal o situació en un altre idioma) on cada resposta rep feedback de to i registre.",
      classroomUse: 'Lleva la por escènica practicant situacions reals en un entorn segur.',
      prompt: `Crea en Google Antigravity un simulador interactiu de diàleg en 5 torns (un sol arxiu HTML) per a practicar [SITUACIÓ: ex. entrevista de treball / atenció al client / diàleg en un altre idioma].
En cada torn mostra 3 respostes possibles (una adequada, una massa informal i una millorable), explica per què funciona o falla cada registre i ofereix un resum final de consells.`,
    },
  },

  /* ===== 5. GEOGRAFÍA, HISTORIA, ARTE Y FILOSOFÍA ===== */
  {
    id: 'ex_linea_tiempo',
    group: 'humanidades',
    demoId: 'linea_tiempo',
    icon: '🧭',
    es: {
      dept: 'Geografía e Historia',
      modality: 'Distancia y Ordinaria',
      title: 'Línea del tiempo interactiva con causas y consecuencias',
      desc: 'Hitos clicables donde cada fecha despliega contexto, causa, consecuencia y una breve cita para conectar procesos históricos sin memorizar fechas sueltas.',
      classroomUse: 'Transforma un tema denso en un recorrido visual explorable al ritmo de cada estudiante.',
      prompt: `Crea en Google Antigravity una línea del tiempo interactiva (un solo archivo HTML) sobre [ETAPA HISTÓRICA O PROCESO].
Incluye:
1. Entre 5 y 6 hitos clicables ordenados cronológicamente con barra visual limpia.
2. Al hacer clic en cada hito: fecha, qué ocurrió en 3 líneas, 1 causa clave, 1 consecuencia y una cita o dato curioso.
3. Al final, una actividad rápida de ordenar o relacionar 3 hechos clave con feedback inmediato.`,
    },
    va: {
      dept: 'Geografia i Història',
      modality: 'Distància i Ordinària',
      title: 'Línia del temps interactiva amb causes i conseqüències',
      desc: 'Fites clicables on cada data desplega context, causa, conseqüència i una breu cita per a connectar processos històrics sense memoritzar dates soltes.',
      classroomUse: "Transforma un tema dens en un recorregut visual explorable al ritme de cada estudiant.",
      prompt: `Crea en Google Antigravity una línia del temps interactiva (un sol arxiu HTML) sobre [ETAPA HISTÒRICA O PROCÉS].
Inclou:
1. Entre 5 i 6 fites clicables ordenades cronològicament amb barra visual neta.
2. En fer clic en cada fita: data, què va passar en 3 línies, 1 causa clau, 1 conseqüència i una cita o dada curiosa.
3. Al final, una activitat ràpida d'ordenar o relacionar 3 fets clau amb feedback immediat.`,
    },
  },
  {
    id: 'ex_dilemas_aventura',
    group: 'humanidades',
    demoId: 'dilemas_aventura',
    icon: '⚖️',
    es: {
      dept: 'Filosofía, Ética y Sociales',
      modality: 'Ordinaria y Distancia',
      title: '«Elige tu propia aventura» de dilemas y casos',
      desc: 'Historia ramificada donde el alumnado decide ante un dilema cívico o ético y ve las consecuencias reales y la corriente filosófica con la que conecta su postura.',
      classroomUse: 'Dispara el debate en clase y conecta teorías abstractas con decisiones reales.',
      prompt: `Crea en Google Antigravity una actividad interactiva tipo «Elige tu propia aventura» (un solo archivo HTML) con 4 escenas y decisiones sobre [DILEMA O CASO HISTÓRICO/ÉTICO].
Cada elección muestra sus consecuencias inmediatas y la postura filosófica o histórica con la que conecta, terminando con una ficha breve de reflexión personal.`,
    },
    va: {
      dept: 'Filosofia, Ètica i Socials',
      modality: 'Ordinària i Distància',
      title: '«Tria la teua aventura» de dilemes i casos',
      desc: "Història ramificada on l'alumnat decideix davant un dilema cívic o ètic i veu les conseqüències reals i el corrent filosòfic amb què connecta la seua postura.",
      classroomUse: 'Dispara el debat a classe i connecta teories abstractes amb decisions reals.',
      prompt: `Crea en Google Antigravity una activitat interactiva tipus «Tria la teua aventura» (un sol arxiu HTML) amb 4 escenes i decisions sobre [DILEMA O CAS HISTÒRIC/ÈTIC].
Cada elecció mostra les seues conseqüències immediates i la postura filosòfica o històrica amb què connecta, acabant amb una fitxa breu de reflexió personal.`,
    },
  },
  {
    id: 'ex_comparador_corrientes',
    group: 'humanidades',
    demoId: 'comparador_corrientes',
    icon: '🏛️',
    es: {
      dept: 'Historia del Arte, Historia y Filosofía',
      modality: 'Distancia y Ordinaria',
      title: 'Comparador interactivo de autores, estilos o épocas',
      desc: 'Dos selectores lado a lado para contrastar al instante contexto, idea central, rasgos clave y obra representativa de dos movimientos o autores.',
      classroomUse: 'Ideal para síntesis de unidad, Bachillerato o pruebas de acceso.',
      prompt: `Crea en Google Antigravity un comparador interactivo (un solo archivo HTML) de 4 a 6 [AUTORES / ESTILOS ARTÍSTICOS / CORRIENTES].
Permite seleccionar dos a la vez para ver lado a lado contexto, idea central, diferencias clave y obras representativas, más un minijuego de «¿A cuál pertenece esta afirmación?».`,
    },
    va: {
      dept: "Història de l'Art, Història i Filosofia",
      modality: 'Distància i Ordinària',
      title: "Comparador interactiu d'autors, estils o èpoques",
      desc: "Dos selectors costat a costat per a contrastar a l'instant context, idea central, trets clau i obra representativa de dos moviments o autors.",
      classroomUse: "Ideal per a síntesi d'unitat, Batxillerat o proves d'accés.",
      prompt: `Crea en Google Antigravity un comparador interactiu (un sol arxiu HTML) de 4 a 6 [AUTORS / ESTILS ARTÍSTICS / CORRENTS].
Permet seleccionar-ne dos alhora per a vore costat a costat context, idea central, diferències clau i obres representatives, més un minijoc de «A quin pertany aquesta afirmació?».`,
    },
  },

  /* ===== 6. ECONOMÍA, FP Y TECNOLOGÍA ===== */
  {
    id: 'ex_calculadora_vida',
    group: 'economia_fp',
    demoId: 'calculadora_vida',
    icon: '💶',
    es: {
      dept: 'Economía y Matemáticas aplicadas',
      modality: 'Ideal adultos a distancia',
      title: 'Simulador de vida real: presupuesto, nómina o ahorro',
      desc: 'Calculadora visual donde mueven ingresos o porcentajes y ven al instante la barra de reparto (regla 50/30/20) y el ahorro acumulado al cabo de un año.',
      classroomUse: 'Conecta de inmediato con el alumnado adulto y hace tangible cualquier concepto financiero.',
      prompt: `Crea en Google Antigravity una calculadora visual educativa (un solo archivo HTML) para entender [TEMA: ej. presupuesto mensual 50-30-20 / una nómina paso a paso / interés compuesto / factura eléctrica].
Incluye controles deslizantes, gráfico visual sencillo sin librerías externas, explicaciones emergentes de cada concepto y 2 casos prácticos guiados.`,
    },
    va: {
      dept: 'Economia i Matemàtiques aplicades',
      modality: 'Ideal adults a distància',
      title: 'Simulador de vida real: pressupost, nòmina o estalvi',
      desc: "Calculadora visual on mouen ingressos o percentatges i veuen a l'instant la barra de repartiment (regla 50/30/20) i l'estalvi acumulat al cap d'un any.",
      classroomUse: "Connecta de seguida amb l'alumnat adult i fa tangible qualsevol concepte financer.",
      prompt: `Crea en Google Antigravity una calculadora visual educativa (un sol arxiu HTML) per a entendre [TEMA: ex. pressupost mensual 50-30-20 / una nòmina pas a pas / interés compost / factura elèctrica].
Inclou controls lliscants, gràfic visual senzill sense llibreries externes, explicacions emergents de cada concepte i 2 casos pràctics guiats.`,
    },
  },
  {
    id: 'ex_protocolo_fp',
    group: 'economia_fp',
    demoId: 'protocolo_fp',
    icon: '🛠️',
    es: {
      dept: 'FP, Tecnología e Informática',
      modality: 'FP y Ordinaria',
      title: 'Simulador de diagnóstico de averías o protocolo',
      desc: 'Plantea una incidencia realista paso a paso donde el estudiante decide qué comprobar primero, recibe alertas de seguridad/método y revisa el orden óptimo.',
      classroomUse: 'Entrena procedimientos de taller antes de tocar equipos reales o en semipresencial.',
      prompt: `Crea en Google Antigravity un simulador paso a paso de diagnóstico o protocolo (un solo archivo HTML) sobre [CASO TÉCNICO O PROTOCOLO DE TU MÓDULO].
Presenta los síntomas iniciales, 4 pasos de comprobación con decisiones, alertas de seguridad si eligen un paso riesgoso y un informe final con el orden óptimo explicado.`,
    },
    va: {
      dept: 'FP, Tecnologia i Informàtica',
      modality: 'FP i Ordinària',
      title: "Simulador de diagnòstic d'avaries o protocol",
      desc: "Planteja una incidència realista pas a pas on l'estudiant decideix què comprovar primer, rep alertes de seguretat/mètode i revisa l'orde òptim.",
      classroomUse: 'Entrena procediments de taller abans de tocar equips reals o en semipresencial.',
      prompt: `Crea en Google Antigravity un simulador pas a pas de diagnòstic o protocol (un sol arxiu HTML) sobre [CAS TÈCNIC O PROTOCOL DEL TEU MÒDUL].
Presenta els símptomes inicials, 4 passos de comprovació amb decisions, alertes de seguretat si trien un pas arriscat i un informe final amb l'orde òptim explicat.`,
    },
  },

  /* ===== 7. PARA CUALQUIER ASIGNATURA (TRANSVERSALES Y DUA) ===== */
  {
    id: 'ex_caza_errores',
    group: 'transversal',
    demoId: 'caza_errores',
    icon: '🔍',
    es: {
      dept: 'Todas las materias · Pensamiento crítico',
      modality: 'Distancia y Ordinaria',
      title: '«Caza los 3 errores» interactivo',
      desc: 'Presenta un texto o resolución aparentemente impecable donde el alumnado debe detectar y clicar 3 errores conceptuales sutiles escondidos.',
      classroomUse: 'Entrena lectura crítica y demuestra en clase por qué nunca debemos fiarnos a ciegas de la IA.',
      prompt: `Crea en Google Antigravity una actividad interactiva de «Caza los 3 errores» (un solo archivo HTML) sobre [TEMA DE TU MATERIA].
Incluye:
1. Un texto breve (o resolución de un problema) dividido en fragmentos clicables donde exactamente 3 contienen errores sutiles y realistas.
2. Cuando el alumnado hace clic en un error real, se resalta en verde y aparece la explicación de por qué estaba mal y cuál es la versión correcta.
3. Contador de progreso (0/3 → 3/3) y resumen final de repaso.`,
    },
    va: {
      dept: 'Totes les matèries · Pensament crític',
      modality: 'Distància i Ordinària',
      title: '«Caça els 3 errors» interactiu',
      desc: "Presenta un text o resolució aparentment impecable on l'alumnat ha de detectar i clicar 3 errors conceptuals subtils amagats.",
      classroomUse: 'Entrena lectura crítica i demostra a classe per què mai hem de fiar-nos a cegues de la IA.',
      prompt: `Crea en Google Antigravity una activitat interactiva de «Caça els 3 errors» (un sol arxiu HTML) sobre [TEMA DE LA TEUA MATÈRIA].
Inclou:
1. Un text breu (o resolució d'un problema) dividit en fragments clicables on exactament 3 contenen errors subtils i realistes.
2. Quan l'alumnat fa clic en un error real, es ressalta en verd i apareix l'explicació de per què estava malament i quina és la versió correcta.
3. Comptador de progrés (0/3 → 3/3) i resum final de repàs.`,
    },
  },
  {
    id: 'ex_rubrica_viva',
    group: 'transversal',
    demoId: 'rubrica_viva',
    icon: '✅',
    es: {
      dept: 'Todas las materias · Evaluación',
      modality: 'Ideal adultos a distancia',
      title: 'Rúbrica interactiva «Antes de entregar»',
      desc: 'El alumnado marca en qué nivel está su borrador en cada criterio y la página le devuelve al instante qué detalle concreto mejorar antes de subir la tarea.',
      classroomUse: 'Multiplica la calidad de las entregas y ahorra decenas de correos de dudas.',
      prompt: `Crea en Google Antigravity una rúbrica interactiva de autoevaluación «Antes de entregar» (un solo archivo HTML) para la tarea [NOMBRE DE LA TAREA].
Incluye:
1. 4 criterios observables con 4 niveles clicables cada uno (En inicio, En proceso, Logrado, Destacado).
2. Al marcar su nivel en cada criterio, muestra un indicador visual de preparación y 1 consejo concreto para subir al siguiente nivel.
3. Botón para copiar un breve resumen de autoevaluación (sin recoger datos personales ni notas oficiales).`,
    },
    va: {
      dept: 'Totes les matèries · Avaluació',
      modality: 'Ideal adults a distància',
      title: "Rúbrica interactiva «Abans d'entregar»",
      desc: "L'alumnat marca en quin nivell està el seu esborrany en cada criteri i la pàgina li retorna a l'instant quin detall concret millorar abans de pujar la tasca.",
      classroomUse: 'Multiplica la qualitat de les entregues i estalvia desenes de correus de dubtes.',
      prompt: `Crea en Google Antigravity una rúbrica interactiva d'autoavaluació «Abans d'entregar» (un sol arxiu HTML) per a la tasca [NOM DE LA TASCA].
Inclou:
1. 4 criteris observables amb 4 nivells clicables cadascun (En inici, En procés, Assolit, Destacat).
2. En marcar el seu nivell en cada criteri, mostra un indicador visual de preparació i 1 consell concret per a pujar al nivell següent.
3. Botó per a copiar un breu resum d'autoavaluació (sense recollir dades personals ni notes oficials).`,
    },
  },
  {
    id: 'ex_guia_3_ritmos',
    group: 'transversal',
    demoId: 'guia_3_ritmos',
    icon: '🎚️',
    es: {
      dept: 'Todas las materias · DUA',
      modality: 'Ideal adultos a distancia',
      title: 'Un mismo tema en 3 ritmos (Express / Normal / Profundizo)',
      desc: 'Con un solo clic arriba, el alumnado elige leer el tema en lectura fácil (con glosario clicable), en versión estándar o con ampliación y reto extra.',
      classroomUse: 'Atiende distintos niveles previos en un mismo aula virtual sin multiplicar archivos.',
      prompt: `Crea en Google Antigravity una guía interactiva de estudio DUA en 3 niveles (un solo archivo HTML) sobre [TEMA DE TU MATERIA].
Añade un selector superior con 3 pestañas: «Lectura fácil (esencial)», «Nivel estándar» y «Quiero profundizar», además de palabras clave clicables con su definición breve y 3 preguntas de autocomprobación.`,
    },
    va: {
      dept: 'Totes les matèries · DUA',
      modality: 'Ideal adults a distància',
      title: 'Un mateix tema en 3 ritmes (Exprés / Normal / Aprofundisc)',
      desc: "Amb un sol clic dalt, l'alumnat tria llegir el tema en lectura fàcil (amb glossari clicable), en versió estàndard o amb ampliació i repte extra.",
      classroomUse: 'Atén distints nivells previs en una mateixa aula virtual sense multiplicar arxius.',
      prompt: `Crea en Google Antigravity una guia interactiva d'estudi DUA en 3 nivells (un sol arxiu HTML) sobre [TEMA DE LA TEUA MATÈRIA].
Afig un selector superior amb 3 pestanyes: «Lectura fàcil (essencial)», «Nivell estàndard» i «Vull aprofundir», a més de paraules clau clicables amb la seua definició breu i 3 preguntes d'autocomprovació.`,
    },
  },
  {
    id: 'ex_escape_room',
    group: 'transversal',
    demoId: 'escape_room',
    icon: '🔐',
    es: {
      dept: 'Todas las materias · Gamificación',
      modality: 'Ideal adolescentes en ordinaria',
      title: 'Mini Escape Room de 4 candados para repasar',
      desc: 'Cuatro pruebas breves de la unidad: cada acierto desbloquea un dígito del código secreto hasta abrir la caja fuerte final.',
      classroomUse: 'Convierte la sesión previa al examen en una dinámica cooperativa muy motivadora.',
      prompt: `Crea en Google Antigravity un mini Escape Room educativo de 4 candados (un solo archivo HTML, sin cuentas) para repasar [TEMA DE TU UNIDAD].
Incluye una breve historia introductoria, 4 pruebas variadas (no solo tipo test) con botón de pista opcional, un candado final que se abre con los 4 dígitos obtenidos y pantalla de celebración.`,
    },
    va: {
      dept: 'Totes les matèries · Gamificació',
      modality: 'Ideal adolescents en ordinària',
      title: 'Mini Escape Room de 4 cadenats per a repassar',
      desc: 'Quatre proves breus de la unitat: cada encert desbloqueja un dígit del codi secret fins a obrir la caixa forta final.',
      classroomUse: "Converteix la sessió prèvia a l'examen en una dinàmica cooperativa molt motivadora.",
      prompt: `Crea en Google Antigravity un mini Escape Room educatiu de 4 cadenats (un sol arxiu HTML, sense comptes) per a repassar [TEMA DE LA TEUA UNITAT].
Inclou una breu història introductòria, 4 proves variades (no només tipus test) amb botó de pista opcional, un cadenat final que s'obri amb els 4 dígits obtinguts i pantalla de celebració.`,
    },
  },
];

/* ==========================================================================
   17 LIVE INTERACTIVE DEMOS (mounted directly inside #demo-modal-body)
   ========================================================================== */

export function renderLiveDemo(demoId, containerEl, lang = 'es') {
  const isVa = normalizeLang(lang) === 'va';
  containerEl.innerHTML = '';

  const MAP = {
    simulador_ph: renderPhSimulator,
    esquema_clicable: renderCellSvgDemo,
    entrenador_pistas: renderMathHintTrainer,
    generador_infinito: renderInfiniteGeneratorDemo,
    comentarios_colores: renderColorAnalyzerDemo,
    taller_lengua_lit: renderLenguaTallerDemo,
    flashcards: renderFlashcardsDemo,
    simulador_entrevista: renderInterviewDemo,
    linea_tiempo: renderTimelineDemo,
    dilemas_aventura: renderDilemmaDemo,
    comparador_corrientes: renderComparatorDemo,
    calculadora_vida: renderBudgetCalculatorDemo,
    protocolo_fp: renderFpDiagnosticDemo,
    caza_errores: renderErrorHuntDemo,
    rubrica_viva: renderLiveRubricDemo,
    guia_3_ritmos: renderThreePacesDemo,
    escape_room: renderEscapeRoomDemo,
  };

  const fn = MAP[demoId];
  if (fn) fn(containerEl, isVa);
}

/* ---------- 1. pH Simulator (15 UNIQUE values: pH 0 to 14!) ---------- */
function renderPhSimulator(root, isVa) {
  const PH_SCALE = [
    { ph: 0, color: '#a61c1c', es: ['Ácido extremo', 'Ácido de batería (ácido sulfúrico concentrado)', 'Concentración máxima de iones H⁺. Altamente corrosivo: solo se manipula con equipo de protección.'], va: ['Àcid extrem', 'Àcid de bateria (àcid sulfúric concentrat)', 'Concentració màxima d’ions H⁺. Altament corrosiu: només es manipula amb equip de protecció.'] },
    { ph: 1, color: '#cf2e23', es: ['Ácido muy fuerte', 'Jugo gástrico del estómago (HCl)', 'Permite digerir alimentos y eliminar bacterias; el estómago se protege con una mucosa especial.'], va: ['Àcid molt fort', 'Suc gàstric de l’estómac (HCl)', 'Permet digerir aliments i eliminar bacteris; l’estómac es protegeix amb una mucosa especial.'] },
    { ph: 2, color: '#e24c24', es: ['Ácido fuerte', 'Zumo de limón o vinagre doméstico', 'Sabor ácido intenso; reacciona visiblemente con bicarbonato liberando burbujas de CO₂.'], va: ['Àcid fort', 'Suc de llima o vinagre domèstic', 'Sabor àcid intens; reacciona visiblement amb bicarbonat alliberant bombolles de CO₂.'] },
    { ph: 3, color: '#ec6e22', es: ['Ácido notable', 'Refresco de cola o zumo de naranja', 'Contiene ácido cítrico o fosfórico; el consumo frecuente puede desgastar el esmalte dental.'], va: ['Àcid notable', 'Refresc de cola o suc de taronja', 'Conté àcid cítric o fosfòric; el consum freqüent pot desgastar l’esmalt dental.'] },
    { ph: 4, color: '#f09224', es: ['Ácido moderado', 'Tomate triturado o zumo de uva', 'Acidez útil para conservar salsas porque dificulta el crecimiento de microorganismos.'], va: ['Àcid moderat', 'Tomaca triturada o suc de raïm', 'Acidesa útil per a conservar salses perquè dificulta el creixement de microorganismes.'] },
    { ph: 5, color: '#e0b024', es: ['Ácido suave', 'Café solo o agua de lluvia natural', 'El agua de lluvia disuelve CO₂ atmosférico formando ácido carbónico débil (≈ pH 5,6).'], va: ['Àcid suau', 'Café sol o aigua de pluja natural', 'L’aigua de pluja dissol CO₂ atmosfèric formant àcid carbònic dèbil (≈ pH 5,6).'] },
    { ph: 6, color: '#b4be2a', es: ['Ligeramente ácido', 'Leche fresca (≈ pH 6,5)', 'Muy próxima a la neutralidad; si fermenta a yogur, el ácido láctico baja su pH a ~4,5.'], va: ['Lleugerament àcid', 'Llet fresca (≈ pH 6,5)', 'Molt pròxima a la neutralitat; si fermenta a iogurt, l’àcid làctic baixa el seu pH a ~4,5.'] },
    { ph: 7, color: '#2f855a', es: ['Neutro', 'Agua pura destilada (25 °C)', 'Equilibrio exacto entre iones H⁺ y OH⁻. Es el punto de referencia central de toda la escala.'], va: ['Neutre', 'Aigua pura destil·lada (25 °C)', 'Equilibri exacte entre ions H⁺ i OH⁻. És el punt de referència central de tota l’escala.'] },
    { ph: 8, color: '#2b7a78', es: ['Ligeramente básico', 'Agua de mar (≈ pH 8,1) o clara de huevo', 'Las sales disueltas tamponan el océano y permiten la vida marina y la formación de corales.'], va: ['Lleugerament bàsic', 'Aigua de mar (≈ pH 8,1) o clara d’ou', 'Les sals dissoltes tamponen l’oceà i permeten la vida marina i la formació de coralls.'] },
    { ph: 9, color: '#286f99', es: ['Base suave', 'Bicarbonato sódico disuelto en agua', 'Neutraliza ácidos suavemente; se usa en repostería, limpieza suave y como antiácido casero.'], va: ['Base suau', 'Bicarbonat sòdic dissolt en aigua', 'Neutralitza àcids suaument; s’usa en rebosteria, neteja suau i com a antiàcid casolà.'] },
    { ph: 10, color: '#2b5ca8', es: ['Base moderada', 'Leche de magnesia (hidróxido de magnesio)', 'Suspensión alcalina utilizada en farmacia para aliviar la acidez gástrica sin resultar cáustica.'], va: ['Base moderada', 'Llet de magnèsia (hidròxid de magnesi)', 'Suspensió alcalina utilitzada en farmàcia per a alleujar l’acidesa gàstrica sense ser càustica.'] },
    { ph: 11, color: '#3b4ba8', es: ['Base notable', 'Amoníaco doméstico diluido', 'Gran poder desengrasante en limpieza del hogar; conviene usar en espacios ventilados y nunca mezclar con lejía.'], va: ['Base notable', 'Amoníac domèstic diluït', 'Gran poder desengreixant en neteja de la llar; convé usar en espais ventilats i mai mesclar amb lleixiu.'] },
    { ph: 12, color: '#533ea3', es: ['Base fuerte', 'Agua jabonosa concentrada / detergente alcalino', 'Tacto resbaladizo característico de las bases fuertes al saponificar grasas.'], va: ['Base forta', 'Aigua sabonosa concentrada / detergent alcalí', 'Tacte relliscós característic de les bases fortes en saponificar greixos.'] },
    { ph: 13, color: '#61308f', es: ['Base muy fuerte', 'Lejía doméstica (hipoclorito sódico)', 'Potente desinfectante y blanqueante; irritante para piel y ojos, requiere guantes.'], va: ['Base molt forta', 'Lleixiu domèstic (hipoclorit sòdic)', 'Potent desinfectant i blanquejant; irritant per a pell i ulls, requereix guants.'] },
    { ph: 14, color: '#44206e', es: ['Base extrema', 'Sosa cáustica / desatascador (NaOH)', 'Alcalinidad máxima (alta concentración de OH⁻); altamente corrosiva para tejidos orgánicos.'], va: ['Base extrema', 'Sosa càustica / desembossador (NaOH)', 'Alcalinitat màxima (alta concentració d’OH⁻); altament corrosiva per a teixits orgànics.'] },
  ];

  root.innerHTML = `
    <div class="demo-stage">
      <p class="demo-lead">${
        isVa
          ? 'Mou el lliscador de 0 a 14: cada valor té el seu propi color, exemple quotidià i explicació científica:'
          : 'Mueve el deslizador de 0 a 14: cada valor tiene su propio color, ejemplo cotidiano y explicación científica:'
      }</p>
      <div class="demo-ph-layout">
        <div class="demo-beaker-wrap">
          <div class="demo-beaker">
            <div class="demo-beaker-liquid" id="demo-ph-liquid"></div>
            <span class="demo-beaker-val" id="demo-ph-badge">pH 7</span>
          </div>
        </div>
        <div class="demo-ph-info">
          <div class="demo-ph-type" id="demo-ph-type"></div>
          <div class="demo-ph-example" id="demo-ph-example"></div>
          <p class="demo-ph-note" id="demo-ph-note"></p>
        </div>
      </div>
      <div class="demo-slider-wrap">
        <label for="demo-ph-range" class="demo-slider-labels">
          <span>${isVa ? '0 · Àcid extrem' : '0 · Ácido extremo'}</span>
          <strong>pH <span id="demo-ph-num">7</span></strong>
          <span>${isVa ? '14 · Base extrema' : '14 · Base extrema'}</span>
        </label>
        <input type="range" id="demo-ph-range" min="0" max="14" step="1" value="7" class="demo-range" />
      </div>
    </div>
  `;

  const range = root.querySelector('#demo-ph-range');
  const liquid = root.querySelector('#demo-ph-liquid');
  const badge = root.querySelector('#demo-ph-badge');
  const num = root.querySelector('#demo-ph-num');
  const typeEl = root.querySelector('#demo-ph-type');
  const exEl = root.querySelector('#demo-ph-example');
  const noteEl = root.querySelector('#demo-ph-note');

  const update = () => {
    const val = Math.max(0, Math.min(14, Number(range.value)));
    const info = PH_SCALE[val];
    const [cat, example, note] = isVa ? info.va : info.es;
    liquid.style.background = info.color;
    liquid.style.height = `${34 + val * 4}%`;
    badge.textContent = `pH ${val}`;
    num.textContent = String(val);
    typeEl.textContent = cat;
    typeEl.style.color = info.color;
    exEl.textContent = `${isVa ? 'Exemple quotidià:' : 'Ejemplo cotidiano:'} ${example}`;
    noteEl.textContent = note;
  };

  range.addEventListener('input', update);
  update();
}

/* ---------- 2. Interactive SVG Cell Diagram (Explore + Quiz) ---------- */
function renderCellSvgDemo(root, isVa) {
  const PARTS = isVa
    ? [
        { id: 'membrana', name: 'Membrana plasmàtica', fn: 'Envolta la cèl·lula i regula què entra i què ix (nutrients i residus).' },
        { id: 'nucli', name: 'Nucli cel·lular', fn: 'Conté l’ADN i coordina totes les activitats de la cèl·lula.' },
        { id: 'mitocondri', name: 'Mitocondri', fn: 'Central energètica: produeix energia (ATP) mitjançant la respiració cel·lular.' },
        { id: 'vacuol', name: 'Vacúol / Citoplasma', fn: 'Emmagatzema aigua i substàncies de reserva dins el medi intern cel·lular.' },
      ]
    : [
        { id: 'membrana', name: 'Membrana plasmática', fn: 'Rodea la célula y regula qué entra y qué sale (nutrientes y residuos).' },
        { id: 'nucli', name: 'Núcleo celular', fn: 'Contiene el ADN y coordina todas las actividades de la célula.' },
        { id: 'mitocondri', name: 'Mitocondria', fn: 'Central energética: produce energía (ATP) mediante la respiración celular.' },
        { id: 'vacuol', name: 'Vacuola / Citoplasma', fn: 'Almacena agua y sustancias de reserva dentro del medio interno celular.' },
      ];

  let mode = 'explore';
  let selectedId = 'nucli';
  let quizIdx = 0;
  let quizMsg = '';
  let quizOk = true;

  const paint = () => {
    const sel = PARTS.find((p) => p.id === selectedId) || PARTS[0];
    const target = PARTS[quizIdx];

    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <div class="demo-math-row">
            <button type="button" class="chip ${mode === 'explore' ? 'is-active' : ''}" id="cell-mode-explore">${isVa ? 'Modo Explorar' : 'Modo Explorar'}</button>
            <button type="button" class="chip ${mode === 'quiz' ? 'is-active' : ''}" id="cell-mode-quiz">${isVa ? 'Modo Posa’t a prova' : 'Modo Ponte a prueba'}</button>
          </div>
          ${
            mode === 'quiz'
              ? `<span class="demo-chip">${isVa ? 'Troba:' : 'Localiza:'} <strong>${target.name}</strong></span>`
              : `<span class="demo-chip">${isVa ? 'Toca qualsevol zona del dibuix' : 'Toca cualquier zona del dibujo'}</span>`
          }
        </div>
        <div class="demo-svg-layout">
          <svg viewBox="0 0 320 200" class="demo-cell-svg" role="img" aria-label="Diagrama celular">
            <ellipse cx="160" cy="100" rx="142" ry="84" fill="#eef6f1" stroke="#2f6b55" stroke-width="6" class="demo-svg-hit ${selectedId === 'membrana' && mode === 'explore' ? 'is-selected' : ''}" data-part="membrana" />
            <ellipse cx="160" cy="100" rx="130" ry="74" fill="#f7fbf8" stroke="none" class="demo-svg-hit" data-part="vacuol" />
            <circle cx="135" cy="96" r="36" fill="#d8643a" fill-opacity="0.22" stroke="#c8532a" stroke-width="3" class="demo-svg-hit ${selectedId === 'nucli' && mode === 'explore' ? 'is-selected' : ''}" data-part="nucli" />
            <circle cx="135" cy="96" r="11" fill="#c8532a" pointer-events="none" />
            <ellipse cx="222" cy="76" rx="26" ry="13" transform="rotate(-18 222 76)" fill="#2f6b55" fill-opacity="0.24" stroke="#2f6b55" stroke-width="2.5" class="demo-svg-hit ${selectedId === 'mitocondri' && mode === 'explore' ? 'is-selected' : ''}" data-part="mitocondri" />
            <ellipse cx="215" cy="134" rx="22" ry="16" fill="#3b7899" fill-opacity="0.22" stroke="#2f6888" stroke-width="2.5" class="demo-svg-hit ${selectedId === 'vacuol' && mode === 'explore' ? 'is-selected' : ''}" data-part="vacuol" />
            <text x="135" y="148" text-anchor="middle" font-size="11" fill="#8b3619" font-weight="700" pointer-events="none">${mode === 'explore' ? (isVa ? 'Nucli' : 'Núcleo') : '?'}</text>
            <text x="222" y="55" text-anchor="middle" font-size="10.5" fill="#235342" font-weight="700" pointer-events="none">${mode === 'explore' ? (isVa ? 'Mitocondri' : 'Mitocondria') : '?'}</text>
            <text x="215" y="164" text-anchor="middle" font-size="10.5" fill="#23526d" font-weight="700" pointer-events="none">${mode === 'explore' ? (isVa ? 'Vacúol' : 'Vacuola') : '?'}</text>
            <text x="46" y="42" font-size="10.5" fill="#2f6b55" font-weight="700" pointer-events="none">${mode === 'explore' ? 'Membrana' : '?'}</text>
          </svg>
          <div class="demo-tl-card">
            ${
              mode === 'explore'
                ? `<h4>${sel.name}</h4><p style="margin:0;color:var(--ink-secondary);font-size:var(--text-sm);">${sel.fn}</p>`
                : `<h4>${isVa ? 'Repte visual' : 'Reto visual'} (${quizIdx + 1}/${PARTS.length})</h4>
                   <p style="margin:0;color:var(--ink-secondary);font-size:var(--text-sm);">${isVa ? 'Fes clic a l’esquema damunt:' : 'Haz clic en el esquema sobre:'} <strong>${target.name}</strong></p>
                   ${quizMsg ? `<div class="challenge-feedback ${quizOk ? 'is-correct' : 'is-wrong'}" style="margin-top:0.65rem;">${quizMsg}</div>` : ''}`
            }
          </div>
        </div>
      </div>
    `;

    root.querySelector('#cell-mode-explore').addEventListener('click', () => {
      mode = 'explore';
      quizMsg = '';
      paint();
    });
    root.querySelector('#cell-mode-quiz').addEventListener('click', () => {
      mode = 'quiz';
      quizIdx = 0;
      quizMsg = '';
      paint();
    });
    root.querySelectorAll('[data-part]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const partId = el.dataset.part;
        if (mode === 'explore') {
          selectedId = partId;
          paint();
        } else {
          if (partId === PARTS[quizIdx].id) {
            quizOk = true;
            quizMsg = `✓ ${isVa ? 'Correcte!' : '¡Correcto!'} ${PARTS[quizIdx].fn}`;
            quizIdx = (quizIdx + 1) % PARTS.length;
          } else {
            quizOk = false;
            const clicked = PARTS.find((p) => p.id === partId);
            quizMsg = isVa
              ? `Has tocat «${clicked?.name}». Torna a provar!`
              : `Has tocado «${clicked?.name}». ¡Vuelve a intentarlo!`;
          }
          paint();
        }
      });
    });
  };

  paint();
}

/* ---------- 3. Graduated-Hint Math Trainer ---------- */
function renderMathHintTrainer(root, isVa) {
  const PROBLEMS = [
    { price: 80, disc: 25, ans: 60 },
    { price: 120, disc: 15, ans: 102 },
    { price: 60, disc: 20, ans: 48 },
    { price: 150, disc: 30, ans: 105 },
  ];
  let idx = 0;
  let hintsShown = 0;

  const paint = () => {
    const p = PROBLEMS[idx];
    const saved = (p.price * p.disc) / 100;
    const hints = isVa
      ? [
          `Pista 1 (Plantejament): Calcula primer quant és el ${p.disc} % de ${p.price} € i després resta-ho al preu inicial.`,
          `Pista 2 (Operació): ${p.price} × ${p.disc} ÷ 100 = ${saved} € de descompte.`,
          `Pista 3 (Resultat): ${p.price} € − ${saved} € = ${p.ans} € (preu final).`,
        ]
      : [
          `Pista 1 (Planteamiento): Calcula primero cuánto es el ${p.disc} % de ${p.price} € y luego réstalo al precio inicial.`,
          `Pista 2 (Operación): ${p.price} × ${p.disc} ÷ 100 = ${saved} € de descuento.`,
          `Pista 3 (Resultado): ${p.price} € − ${saved} € = ${p.ans} € (precio final).`,
        ];

    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-problem-box">
          <span class="demo-chip">${isVa ? 'Problema autogenerat' : 'Problema autogenerado'} #${idx + 1}</span>
          <p class="demo-problem-text">${
            isVa
              ? `Un curs o producte costa <strong>${p.price} €</strong> i té un descompte del <strong>${p.disc} %</strong>. Quant pagaràs finalment?`
              : `Un curso o producto cuesta <strong>${p.price} €</strong> y tiene un descuento del <strong>${p.disc} %</strong>. ¿Cuánto pagarás finalmente?`
          }</p>
        </div>
        <div class="demo-math-row">
          <input type="number" id="demo-math-input" class="input" placeholder="${isVa ? 'Escriu el preu final (€)' : 'Escribe el precio final (€)'}" style="max-width:220px;" />
          <button type="button" class="btn btn-sage btn-sm" id="demo-math-check">${isVa ? 'Comprovar' : 'Comprobar'}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="demo-math-hint" ${hintsShown >= 3 ? 'disabled' : ''}>
            ${isVa ? `Vore pista (${hintsShown}/3)` : `Ver pista (${hintsShown}/3)`}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="demo-math-next">↻ ${isVa ? 'Un altre problema' : 'Otro problema'}</button>
        </div>
        <div id="demo-math-feedback"></div>
        <div class="demo-hints-stack">
          ${hints.slice(0, hintsShown).map((h) => `<div class="demo-hint-card">${h}</div>`).join('')}
        </div>
      </div>
    `;

    root.querySelector('#demo-math-hint').addEventListener('click', () => {
      if (hintsShown < 3) {
        hintsShown += 1;
        paint();
      }
    });
    root.querySelector('#demo-math-next').addEventListener('click', () => {
      idx = (idx + 1) % PROBLEMS.length;
      hintsShown = 0;
      paint();
    });
    root.querySelector('#demo-math-check').addEventListener('click', () => {
      const raw = root.querySelector('#demo-math-input').value.trim();
      if (!raw) return;
      const val = Number(raw);
      const fb = root.querySelector('#demo-math-feedback');
      if (Math.abs(val - p.ans) < 0.01) {
        fb.innerHTML = `<div class="challenge-feedback is-correct" style="margin-top:0.75rem;">✓ ${
          isVa
            ? `Exacte! El preu final són ${p.ans} € (t'estalvies ${saved} €).`
            : `¡Exacto! El precio final son ${p.ans} € (te ahorras ${saved} €).`
        }</div>`;
      } else {
        fb.innerHTML = `<div class="challenge-feedback is-wrong" style="margin-top:0.75rem;">${
          isVa
            ? 'Encara no coincideix. Prova de desbloquejar una pista abans de tornar-ho a intentar!'
            : 'Todavía no coincide. ¡Prueba a desbloquear una pista antes de volver a intentarlo!'
        }</div>`;
      }
    });
  };

  paint();
}

/* ---------- 4. Infinite Math Exercise Generator ---------- */
function renderInfiniteGeneratorDemo(root, isVa) {
  let level = 'basic';
  let eq = null;
  let showSteps = false;
  let msg = '';
  let msgOk = true;

  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const generate = () => {
    const x = level === 'basic' ? randInt(2, 9) : level === 'mid' ? randInt(-6, 10) || 4 : randInt(-9, 12) || 5;
    const a = level === 'basic' ? randInt(2, 5) : level === 'mid' ? randInt(3, 8) : randInt(4, 11);
    const b = level === 'basic' ? randInt(1, 10) : randInt(-12, 15) || 3;
    const c = a * x + b;
    const signB = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
    const invB = b >= 0 ? `− ${b}` : `+ ${Math.abs(b)}`;
    eq = {
      text: `${a}x ${signB} = ${c}`,
      x,
      steps: isVa
        ? [
            `1. Passem el terme independent a l'altre costat: ${a}x = ${c} ${invB}`,
            `2. Operem: ${a}x = ${c - b}`,
            `3. Dividim entre ${a}: x = ${c - b} / ${a} = ${x}`,
          ]
        : [
            `1. Pasamos el término independiente al otro lado: ${a}x = ${c} ${invB}`,
            `2. Operamos: ${a}x = ${c - b}`,
            `3. Dividimos entre ${a}: x = ${c - b} / ${a} = ${x}`,
          ],
    };
    showSteps = false;
    msg = '';
  };

  generate();

  const paint = () => {
    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <div class="demo-math-row">
            <button type="button" class="chip ${level === 'basic' ? 'is-active' : ''}" data-gen-lvl="basic">${isVa ? 'Bàsic' : 'Básico'}</button>
            <button type="button" class="chip ${level === 'mid' ? 'is-active' : ''}" data-gen-lvl="mid">${isVa ? 'Intermedi' : 'Intermedio'}</button>
            <button type="button" class="chip ${level === 'hard' ? 'is-active' : ''}" data-gen-lvl="hard">${isVa ? 'Repte' : 'Reto'}</button>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="gen-new">♾️ ${isVa ? 'Generar nou exercici' : 'Generar nuevo ejercicio'}</button>
        </div>
        <div class="demo-problem-box" style="text-align:center;">
          <span class="demo-chip">${isVa ? 'Resol per a x' : 'Resuelve para x'}</span>
          <p class="demo-problem-text" style="font-family:var(--font-mono);font-size:1.45rem;font-weight:700;">${eq.text}</p>
        </div>
        <div class="demo-math-row">
          <input type="number" id="gen-input" class="input" placeholder="x = ..." style="max-width:160px;" />
          <button type="button" class="btn btn-sage btn-sm" id="gen-check">${isVa ? 'Comprovar' : 'Comprobar'}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="gen-steps">${showSteps ? (isVa ? 'Ocultar passos' : 'Ocultar pasos') : (isVa ? 'Vore resolució pas a pas' : 'Ver resolución paso a paso')}</button>
        </div>
        ${msg ? `<div class="challenge-feedback ${msgOk ? 'is-correct' : 'is-wrong'}">${msg}</div>` : ''}
        ${
          showSteps
            ? `<div class="demo-hints-stack">${eq.steps.map((s) => `<div class="demo-hint-card">${s}</div>`).join('')}</div>`
            : ''
        }
      </div>
    `;

    root.querySelectorAll('[data-gen-lvl]').forEach((b) => {
      b.addEventListener('click', () => {
        level = b.dataset.genLvl;
        generate();
        paint();
      });
    });
    root.querySelector('#gen-new').addEventListener('click', () => {
      generate();
      paint();
    });
    root.querySelector('#gen-steps').addEventListener('click', () => {
      showSteps = !showSteps;
      paint();
    });
    root.querySelector('#gen-check').addEventListener('click', () => {
      const raw = root.querySelector('#gen-input').value.trim();
      if (!raw) return;
      if (Number(raw) === eq.x) {
        msgOk = true;
        msg = isVa ? `✓ Clavat! x = ${eq.x}. Polsa «Generar nou exercici» per a continuar.` : `✓ ¡Clavado! x = ${eq.x}. Pulsa «Generar nuevo ejercicio» para seguir.`;
      } else {
        msgOk = false;
        msg = isVa ? 'No coincideix encara. Pots desplegar la resolució pas a pas!' : 'No coincide todavía. ¡Puedes desplegar la resolución paso a paso!';
      }
      paint();
    });
  };

  paint();
}

/* ---------- 5. Color-Coded Text Structure Analyzer (Upgraded) ---------- */
function renderColorAnalyzerDemo(root, isVa) {
  const MODELS = isVa
    ? [
        {
          id: 'opinion',
          label: "Article d'opinió (Mobilitat)",
          segments: [
            {
              key: 'tesis',
              text: 'Fomentar el transport públic gratuït en hores punta millora directament la qualitat de vida a les ciutats.',
              note: 'Tesi explícita inicial (estructura deductiva): presenta la postura que defensarà tot el text.',
            },
            {
              key: 'conn',
              text: 'En primer lloc,',
              note: "Connector d'ordre: anuncia l'obertura del primer argument i organitza la lectura.",
            },
            {
              key: 'arg',
              text: 'redueix els embussos i les emissions contaminants fins a un 25 % en els accessos urbans.',
              note: 'Argument de dada objectiva: aporta una xifra concreta i verificable per a sostindre la tesi.',
            },
            {
              key: 'conn',
              text: 'A més a més,',
              note: 'Connector additiu: suma una segona raó de pes en la mateixa direcció argumentativa.',
            },
            {
              key: 'arg',
              text: "garanteix la igualtat d'oportunitats per a estudiants i treballadors amb menys recursos.",
              note: 'Argument social o de valor: apel·la a un benefici compartit per tota la ciutadania.',
            },
            {
              key: 'conn',
              text: 'En definitiva,',
              note: 'Connector de tancament: avisa que arriba la síntesi final.',
            },
            {
              key: 'conc',
              text: 'invertir en mobilitat col·lectiva no és una despesa, sinó una inversió en salut i cohesió social.',
              note: 'Conclusió amb reformulació i antítesi («no és una despesa, sinó una inversió») per a reforçar la idea clau.',
            },
          ],
          quiz: {
            q: "Quin tipus d'estructura té aquest text?",
            opts: [
              { label: 'Deductiva (la tesi apareix al principi)', ok: true },
              { label: 'Inductiva (la tesi només apareix al final)', ok: false },
              { label: 'Narrativa cronològica', ok: false },
            ],
            okMsg: 'Exacte! La tesi obri el text i els arguments la desenvolupen després (estructura deductiva o analitzant).',
            failMsg: 'Fixa’t en la primera frase marcada en terracota: la tesi apareix ja a l’inici (estructura deductiva).',
          },
        },
        {
          id: 'columna',
          label: 'Columna periodística (Mòbils i atenció)',
          segments: [
            {
              key: 'arg',
              text: 'Cada notificació interromp la lectura profunda i obliga el cervell a reconcentrar-se des de zero.',
              note: 'Argument causal: descriu un efecte cognitiu reconeixible per a preparar la postura de l’autoria.',
            },
            {
              key: 'conn',
              text: 'No obstant això,',
              note: 'Connector adversatiu: introdueix un matís clau que evita una visió simplista del problema.',
            },
            {
              key: 'arg',
              text: 'prohibir sense educar no ensenya a conviure amb pantalles fora de l’horari escolar.',
              note: 'Contraargument matisat: amplia el debat cap a l’educació digital crítica.',
            },
            {
              key: 'conn',
              text: 'Per tant,',
              note: 'Connector consecutiu: deriva la tesi final directament dels raonaments previs.',
            },
            {
              key: 'tesis',
              text: 'el repte real dels centres no és només guardar el mòbil, sinó entrenar l’atenció voluntària de l’alumnat.',
              note: 'Tesi final (estructura inductiva): sintetitza la proposta principal al tancament.',
            },
            {
              key: 'conc',
              text: 'Aprendre a desconnectar és hui una competència bàsica d’estudi.',
              note: 'Tancament sentenciós que fixa el missatge en la memòria del lector.',
            },
          ],
          quiz: {
            q: 'Quina funció compleix el connector «No obstant això»?',
            opts: [
              { label: 'Afegir un exemple nou', ok: false },
              { label: 'Introduir un contrast o matís (adversatiu)', ok: true },
              { label: 'Indicar la conclusió final', ok: false },
            ],
            okMsg: 'Molt bé! «No obstant això» (o «tanmateix») és un marcador adversatiu que matisa la idea anterior.',
            failMsg: 'Revisa la frase que segueix a «No obstant això»: contrasta prohibir amb educar (connector adversatiu).',
          },
        },
      ]
    : [
        {
          id: 'opinion',
          label: 'Artículo de opinión (Movilidad)',
          segments: [
            {
              key: 'tesis',
              text: 'Fomentar el transporte público gratuito en horas punta mejora directamente la calidad de vida en las ciudades.',
              note: 'Tesis explícita inicial (estructura deductiva): presenta desde el principio la postura que defenderá el texto.',
            },
            {
              key: 'conn',
              text: 'En primer lugar,',
              note: 'Conector de orden: anuncia la apertura del primer argumento y guía la lectura.',
            },
            {
              key: 'arg',
              text: 'reduce los atascos y las emisiones contaminantes hasta un 25 % en los accesos urbanos.',
              note: 'Argumento de dato objetivo: aporta una cifra concreta y comprobable para sostener la tesis.',
            },
            {
              key: 'conn',
              text: 'Además,',
              note: 'Conector aditivo: suma una segunda razón de peso en la misma dirección argumentativa.',
            },
            {
              key: 'arg',
              text: 'garantiza la igualdad de oportunidades para estudiantes y trabajadores con menos recursos.',
              note: 'Argumento social o de valor: apela a un beneficio compartido por toda la ciudadanía.',
            },
            {
              key: 'conn',
              text: 'En definitiva,',
              note: 'Conector de cierre: avisa de que llega la síntesis final del argumento.',
            },
            {
              key: 'conc',
              text: 'invertir en movilidad colectiva no es un gasto, sino una inversión en salud y cohesión social.',
              note: 'Conclusión con antítesis («no es un gasto, sino una inversión») para fijar la idea clave.',
            },
          ],
          quiz: {
            q: '¿Qué tipo de estructura tiene este texto?',
            opts: [
              { label: 'Deductiva (la tesis aparece al principio)', ok: true },
              { label: 'Inductiva (la tesis solo aparece al final)', ok: false },
              { label: 'Narrativa cronológica', ok: false },
            ],
            okMsg: '¡Exacto! La tesis abre el texto y los argumentos la desarrollan después (estructura deductiva o analizante).',
            failMsg: 'Fíjate en la primera frase resaltada en terracota: la tesis aparece ya al principio (estructura deductiva).',
          },
        },
        {
          id: 'columna',
          label: 'Columna periodística (Móviles y atención)',
          segments: [
            {
              key: 'arg',
              text: 'Cada notificación interrumpe la lectura profunda y obliga al cerebro a reconcentrarse desde cero.',
              note: 'Argumento causal: describe un efecto cognitivo reconocible para preparar la tesis.',
            },
            {
              key: 'conn',
              text: 'Sin embargo,',
              note: 'Conector adversativo: introduce un matiz clave que evita una visión simplista del debate.',
            },
            {
              key: 'arg',
              text: 'prohibir sin educar no enseña a convivir con las pantallas fuera del horario escolar.',
              note: 'Contraargumento matizado: amplía el enfoque hacia la educación digital crítica.',
            },
            {
              key: 'conn',
              text: 'Por tanto,',
              note: 'Conector consecutivo: deriva la tesis final directamente de los razonamientos previos.',
            },
            {
              key: 'tesis',
              text: 'el verdadero reto de los centros no es solo guardar el móvil, sino entrenar la atención voluntaria del alumnado.',
              note: 'Tesis final (estructura inductiva): sintetiza la propuesta principal al cierre.',
            },
            {
              key: 'conc',
              text: 'Aprender a desconectar es hoy una competencia básica de estudio.',
              note: 'Cierre sentencioso que resume la intención comunicativa del texto.',
            },
          ],
          quiz: {
            q: '¿Qué función cumple el conector «Sin embargo» en el texto?',
            opts: [
              { label: 'Añadir un ejemplo adicional', ok: false },
              { label: 'Introducir un contraste o matiz (adversativo)', ok: true },
              { label: 'Cerrar la conclusión final', ok: false },
            ],
            okMsg: '¡Muy bien! «Sin embargo» es un marcador adversativo que introduce un matiz frente a la idea previa.',
            failMsg: 'Observa qué hace «Sin embargo»: contrasta prohibir frente a educar (función adversativa).',
          },
        },
      ];

  let modelIdx = 0;
  const active = { tesis: true, arg: true, conn: true, conc: true };
  let selectedSegIdx = 0;
  let quizChoice = null;

  const LABELS = isVa
    ? { tesis: 'Tesi', arg: 'Arguments', conn: 'Connectors', conc: 'Conclusió' }
    : { tesis: 'Tesis', arg: 'Argumentos', conn: 'Conectores', conc: 'Conclusión' };

  const paint = () => {
    const model = MODELS[modelIdx];
    const seg = model.segments[selectedSegIdx] || model.segments[0];
    const quiz = model.quiz;

    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <div class="demo-math-row">
            ${MODELS.map(
              (m, i) => `
              <button type="button" class="chip ${modelIdx === i ? 'is-active' : ''}" data-hl-model="${i}">
                ${m.label}
              </button>`
            ).join('')}
          </div>
          <span class="demo-chip">${isVa ? 'Toca qualsevol fragment per a vore la nota' : 'Toca cualquier fragmento para ver su nota'}</span>
        </div>

        <div class="demo-math-row">
          ${Object.entries(LABELS)
            .map(
              ([k, lbl]) => `
            <button type="button" class="chip ${active[k] ? 'is-active' : ''}" data-hl-key="${k}">
              <span class="hl-dot hl-dot-${k}"></span> ${lbl}
            </button>`
            )
            .join('')}
        </div>

        <div class="demo-hunt-text">
          ${model.segments
            .map((s, idx) => {
              const cls = active[s.key] ? `hl-${s.key}` : '';
              const isSel = selectedSegIdx === idx ? 'is-selected' : '';
              return `<span class="demo-hl-clickable ${cls} ${isSel}" data-hl-seg="${idx}" tabindex="0">${s.text}</span>`;
            })
            .join(' ')}
        </div>

        <div class="demo-hl-note">
          <span class="hl-dot hl-dot-${seg.key}"></span>
          <strong>${LABELS[seg.key]}:</strong> ${seg.note}
        </div>

        <div class="demo-tl-card">
          <h4 style="margin-bottom:0.45rem;">${isVa ? 'Comprovació ràpida' : 'Comprobación rápida'}: ${quiz.q}</h4>
          <div class="demo-math-row">
            ${quiz.opts
              .map(
                (o, i) => `
              <button type="button" class="chip ${quizChoice === i ? 'is-active' : ''}" data-hl-q="${i}">
                ${o.label}
              </button>`
              )
              .join('')}
          </div>
          ${
            quizChoice !== null
              ? `<div class="challenge-feedback ${quiz.opts[quizChoice].ok ? 'is-correct' : 'is-wrong'}" style="margin-top:0.65rem;">
                  ${quiz.opts[quizChoice].ok ? `✓ ${quiz.okMsg}` : quiz.failMsg}
                </div>`
              : ''
          }
        </div>
      </div>
    `;

    root.querySelectorAll('[data-hl-model]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modelIdx = Number(btn.dataset.hlModel);
        selectedSegIdx = 0;
        quizChoice = null;
        paint();
      });
    });
    root.querySelectorAll('[data-hl-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.hlKey;
        active[k] = !active[k];
        paint();
      });
    });
    root.querySelectorAll('[data-hl-seg]').forEach((el) => {
      el.addEventListener('click', () => {
        selectedSegIdx = Number(el.dataset.hlSeg);
        paint();
      });
    });
    root.querySelectorAll('[data-hl-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        quizChoice = Number(btn.dataset.hlQ);
        paint();
      });
    });
  };

  paint();
}

/* ---------- 5B. Comprehensive Lengua, Valencià & Literatura Workshop (3 Tabs) ---------- */
function renderLenguaTallerDemo(root, isVa) {
  let activeTab = 'figuras'; // 'figuras' | 'conectores' | 'comentario'

  /* --- Tab 1 Data: Canonical Literary Figures & Meter (ES & Authentic VA) --- */
  const POEMS = isVa
    ? [
        {
          author: 'Ausiàs March',
          work: 'Veles e vents (Segle d’Or valencià)',
          lines: [
            'Bullirà el mar com la cassola en forn,',
            "mudant color e l'estat natural...",
          ],
          meter: 'Decasíl·labs clàssics (4+6, art major)',
          correct: 'comparacio',
          options: [
            { id: 'comparacio', label: 'Comparació (símil) i hipèrbole' },
            { id: 'anafora', label: 'Anàfora' },
            { id: 'antitesi', label: 'Antítesi' },
            { id: 'personificacio', label: 'Personificació' },
          ],
          explain:
            'El nexe «com» compara directament la mar tempestuosa amb una cassola bullint al forn (símil amb força hiperbòlica), imatge molt domèstica típica d’Ausiàs March.',
        },
        {
          author: 'Vicent Andrés Estellés',
          work: 'Assumiràs la veu d’un poble (Llibre de meravelles)',
          lines: [
            "Assumiràs la veu d'un poble,",
            'i serà la veu del teu poble,',
            'i seràs, per a sempre, poble...',
          ],
          meter: 'Vers lliure amb ritme oratori i reiteratiu',
          correct: 'anafora',
          options: [
            { id: 'comparacio', label: 'Comparació (símil)' },
            { id: 'anafora', label: 'Anàfora i paral·lelisme' },
            { id: 'hiperbole', label: 'Hipèrbole' },
            { id: 'personificacio', label: 'Personificació' },
          ],
          explain:
            'Repeteix l’estructura sintàctica («i serà… / i seràs…») i la paraula clau «poble» al final de cada vers per a donar un to cívic, solemne i memorable.',
        },
        {
          author: 'Ausiàs March',
          work: 'Veles e vents (Estrofa I)',
          lines: [
            "Mestre i ponent contra d'ells veig armar;",
            'xaloc, llevant, los deuen subvenir...',
          ],
          meter: 'Decasíl·labs clàssics (4+6, rima consonant)',
          correct: 'personificacio',
          options: [
            { id: 'personificacio', label: 'Personificació' },
            { id: 'antitesi', label: 'Antítesi' },
            { id: 'comparacio', label: 'Comparació (símil)' },
            { id: 'hiperbole', label: 'Hipèrbole' },
          ],
          explain:
            'Atribueix accions humanes i militars als vents mediterranis (s’armen per a combatre i acudeixen a socórrer-se com aliats).',
        },
        {
          author: 'Vicent Andrés Estellés',
          work: 'Assumiràs la veu d’un poble',
          lines: [
            'Tu seràs la paraula viva,',
            'la paraula viva i amarga.',
          ],
          meter: 'Vers lliure contemporani',
          correct: 'metafora',
          options: [
            { id: 'metafora', label: 'Metàfora i contrast (antítesi)' },
            { id: 'comparacio', label: 'Comparació amb «com»' },
            { id: 'hiperbole', label: 'Hipèrbole' },
            { id: 'enumeracio', label: 'Enumeració caòtica' },
          ],
          explain:
            'Identifica directament la persona poètica amb «la paraula viva» (metàfora) i hi afegeix la tensió entre «viva» i «amarga» per a expressar compromís i dolor.',
        },
      ]
    : [
        {
          author: 'Antonio Machado',
          work: 'Proverbios y cantares XXIX',
          lines: [
            'Caminante, son tus huellas',
            'el camino y nada más;',
            'caminante, no hay camino,',
            'se hace camino al andar.',
          ],
          meter: 'Octosílabos (arte menor · rima asonante)',
          correct: 'metafora',
          options: [
            { id: 'metafora', label: 'Metáfora (el camino = la vida)' },
            { id: 'hiperbole', label: 'Hipérbole' },
            { id: 'personificacio', label: 'Personificación' },
            { id: 'simil', label: 'Comparación (símil)' },
          ],
          explain:
            'Identifica sin nexo comparativo el «camino» con la vida y las «huellas» con el pasado ya vivido, transmitiendo que cada persona construye su destino al vivir.',
        },
        {
          author: 'Gustavo Adolfo Bécquer',
          work: 'Rima LIII',
          lines: [
            'Volverán las oscuras golondrinas',
            'en tu balcón sus nidos a colgar,',
            'y otra vez con el ala a sus cristales',
            'jugando llamarán.',
          ],
          meter: 'Endecasílabos y heptasílabos (silva arromanzada)',
          correct: 'anafora',
          options: [
            { id: 'hiperbole', label: 'Hipérbole' },
            { id: 'anafora', label: 'Anáfora y paralelismo (estructura repetida)' },
            { id: 'antitesi', label: 'Antítesis' },
            { id: 'simil', label: 'Comparación (símil)' },
          ],
          explain:
            'El poema repite al inicio de varias estrofas «Volverán…» seguido del contraste «pero aquellas… no volverán», creando una musicalidad melancólica inconfundible.',
        },
        {
          author: 'Francisco de Quevedo',
          work: 'A una nariz (Soneto barroco)',
          lines: [
            'Érase un hombre a una nariz pegado,',
            'érase una nariz superlativa...',
          ],
          meter: 'Endecasílabos (arte mayor · soneto)',
          correct: 'hiperbole',
          options: [
            { id: 'hiperbole', label: 'Hipérbole (exageración burlesca)' },
            { id: 'personificacio', label: 'Personificación' },
            { id: 'simil', label: 'Comparación (símil)' },
            { id: 'antitesi', label: 'Antítesis' },
          ],
          explain:
            'Invierte de forma cómica la realidad («un hombre pegado a una nariz» en vez de al revés) llevando la exageración satírica al extremo junto con la anáfora «Érase…».',
        },
        {
          author: 'Federico García Lorca',
          work: 'Romance de la luna, luna',
          lines: [
            'La luna vino a la fragua',
            'con su polisón de nardos.',
            'El niño la mira mira.',
            'El niño la está mirando.',
          ],
          meter: 'Octosílabos (romance · rima asonante en pares)',
          correct: 'personificacio',
          options: [
            { id: 'simil', label: 'Comparación (símil)' },
            { id: 'hiperbole', label: 'Hipérbole' },
            { id: 'personificacio', label: 'Personificación' },
            { id: 'antitesi', label: 'Antítesis' },
          ],
          explain:
            'Lorca humaniza a la luna haciéndola entrar en la fragua vestida «con su polisón de nardos», cargando la escena de simbolismo y misterio.',
        },
      ];

  let poemIdx = 0;
  const poemAnswers = {};

  /* --- Tab 2 Data: Live Cohesion & Discourse Connectors Lab --- */
  const SLOTS = isVa
    ? [
        {
          id: 's1',
          role: 'Adversatiu (contrast)',
          before: 'Molts joves lligen textos digitals cada dia;',
          after: ' sovint els costa mantindre la concentració en una lectura llarga.',
          options: [
            { id: 'raw', label: 'però (registre col·loquial)', quality: 'weak', note: 'Correcte en sentit, però massa repetitiu en un text formal.' },
            { id: 'opt1', label: 'no obstant això', quality: 'best', note: 'Excel·lent marcador adversatiu formal: introdueix el contrast amb precisió acadèmica.' },
            { id: 'opt2', label: 'tanmateix', quality: 'best', note: 'Molt bona opció en valencià formal (equivalent elegant a «no obstant això»).' },
            { id: 'wrong', label: 'per exemple', quality: 'wrong', note: 'Error lògic: «per exemple» il·lustra una idea, no introdueix un contrast.' },
          ],
        },
        {
          id: 's2',
          role: 'Additiu (sumar raons)',
          before: '',
          after: ' les biblioteques escolars i els clubs de lectura ajuden a recuperar el plaer de llegir.',
          options: [
            { id: 'raw', label: 'i també (massa simple)', quality: 'weak', note: 'Vàlid oralment, però millorable en redaccions de Batxillerat o PAU.' },
            { id: 'opt1', label: 'A més a més,', quality: 'best', note: 'Marcador additiu natural i rigorós en valencià que suma un argument nou.' },
            { id: 'opt2', label: 'Així mateix,', quality: 'best', note: 'Molt adequat en registres formals per a afegir informació complementària.' },
            { id: 'wrong', label: 'En canvi,', quality: 'wrong', note: 'Error lògic: ací no s’oposen dues idees, sinó que se suma una mesura positiva.' },
          ],
        },
        {
          id: 's3',
          role: 'Consecutiu (tancament)',
          before: '',
          after: ' dedicar quinze minuts diaris a la lectura silenciosa millora la comprensió en totes les matèries.',
          options: [
            { id: 'raw', label: 'i llavors (informal)', quality: 'weak', note: 'Expressió oral: convé substituir-la per un connector consecutiu formal.' },
            { id: 'opt1', label: 'Per consegüent,', quality: 'best', note: 'Connector consecutiu impecable per a tancar el paràgraf amb rigor.' },
            { id: 'opt2', label: 'En conseqüència,', quality: 'best', note: 'Excel·lent tancament lògic que connecta causa i resultat.' },
            { id: 'wrong', label: 'Malgrat això,', quality: 'wrong', note: 'Error lògic: «malgrat això» indica oposició concessiva, no conseqüència.' },
          ],
        },
      ]
    : [
        {
          id: 's1',
          role: 'Adversativo (contraste)',
          before: 'Muchos jóvenes leen textos digitales cada día;',
          after: ' a menudo les cuesta mantener la concentración en una lectura extensa.',
          options: [
            { id: 'raw', label: 'pero (registro coloquial)', quality: 'weak', note: 'Correcto en sentido, pero demasiado repetitivo en un texto académico.' },
            { id: 'opt1', label: 'sin embargo,', quality: 'best', note: 'Excelente marcador adversativo formal: introduce el contraste con claridad.' },
            { id: 'opt2', label: 'no obstante,', quality: 'best', note: 'Opción muy precisa y elegante para un registro formal o de comentario.' },
            { id: 'wrong', label: 'por ejemplo,', quality: 'wrong', note: 'Error lógico: «por ejemplo» ilustra una idea, no expresa un contraste.' },
          ],
        },
        {
          id: 's2',
          role: 'Aditivo (sumar razones)',
          before: '',
          after: ' las bibliotecas escolares y los clubes de lectura ayudan a recuperar el placer de leer.',
          options: [
            { id: 'raw', label: 'y también (muy básico)', quality: 'weak', note: 'Válido en registro oral, pero mejorable en redacciones formales.' },
            { id: 'opt1', label: 'Además,', quality: 'best', note: 'Marcador aditivo claro y natural que suma un nuevo argumento.' },
            { id: 'opt2', label: 'Asimismo,', quality: 'best', note: 'Muy adecuado en textos expositivos y argumentativos formales.' },
            { id: 'wrong', label: 'En cambio,', quality: 'wrong', note: 'Error lógico: aquí no se oponen dos ideas, sino que se añade un apoyo.' },
          ],
        },
        {
          id: 's3',
          role: 'Consecutivo (cierre)',
          before: '',
          after: ' dedicar quince minutos diarios a la lectura silenciosa mejora la comprensión en todas las materias.',
          options: [
            { id: 'raw', label: 'y entonces (informal)', quality: 'weak', note: 'Expresión oral: conviene sustituirla por un conector consecutivo formal.' },
            { id: 'opt1', label: 'Por consiguiente,', quality: 'best', note: 'Conector consecutivo impecable para cerrar el párrafo con rigor.' },
            { id: 'opt2', label: 'En consecuencia,', quality: 'best', note: 'Excelente cierre lógico que enlaza causa y resultado.' },
            { id: 'wrong', label: 'A pesar de ello,', quality: 'wrong', note: 'Error lógico: «a pesar de ello» expresa concesión, no consecuencia.' },
          ],
        },
      ];

  const slotValues = { s1: 'raw', s2: 'raw', s3: 'raw' };

  /* --- Tab 3 Data: 5-Phase Guided Text Commentary Studio --- */
  const COMMENTARY_TEXT = isVa
    ? '«Dormir menys de set hores s’ha convertit en una medalla falsa de productivitat. Tot i això, la ciència demostra que un cervell cansat comet més errors i aprén pitjor. Descansar bé no és perdre el temps: és la base silenciosa de qualsevol aprenentatge.»'
    : '«Dormir menos de siete horas se ha convertido en una falsa medalla de productividad. Sin embargo, la ciencia demuestra que un cerebro cansado comete más errores y aprende peor. Descansar bien no es perder el tiempo: es la base silenciosa de cualquier aprendizaje.»';

  const PHASES = isVa
    ? [
        {
          id: 'p1',
          short: '1. Tema',
          title: '1. Tema i resum breu',
          what: 'Resumeix en una sola frase nominal (sense verbs conjugats si pots) de què tracta realment el text.',
          starter: '«El text planteja com a tema central…» / «El fragment reflexiona sobre…»',
          example: '«La importància del descans adequat com a condició imprescindible per a l’aprenentatge i el rendiment.»',
        },
        {
          id: 'p2',
          short: '2. Estructura',
          title: '2. Estructura externa i interna',
          what: 'Indica quants paràgrafs té (externa) i com s’organitzen les idees: introducció, desenvolupament i tancament (interna).',
          starter: '«Pel que fa a l’estructura interna, el text s’organitza en tres parts clares…»',
          example: '«Un sol paràgraf (estructura externa) dividit en: diagnòstic del mite social (1a oració), argument científic (2a) i tesi final inductiva (3a).»',
        },
        {
          id: 'p3',
          short: '3. Tesi',
          title: '3. Tesi i intenció comunicativa',
          what: 'Explica quina postura defensa l’autoria i què busca provocar en qui llig (convéncer, conscienciar, denunciar…).',
          starter: '«La tesi principal defensa que…, amb la intenció comunicativa de…»',
          example: '«Defensa que dormir bé és indispensable per a aprendre, amb la intenció de desmuntar la cultura de la hiperproductivitat.»',
        },
        {
          id: 'p4',
          short: '4. Recursos',
          title: '4. Recursos lingüístics i estilístics',
          what: 'Destaca 2 o 3 trets reals del text: registre, connectors, metàfores, contrastos o modalitat oracional.',
          starter: '«L’autoria reforça el seu missatge mitjançant recursos com…»',
          example: '«Metàfora (“medalla falsa”), connector adversatiu (“Tot i això”), antítesi (“no és perdre… és la base”) i registre estàndard divulgatiu.»',
        },
        {
          id: 'p5',
          short: '5. Valoració',
          title: '5. Valoració crítica personal',
          what: 'Aporta la teua opinió raonada amb almenys un argument propi o un exemple de la vida quotidiana (sense repetir el resum).',
          starter: '«Des del meu punt de vista, la postura del text resulta encertada perquè…»',
          example: '«Estic d’acord amb la tesi: en l’estudi d’adults i adolescents, una hora extra de son millora molt més la memòria que rellegir apunts de matinada.»',
        },
      ]
    : [
        {
          id: 'p1',
          short: '1. Tema',
          title: '1. Tema y resumen breve',
          what: 'Sintetiza en una sola frase nominal (breve y precisa) de qué trata realmente el texto sin contar anécdotas.',
          starter: '«El texto aborda como tema central…» / «El fragmento reflexiona sobre…»',
          example: '«La importancia del descanso adecuado como condición imprescindible para el aprendizaje y el rendimiento.»',
        },
        {
          id: 'p2',
          short: '2. Estructura',
          title: '2. Estructura externa e interna',
          what: 'Indica cuántos párrafos tiene (externa) y cómo progresan las ideas: introducción, desarrollo y cierre (interna).',
          starter: '«En cuanto a su estructura interna, el texto se organiza en tres partes diferenciadas…»',
          example: '«Un solo párrafo (externa) dividido en: diagnóstico del mito social (1.ª oración), argumento científico (2.ª) y tesis final inductiva (3.ª).»',
        },
        {
          id: 'p3',
          short: '3. Tesis',
          title: '3. Tesis e intención comunicativa',
          what: 'Formula con tus palabras la postura que defiende la autoría y qué efecto busca en el lector (convencer, concienciar…).',
          starter: '«La tesis principal sostiene que…, con la intención comunicativa de…»',
          example: '«Sostiene que dormir bien es indispensable para aprender, con la intención de desmontar la cultura de la hiperproductividad.»',
        },
        {
          id: 'p4',
          short: '4. Recursos',
          title: '4. Recursos lingüísticos y estilísticos',
          what: 'Señala 2 o 3 rasgos concretos citando el texto: registro, conectores, metáforas, antítesis o adjetivación.',
          starter: '«La autoría refuerza su argumentación mediante recursos como…»',
          example: '«Metáfora (“falsa medalla”), conector adversativo (“Sin embargo”), antítesis (“no es perder… es la base”) y registro estándar divulgativo.»',
        },
        {
          id: 'p5',
          short: '5. Valoración',
          title: '5. Valoración crítica personal',
          what: 'Expón tu opinión fundamentada con al menos un argumento o ejemplo propio (sin limitarte a repetir el resumen).',
          starter: '«Desde mi punto de vista, la postura del texto resulta acertada porque…»',
          example: '«Comparto la tesis: tanto en adultos a distancia como en adolescentes, dormir bien consolida mucho mejor lo estudiado que trasnochar repasando.»',
        },
      ];

  let phaseIdx = 0;
  const completedPhases = new Set(['p1']);

  const paint = () => {
    const tabsHtml = `
      <div class="demo-subtabs" role="tablist">
        <button type="button" class="demo-subtab ${activeTab === 'figuras' ? 'is-active' : ''}" data-ll-tab="figuras">
          🎭 ${isVa ? '1. Figures i mètrica' : '1. Figuras y métrica'}
        </button>
        <button type="button" class="demo-subtab ${activeTab === 'conectores' ? 'is-active' : ''}" data-ll-tab="conectores">
          🔗 ${isVa ? '2. Cohesió i connectors' : '2. Cohesión y conectores'}
        </button>
        <button type="button" class="demo-subtab ${activeTab === 'comentario' ? 'is-active' : ''}" data-ll-tab="comentario">
          📝 ${isVa ? '3. Comentari guiat' : '3. Comentario guiado'}
        </button>
      </div>
    `;

    let bodyHtml = '';

    if (activeTab === 'figuras') {
      const p = POEMS[poemIdx];
      const chosen = poemAnswers[poemIdx];
      const isRight = chosen === p.correct;
      const totalRight = POEMS.filter((pm, i) => poemAnswers[i] === pm.correct).length;

      bodyHtml = `
        <div class="demo-hunt-head">
          <span class="demo-chip">${isVa ? 'Fragment' : 'Fragmento'} ${poemIdx + 1}/${POEMS.length} · ${p.author}</span>
          <span class="mission-status-pill ${totalRight === POEMS.length ? 'is-done' : 'is-progress'}">
            ${totalRight}/${POEMS.length} ${isVa ? 'encerts' : 'aciertos'}
          </span>
        </div>

        <blockquote class="demo-poem-box">
          <div class="demo-poem-lines">${p.lines.map((l) => `<div>${l}</div>`).join('')}</div>
          <footer class="demo-poem-meta">— <strong>${p.author}</strong>, <em>${p.work}</em></footer>
        </blockquote>

        <p class="demo-lead" style="margin-bottom:0.2rem;">${
          isVa
            ? 'Quin recurs estilístic principal apareix en aquests versos?'
            : '¿Qué recurso estilístico principal aparece en estos versos?'
        }</p>

        <div class="demo-math-row">
          ${p.options
            .map((opt) => {
              let extra = '';
              if (chosen) {
                if (opt.id === p.correct) extra = 'is-correct-chip';
                else if (opt.id === chosen) extra = 'is-wrong-chip';
              }
              return `<button type="button" class="chip ${chosen === opt.id ? 'is-active' : ''} ${extra}" data-poem-opt="${opt.id}">${opt.label}</button>`;
            })
            .join('')}
        </div>

        ${
          chosen
            ? `<div class="challenge-feedback ${isRight ? 'is-correct' : 'is-wrong'}">
                <strong>${isRight ? (isVa ? '✓ Molt bé!' : '✓ ¡Exacto!') : isVa ? 'Quasi! Revisa la clau:' : '¡Casi! Revisa la clave:'}</strong>
                ${p.explain}
                <div style="margin-top:0.45rem;font-size:0.82rem;opacity:0.92;">
                  📏 <strong>${isVa ? 'Mètrica:' : 'Métrica:'}</strong> ${p.meter}
                </div>
              </div>`
            : ''
        }

        <div class="demo-math-row" style="justify-content:space-between;margin-top:0.25rem;">
          <button type="button" class="btn btn-ghost btn-sm" id="ll-poem-prev">← ${isVa ? 'Anterior' : 'Anterior'}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="ll-poem-next">${isVa ? 'Següent poema' : 'Siguiente poema'} →</button>
        </div>
      `;
    } else if (activeTab === 'conectores') {
      const score = SLOTS.filter((s) => {
        const picked = s.options.find((o) => o.id === slotValues[s.id]);
        return picked && picked.quality === 'best';
      }).length;

      const paragraphHtml = SLOTS.map((s) => {
        const current = s.options.find((o) => o.id === slotValues[s.id]) || s.options[0];
        const selectHtml = `<select class="demo-inline-select is-${current.quality}" data-slot-id="${s.id}" aria-label="${s.role}">
          ${s.options
            .map(
              (o) => `<option value="${o.id}" ${o.id === current.id ? 'selected' : ''}>${o.label}</option>`
            )
            .join('')}
        </select>`;
        return `${s.before} ${selectHtml} ${s.after}`;
      }).join(' ');

      bodyHtml = `
        <div class="demo-hunt-head">
          <p class="demo-lead" style="margin:0;">${
            isVa
              ? 'Substitueix els connectors informals del paràgraf i observa com millora la cohesió en directe:'
              : 'Sustituye los conectores informales del párrafo y observa cómo mejora la cohesión en directo:'
          }</p>
          <span class="mission-status-pill ${score === 3 ? 'is-done' : 'is-progress'}">
            ${isVa ? 'Cohesió:' : 'Cohesión:'} ${score}/3
          </span>
        </div>

        <div class="demo-hunt-text" style="line-height:2.05;">${paragraphHtml}</div>

        <div class="demo-hints-stack">
          ${SLOTS.map((s, idx) => {
            const current = s.options.find((o) => o.id === slotValues[s.id]) || s.options[0];
            const icon = current.quality === 'best' ? '✓' : current.quality === 'wrong' ? '✕' : '•';
            return `<div class="demo-hint-card demo-slot-fb is-${current.quality}">
              <strong>${icon} ${idx + 1}. ${s.role}:</strong> ${current.note}
            </div>`;
          }).join('')}
        </div>

        <div class="demo-math-row" style="justify-content:flex-end;">
          <button type="button" class="btn btn-ghost btn-sm" id="ll-conn-reset">↺ ${isVa ? 'Tornar a l’esborrany' : 'Volver al borrador'}</button>
          <button type="button" class="btn btn-sage btn-sm" id="ll-conn-solve">✨ ${isVa ? 'Aplicar connectors òptims' : 'Aplicar conectores óptimos'}</button>
        </div>
      `;
    } else {
      const ph = PHASES[phaseIdx];
      const isDone = completedPhases.has(ph.id);
      bodyHtml = `
        <div class="demo-hunt-head">
          <span class="demo-chip">${isVa ? 'Microtext per a comentar' : 'Microtexto para comentar'}</span>
          <span class="mission-status-pill ${completedPhases.size === PHASES.length ? 'is-done' : 'is-progress'}">
            ${completedPhases.size}/${PHASES.length} ${isVa ? 'fases revisades' : 'fases revisadas'}
          </span>
        </div>

        <div class="demo-problem-box" style="font-style:italic;font-size:0.95rem;">${COMMENTARY_TEXT}</div>

        <div class="demo-commentary-steps">
          ${PHASES.map(
            (item, i) => `
            <button type="button" class="chip ${phaseIdx === i ? 'is-active' : ''}" data-ll-phase="${i}">
              ${completedPhases.has(item.id) ? '✓ ' : ''}${item.short}
            </button>`
          ).join('')}
        </div>

        <div class="demo-tl-card">
          <h4>${ph.title}</h4>
          <p style="margin:0 0 0.65rem;color:var(--ink-secondary);font-size:var(--text-sm);">${ph.what}</p>
          <div class="demo-starter-box">
            <strong>${isVa ? 'Fórmula útil per a començar:' : 'Fórmula útil para empezar:'}</strong>
            <span>${ph.starter}</span>
          </div>
          <div class="demo-hint-card" style="margin-top:0.65rem;">
            <strong>${isVa ? 'Exemple resolt sobre el text:' : 'Ejemplo resuelto sobre el texto:'}</strong> ${ph.example}
          </div>
          <div class="demo-math-row" style="justify-content:space-between;margin-top:0.8rem;">
            <button type="button" class="btn ${isDone ? 'btn-sage' : 'btn-secondary'} btn-sm" id="ll-phase-toggle">
              ${isDone ? (isVa ? '✓ Fase revisada' : '✓ Fase revisada') : isVa ? 'Marcar fase com a revisada' : 'Marcar fase como revisada'}
            </button>
            <button type="button" class="btn btn-ghost btn-sm" id="ll-phase-next">
              ${isVa ? 'Següent fase →' : 'Siguiente fase →'}
            </button>
          </div>
        </div>
      `;
    }

    root.innerHTML = `<div class="demo-stage">${tabsHtml}${bodyHtml}</div>`;

    root.querySelectorAll('[data-ll-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.llTab;
        paint();
      });
    });

    if (activeTab === 'figuras') {
      root.querySelectorAll('[data-poem-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          poemAnswers[poemIdx] = btn.dataset.poemOpt;
          paint();
        });
      });
      root.querySelector('#ll-poem-prev').addEventListener('click', () => {
        poemIdx = (poemIdx - 1 + POEMS.length) % POEMS.length;
        paint();
      });
      root.querySelector('#ll-poem-next').addEventListener('click', () => {
        poemIdx = (poemIdx + 1) % POEMS.length;
        paint();
      });
    } else if (activeTab === 'conectores') {
      root.querySelectorAll('[data-slot-id]').forEach((sel) => {
        sel.addEventListener('change', () => {
          slotValues[sel.dataset.slotId] = sel.value;
          paint();
        });
      });
      root.querySelector('#ll-conn-reset').addEventListener('click', () => {
        slotValues.s1 = 'raw';
        slotValues.s2 = 'raw';
        slotValues.s3 = 'raw';
        paint();
      });
      root.querySelector('#ll-conn-solve').addEventListener('click', () => {
        slotValues.s1 = 'opt1';
        slotValues.s2 = 'opt1';
        slotValues.s3 = 'opt1';
        paint();
      });
    } else {
      root.querySelectorAll('[data-ll-phase]').forEach((btn) => {
        btn.addEventListener('click', () => {
          phaseIdx = Number(btn.dataset.llPhase);
          paint();
        });
      });
      root.querySelector('#ll-phase-toggle').addEventListener('click', () => {
        const id = PHASES[phaseIdx].id;
        if (completedPhases.has(id)) completedPhases.delete(id);
        else completedPhases.add(id);
        paint();
      });
      root.querySelector('#ll-phase-next').addEventListener('click', () => {
        completedPhases.add(PHASES[phaseIdx].id);
        phaseIdx = (phaseIdx + 1) % PHASES.length;
        paint();
      });
    }
  };

  paint();
}

/* ---------- 6. Interactive Flip Flashcards + Audio ---------- */
function renderFlashcardsDemo(root, isVa) {
  const ILLUS_CAKE = `<svg viewBox="0 0 120 78" class="demo-fc-svg" aria-hidden="true">
    <ellipse cx="60" cy="66" rx="44" ry="8" fill="#e8dfd3"/>
    <path d="M28 42 L92 34 L92 60 Q60 66 28 60 Z" fill="#f3c57b" stroke="#8a5a2b" stroke-width="2.2"/>
    <path d="M28 42 L62 22 L92 34 L28 42 Z" fill="#fff7ec" stroke="#8a5a2b" stroke-width="2.2"/>
    <path d="M28 49 L92 43" stroke="#d8643a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="61" cy="24" r="6" fill="#d93829"/>
    <path d="M61 18 Q65 12 70 13" fill="none" stroke="#2f6b55" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`;

  const ILLUS_STAGE = `<svg viewBox="0 0 120 78" class="demo-fc-svg" aria-hidden="true">
    <rect x="14" y="10" width="92" height="58" rx="8" fill="#233745"/>
    <path d="M14 10 Q32 28 24 68 L14 68 Z" fill="#c8532a"/>
    <path d="M106 10 Q88 28 96 68 L106 68 Z" fill="#c8532a"/>
    <polygon points="60,12 36,68 84,68" fill="#ffe799" fill-opacity="0.28"/>
    <polygon points="60,24 63.5,33 73,33.5 65.5,39.5 68,49 60,43.5 52,49 54.5,39.5 47,33.5 56.5,33" fill="#f4b740"/>
  </svg>`;

  const ILLUS_SUN = `<svg viewBox="0 0 120 78" class="demo-fc-svg" aria-hidden="true">
    <rect x="14" y="10" width="92" height="58" rx="8" fill="#eef6f1"/>
    <circle cx="44" cy="36" r="14" fill="#f4b740"/>
    <g stroke="#e28c26" stroke-width="2.4" stroke-linecap="round">
      <line x1="44" y1="15" x2="44" y2="19"/><line x1="44" y1="53" x2="44" y2="57"/>
      <line x1="23" y1="36" x2="27" y2="36"/><line x1="61" y1="36" x2="65" y2="36"/>
    </g>
    <path d="M84 48 C84 48 68 38 68 29 C68 24 72 21 76 21 C79 21 82 23 84 26 C86 23 89 21 92 21 C96 21 100 24 100 29 C100 38 84 48 84 48 Z" fill="#d8643a"/>
    <path d="M14 58 Q46 48 76 58 T106 56 L106 68 L14 68 Z" fill="#2f6b55" fill-opacity="0.24"/>
  </svg>`;

  const CARDS = isVa
    ? [
        { tag: 'Idiomes · Modisme (EN)', front: 'A piece of cake', back: '«Bufar i fer ampolles» / Molt fàcil de fer (ex.: «The exam was a piece of cake!»).', speak: 'A piece of cake', speakLang: 'en-GB', svg: ILLUS_CAKE },
        { tag: 'Idiomes · Expressió (EN)', front: 'Break a leg!', back: '«Molta sort!» (expressió teatral abans d’una actuació o presentació).', speak: 'Break a leg!', speakLang: 'en-GB', svg: ILLUS_STAGE },
        { tag: 'Idiomes · Expressió (EN)', front: 'To take something for granted', back: 'Donar alguna cosa per descomptada (ex.: «Don’t take your health for granted»).', speak: 'To take something for granted', speakLang: 'en-GB', svg: ILLUS_SUN },
      ]
    : [
        { tag: 'Idiomas · Modismo (EN)', front: 'A piece of cake', back: '«Pan comido» / Muy fácil de hacer (ej.: «The exam was a piece of cake!»).', speak: 'A piece of cake', speakLang: 'en-GB', svg: ILLUS_CAKE },
        { tag: 'Idiomas · Expresión (EN)', front: 'Break a leg!', back: '«¡Mucha suerte!» (expresión teatral antes de una actuación o presentación).', speak: 'Break a leg!', speakLang: 'en-GB', svg: ILLUS_STAGE },
        { tag: 'Idiomas · Expresión (EN)', front: 'To take something for granted', back: 'Dar algo por sentado (ej.: «Don’t take your health for granted»).', speak: 'To take something for granted', speakLang: 'en-GB', svg: ILLUS_SUN },
      ];

  let idx = 0;
  let flipped = false;
  const known = new Set();

  const paint = () => {
    const c = CARDS[idx];
    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <span class="demo-chip">${c.tag} · ${idx + 1}/${CARDS.length}</span>
          <span class="mission-status-pill is-progress">${known.size}/${CARDS.length} ${isVa ? 'dominades' : 'dominadas'}</span>
        </div>
        <button type="button" class="demo-flashcard ${flipped ? 'is-flipped' : ''}" id="demo-fc-card">
          <div class="demo-fc-illus">${c.svg}</div>
          <span class="demo-fc-side">${flipped ? (isVa ? 'SIGNIFICAT I EXEMPLE' : 'SIGNIFICADO Y EJEMPLO') : (isVa ? 'ANVERS (TOCA PER A GIRAR)' : 'ANVERSO (TOCA PARA GIRAR)')}</span>
          <div class="demo-fc-body">${flipped ? c.back : c.front}</div>
        </button>
        <div class="demo-math-row" style="justify-content:center;margin-top:0.85rem;">
          <button type="button" class="btn btn-ghost btn-sm" id="demo-fc-speak">🔊 ${isVa ? 'Escoltar' : 'Escuchar'}</button>
          <button type="button" class="btn btn-sage btn-sm" id="demo-fc-know">✓ ${isVa ? 'Ja me la sé' : 'Ya me la sé'}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="demo-fc-next">${isVa ? 'Següent targeta →' : 'Siguiente tarjeta →'}</button>
        </div>
      </div>
    `;

    root.querySelector('#demo-fc-card').addEventListener('click', () => {
      flipped = !flipped;
      paint();
    });
    root.querySelector('#demo-fc-speak').addEventListener('click', () => {
      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(flipped ? c.back : c.speak);
          u.lang = flipped ? (isVa ? 'ca-ES' : 'es-ES') : c.speakLang;
          window.speechSynthesis.speak(u);
        }
      } catch {
        // Ignore unavailable TTS
      }
    });
    root.querySelector('#demo-fc-know').addEventListener('click', () => {
      known.add(idx);
      idx = (idx + 1) % CARDS.length;
      flipped = false;
      paint();
    });
    root.querySelector('#demo-fc-next').addEventListener('click', () => {
      idx = (idx + 1) % CARDS.length;
      flipped = false;
      paint();
    });
  };

  paint();
}

/* ---------- 7. Interview / Conversation Simulator ---------- */
function renderInterviewDemo(root, isVa) {
  const TURNS = isVa
    ? [
        {
          prompt: 'Entrevistadora: «Bon dia! Per què t’interessa treballar en el nostre equip i què pots aportar?»',
          opts: [
            { text: '«Perquè necessite diners i m’han dit que ací es paga prou bé.»', ok: false, fb: 'Massa brusc: centra-ho en què aportes a l’equip i què t’atrau del lloc.' },
            { text: '«Valore la vostra forma de treballar i puc aportar organització, experiència tractant amb públic i ganes d’aprendre ràpid.»', ok: true, fb: 'Excel·lent registre! Combina interés real pel lloc + valor concret que aportes.' },
            { text: '«No ho sé molt bé, ja anirem veient sobre la marxa.»', ok: false, fb: 'Transmet falta de preparació. Prepara sempre 2 punts forts concrets.' },
          ],
        },
        {
          prompt: 'Entrevistadora: «I com reacciones quan sorgeix un imprevist o un pic alt de treball?»',
          opts: [
            { text: '«Prioritze les tasques urgents, avise l’equip si cal suport i mantinc la calma pas a pas.»', ok: true, fb: 'Molt bona resposta estructurada: mostra mètode, comunicació i autocontrol.' },
            { text: '«M’estresse molt i normalment ho deixe tot a mitges.»', ok: false, fb: 'Sigues honest, però mostra sempre quina estratègia uses per a gestionar la pressió.' },
          ],
        },
      ]
    : [
        {
          prompt: 'Entrevistadora: «¡Buenos días! ¿Por qué te interesa trabajar en nuestro equipo y qué puedes aportar?»',
          opts: [
            { text: '«Porque necesito dinero y me han dicho que aquí se paga bastante bien.»', ok: false, fb: 'Demasiado brusco: céntralo en qué valor aportas al equipo y qué te atrae del puesto.' },
            { text: '«Valoro vuestra forma de trabajar y puedo aportar organización, experiencia tratando con público y ganas de aprender rápido.»', ok: true, fb: '¡Excelente registro! Combina interés real por el puesto + valor concreto que aportas.' },
            { text: '«No lo sé muy bien, ya iremos viendo sobre la marcha.»', ok: false, fb: 'Transmite falta de preparación. Prepara siempre 2 fortalezas concretas.' },
          ],
        },
        {
          prompt: 'Entrevistadora: «¿Y cómo reaccionas cuando surge un imprevisto o un pico alto de trabajo?»',
          opts: [
            { text: '«Priorizo las tareas urgentes, aviso al equipo si hace falta apoyo y mantengo la calma paso a paso.»', ok: true, fb: 'Muy buena respuesta estructurada: muestra método, comunicación y autocontrol.' },
            { text: '«Me estreso mucho y normalmente lo dejo todo a medias.»', ok: false, fb: 'Sé honesto, pero muestra siempre qué estrategia usas para gestionar la presión.' },
          ],
        },
      ];

  let turnIdx = 0;
  let chosen = null;

  const paint = () => {
    const t = TURNS[turnIdx];
    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <span class="demo-chip">${isVa ? 'Torn' : 'Turno'} ${turnIdx + 1} / ${TURNS.length}</span>
          ${turnIdx > 0 ? `<button type="button" class="btn btn-ghost btn-sm" id="int-reset">↻ ${isVa ? 'Reiniciar' : 'Reiniciar'}</button>` : ''}
        </div>
        <div class="demo-problem-box"><p class="demo-problem-text" style="margin:0;">${t.prompt}</p></div>
        <div class="demo-hints-stack">
          ${t.opts
            .map(
              (o, i) => `
            <button type="button" class="option-btn ${chosen === i ? (o.ok ? 'is-correct' : 'is-wrong') : ''}" data-int-opt="${i}">
              ${o.text}
            </button>`
            )
            .join('')}
        </div>
        ${
          chosen !== null
            ? `<div class="challenge-feedback ${t.opts[chosen].ok ? 'is-correct' : 'is-wrong'}">
                 ${t.opts[chosen].fb}
                 ${
                   t.opts[chosen].ok && turnIdx < TURNS.length - 1
                     ? `<div style="margin-top:0.5rem;"><button type="button" class="btn btn-sage btn-sm" id="int-next">${isVa ? 'Següent pregunta →' : 'Siguiente pregunta →'}</button></div>`
                     : ''
                 }
               </div>`
            : ''
        }
      </div>
    `;

    root.querySelectorAll('[data-int-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        chosen = Number(b.dataset.intOpt);
        paint();
      });
    });
    root.querySelector('#int-next')?.addEventListener('click', () => {
      turnIdx += 1;
      chosen = null;
      paint();
    });
    root.querySelector('#int-reset')?.addEventListener('click', () => {
      turnIdx = 0;
      chosen = null;
      paint();
    });
  };

  paint();
}

/* ---------- 8. Clickable Historical Timeline ---------- */
function renderTimelineDemo(root, isVa) {
  const EVENTS = isVa
    ? [
        { year: '1769', title: 'Màquina de vapor de Watt', cause: 'Necessitat d’extraure aigua de les mines i augmentar la força motriu més enllà dels rius.', consequence: 'Les fàbriques es traslladen a les ciutats i naix la producció mecanitzada en sèrie.', quote: '«El vapor no depén del vent ni del cabal d’un riu: funciona les 24 hores.»' },
        { year: '1825', title: 'Primer ferrocarril públic', cause: 'Calia transportar carbó, ferro i mercaderies ràpidament entre zones industrials i ports.', consequence: 'Es redueixen temps i costos de viatge, integrant mercats nacionals.', quote: '«Les distàncies que abans costaven dies ara es recorren en hores.»' },
        { year: '1848', title: 'Expansió del moviment obrer', cause: 'Jornades de 14 hores, treball infantil i salaris mínims en barris obrers saturats.', consequence: 'Apareixen sindicats, reivindicacions de 8 hores i les primeres lleis laborals.', quote: '«Organitzar-se va ser l’única via per a aconseguir drets laborals bàsics.»' },
        { year: '1879', title: 'Electricitat i Segona Revolució', cause: 'Nous descobriments científics aplicats a l’energia elèctrica, el petroli i la química.', consequence: 'Il·luminació urbana, telèfon, cadena de muntatge i societat de consum.', quote: '«La ciència entra definitivament dins de la fàbrica i de les llars.»' },
      ]
    : [
        { year: '1769', title: 'Máquina de vapor de Watt', cause: 'Necesidad de extraer agua de las minas y conseguir fuerza motriz sin depender de ríos.', consequence: 'Las fábricas se trasladan a las ciudades y nace la producción mecanizada en serie.', quote: '«El vapor no depende del viento ni del caudal de un río: funciona las 24 horas.»' },
        { year: '1825', title: 'Primer ferrocarril público', cause: 'Hacía falta transportar carbón, hierro y mercancías rápido entre zonas industriales y puertos.', consequence: 'Caen los tiempos y costes de viaje, se integran mercados nacionales.', quote: '«Las distancias que antes costaban días ahora se recorren en horas.»' },
        { year: '1848', title: 'Auge del movimiento obrero', cause: 'Jornadas de 14 horas, trabajo infantil y salarios mínimos en barrios obreros saturados.', consequence: 'Nacen sindicatos, la reivindicación de las 8 horas y las primeras leyes laborales.', quote: '«Organizarse fue la única vía para conquistar derechos laborales básicos.»' },
        { year: '1879', title: 'Electricidad y Segunda Revolución', cause: 'Avances científicos aplicados a la energía eléctrica, el petróleo y la industria química.', consequence: 'Alumbrado urbano, teléfono, cadena de montaje y sociedad de consumo.', quote: '«La ciencia entra definitivamente en la fábrica y en los hogares.»' },
      ];

  let active = 0;
  const paint = () => {
    const ev = EVENTS[active];
    root.innerHTML = `
      <div class="demo-stage">
        <p class="demo-lead">${isVa ? 'Fes clic en cada fita de la Revolució Industrial:' : 'Haz clic en cada hito de la Revolución Industrial:'}</p>
        <div class="demo-timeline-bar">
          ${EVENTS.map(
            (item, i) => `
            <button type="button" class="demo-tl-node ${i === active ? 'is-active' : ''}" data-tl-idx="${i}">
              <strong>${item.year}</strong>
              <span>${item.title}</span>
            </button>`
          ).join('')}
        </div>
        <div class="demo-tl-card">
          <h4>${ev.year} · ${ev.title}</h4>
          <div class="demo-tl-grid">
            <div><strong>${isVa ? 'Causa clau:' : 'Causa clave:'}</strong><p>${ev.cause}</p></div>
            <div><strong>${isVa ? 'Conseqüència:' : 'Consecuencia:'}</strong><p>${ev.consequence}</p></div>
          </div>
          <p class="demo-tl-quote">${ev.quote}</p>
        </div>
      </div>
    `;
    root.querySelectorAll('[data-tl-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        active = Number(btn.dataset.tlIdx);
        paint();
      });
    });
  };

  paint();
}

/* ---------- 9. Branching Ethical Dilemma ("Choose Your Own Adventure") ---------- */
function renderDilemmaDemo(root, isVa) {
  const NODES = isVa
    ? {
        start: {
          tag: 'Dilema cívic · Escena 1',
          text: 'L’ajuntament del teu poble rep una subvenció i només pot finançar un projecte aquest any davant d’una sequera prolongada. Què proposes al ple?',
          choices: [
            { label: 'Modernitzar el reg i detectar fuites d’aigua (beneficia la majoria a llarg termini)', next: 'util' },
            { label: 'Garantir gratuïtament un mínim vital d’aigua a totes les famílies vulnerables', next: 'deont' },
          ],
        },
        util: {
          tag: 'Conseqüència · Utilitarisme (J. S. Mill)',
          text: 'El poble estalvia un 30 % d’aigua en 2 anys i s’eviten talls generals, però algunes famílies humils passen dificultats aquest estiu. La teua decisió busca el màxim benestar per al major nombre de persones.',
          choices: [{ label: '↻ Provar l’altra decisió', next: 'start' }],
        },
        deont: {
          tag: 'Conseqüència · Ètica del deure i justícia (Kant / Rawls)',
          text: 'Cap família es queda sense aigua bàsica com a dret inalienable, encara que les canonades antigues seguiran perdent aigua fins al pressupost següent. Prioritzes els drets bàsics dels més vulnerables.',
          choices: [{ label: '↻ Provar l’altra decisió', next: 'start' }],
        },
      }
    : {
        start: {
          tag: 'Dilema cívico · Escena 1',
          text: 'El ayuntamiento de tu localidad recibe una subvención y solo puede financiar un proyecto este año frente a una sequía prolongada. ¿Qué propones al pleno?',
          choices: [
            { label: 'Modernizar tuberías y detectar fugas (beneficia a la mayoría a largo plazo)', next: 'util' },
            { label: 'Garantizar gratuitamente un mínimo vital de agua a todas las familias vulnerables', next: 'deont' },
          ],
        },
        util: {
          tag: 'Consecuencia · Utilitarismo (J. S. Mill)',
          text: 'El municipio ahorra un 30 % de agua en 2 años y evita cortes generales, aunque algunas familias humildes pasan apuros este verano. Tu decisión busca el mayor bienestar para el mayor número de personas.',
          choices: [{ label: '↻ Probar la otra decisión', next: 'start' }],
        },
        deont: {
          tag: 'Consecuencia · Ética del deber y justicia (Kant / Rawls)',
          text: 'Ninguna familia se queda sin agua básica como derecho inalienable, aunque las tuberías antiguas seguirán perdiendo agua hasta el próximo presupuesto. Priorizas los derechos básicos de quienes más lo necesitan.',
          choices: [{ label: '↻ Probar la otra decisión', next: 'start' }],
        },
      };

  let cur = 'start';
  const paint = () => {
    const n = NODES[cur];
    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-problem-box">
          <span class="demo-chip">${n.tag}</span>
          <p class="demo-problem-text">${n.text}</p>
        </div>
        <div class="demo-hints-stack">
          ${n.choices
            .map((c, i) => `<button type="button" class="option-btn" data-dil-idx="${i}">→ ${c.label}</button>`)
            .join('')}
        </div>
      </div>
    `;
    root.querySelectorAll('[data-dil-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        cur = n.choices[Number(b.dataset.dilIdx)].next;
        paint();
      });
    });
  };
  paint();
}

/* ---------- 10. Interactive Movement / Style Comparator ---------- */
function renderComparatorDemo(root, isVa) {
  const ITEMS = isVa
    ? {
        renaix: { name: 'Renaixement (s. XV–XVI)', idea: 'Humanisme, equilibri, proporció i retorn als clàssics grecollatins.', rasgos: 'Línies netes, perspectiva geomètrica, serenitat.', obra: 'El naixement de Venus (Botticelli)' },
        barroc: { name: 'Barroc (s. XVII)', idea: 'Emoció intensa, contrast, moviment i dramatisme visual.', rasgos: 'Clarobscur (tenebrisme), corbes, teatralitat.', obra: 'Las Meninas (Velázquez)' },
        ilust: { name: 'Il·lustració / Neoclàssic (s. XVIII)', idea: 'Confiança en la raó, la ciència, l’educació i el progrés.', rasgos: 'Sobrietat, simetria, funció didàctica i cívica.', obra: 'El jurament dels Horacis (David)' },
        roman: { name: 'Romanticisme (s. XIX)', idea: 'Llibertat creativa, sentiment, natura indomable i individualisme.', rasgos: 'Pinzellada expressiva, paisatges tempestuosos, passió.', obra: 'El viatger sobre el mar de boira (Friedrich)' },
      }
    : {
        renaix: { name: 'Renacimiento (s. XV–XVI)', idea: 'Humanismo, equilibrio, proporción y vuelta a los clásicos grecolatinos.', rasgos: 'Líneas limpias, perspectiva geométrica, serenidad.', obra: 'El nacimiento de Venus (Botticelli)' },
        barroc: { name: 'Barroco (s. XVII)', idea: 'Emoción intensa, contraste, movimiento y dramatismo visual.', rasgos: 'Claroscuro (tenebrismo), curvas, teatralidad.', obra: 'Las Meninas (Velázquez)' },
        ilust: { name: 'Ilustración / Neoclásico (s. XVIII)', idea: 'Confianza en la razón, la ciencia, la educación y el progreso.', rasgos: 'Sobriedad, simetría, función didáctica y cívica.', obra: 'El juramento de los Horacios (David)' },
        roman: { name: 'Romanticismo (s. XIX)', idea: 'Libertad creativa, sentimiento, naturaleza indomable e individualismo.', rasgos: 'Pincelada expresiva, paisajes tormentosos, pasión.', obra: 'El caminante sobre el mar de nubes (Friedrich)' },
      };

  const keys = Object.keys(ITEMS);
  let leftKey = 'renaix';
  let rightKey = 'barroc';

  const paint = () => {
    const L = ITEMS[leftKey];
    const R = ITEMS[rightKey];
    const opts = (sel) => keys.map((k) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${ITEMS[k].name}</option>`).join('');

    root.innerHTML = `
      <div class="demo-stage">
        <p class="demo-lead">${isVa ? 'Tria dos moviments per a comparar-los cara a cara:' : 'Elige dos movimientos para compararlos cara a cara:'}</p>
        <div class="demo-tl-grid">
          <select id="cmp-left" class="select">${opts(leftKey)}</select>
          <select id="cmp-right" class="select">${opts(rightKey)}</select>
        </div>
        <div class="demo-tl-grid">
          <div class="demo-tl-card">
            <h4>${L.name}</h4>
            <p><strong>${isVa ? 'Idea central:' : 'Idea central:'}</strong> ${L.idea}</p>
            <p style="margin-top:0.4rem;"><strong>${isVa ? 'Trets:' : 'Rasgos:'}</strong> ${L.rasgos}</p>
            <p class="demo-tl-quote">${L.obra}</p>
          </div>
          <div class="demo-tl-card">
            <h4>${R.name}</h4>
            <p><strong>${isVa ? 'Idea central:' : 'Idea central:'}</strong> ${R.idea}</p>
            <p style="margin-top:0.4rem;"><strong>${isVa ? 'Trets:' : 'Rasgos:'}</strong> ${R.rasgos}</p>
            <p class="demo-tl-quote">${R.obra}</p>
          </div>
        </div>
      </div>
    `;
    root.querySelector('#cmp-left').addEventListener('change', (e) => {
      leftKey = e.target.value;
      paint();
    });
    root.querySelector('#cmp-right').addEventListener('change', (e) => {
      rightKey = e.target.value;
      paint();
    });
  };
  paint();
}

/* ---------- 11. Real-Life Interactive Budget 50/30/20 Calculator ---------- */
function renderBudgetCalculatorDemo(root, isVa) {
  root.innerHTML = `
    <div class="demo-stage">
      <p class="demo-lead">${
        isVa
          ? 'Ajusta un sou mensual net i comprova a l’instant la regla financera 50/30/20 i l’estalvi anual:'
          : 'Ajusta un sueldo mensual neto y comprueba al instante la regla financiera 50/30/20 y el ahorro anual:'
      }</p>
      <div class="demo-slider-wrap">
        <label for="bud-range" class="demo-slider-labels">
          <span>900 €</span>
          <strong>${isVa ? 'Ingrés mensual net:' : 'Ingreso mensual neto:'} <span id="bud-val">1.600 €</span></strong>
          <span>3.200 €</span>
        </label>
        <input type="range" id="bud-range" min="900" max="3200" step="50" value="1600" class="demo-range" />
      </div>
      <div class="demo-budget-bar">
        <div class="bud-seg bud-50">50 %</div>
        <div class="bud-seg bud-30">30 %</div>
        <div class="bud-seg bud-20">20 %</div>
      </div>
      <div class="pace-flow-grid" style="margin-top:0;">
        <div class="pace-flow-step">
          <strong>50 % · ${isVa ? 'Necessitats fixes' : 'Necesidades fijas'}</strong>
          <span id="bud-50" style="font-size:1.08rem;font-weight:700;color:var(--ink-primary);"></span>
          <span>${isVa ? 'Habitatge, llum, compra bàsica, transport.' : 'Vivienda, suministros, compra básica, transporte.'}</span>
        </div>
        <div class="pace-flow-step">
          <strong style="color:var(--accent-terracotta);">30 % · ${isVa ? 'Oci i personals' : 'Ocio y personales'}</strong>
          <span id="bud-30" style="font-size:1.08rem;font-weight:700;color:var(--ink-primary);"></span>
          <span>${isVa ? 'Eixides, cultura, subscripcions, esport.' : 'Salidas, cultura, suscripciones, deporte.'}</span>
        </div>
        <div class="pace-flow-step">
          <strong style="color:#2b6cb0;">20 % · ${isVa ? 'Estalvi i fons' : 'Ahorro y fondo'}</strong>
          <span id="bud-20" style="font-size:1.08rem;font-weight:700;color:var(--ink-primary);"></span>
          <span id="bud-year"></span>
        </div>
      </div>
    </div>
  `;

  const range = root.querySelector('#bud-range');
  const fmt = (n) => `${Math.round(n).toLocaleString('es-ES')} €`;
  const update = () => {
    const inc = Number(range.value);
    root.querySelector('#bud-val').textContent = fmt(inc);
    root.querySelector('#bud-50').textContent = fmt(inc * 0.5);
    root.querySelector('#bud-30').textContent = fmt(inc * 0.3);
    root.querySelector('#bud-20').textContent = fmt(inc * 0.2);
    root.querySelector('#bud-year').textContent = isVa
      ? `En 1 any acumules ${fmt(inc * 0.2 * 12)} de matalàs.`
      : `En 1 año acumulas ${fmt(inc * 0.2 * 12)} de colchón.`;
  };
  range.addEventListener('input', update);
  update();
}

/* ---------- 12. FP / Tech Troubleshooting Protocol Simulator ---------- */
function renderFpDiagnosticDemo(root, isVa) {
  const STEPS = isVa
    ? [
        {
          symptom: 'Incidència: un ordinador del taller no obri cap pàgina web. Quin és el PRIMER pas lògic de diagnòstic (de capa física a programari)?',
          opts: [
            { text: 'Formatar el disc dur i reinstal·lar el sistema operatiu.', ok: false, fb: '⚠️ Error greu de protocol! Mai formates sense comprovar abans connexions bàsiques.' },
            { text: 'Comprovar el cable de xarxa / Wi-Fi i si altres equips de l’aula sí tenen connexió.', ok: true, fb: '✓ Correcte! Aïllar si és fallada local (capa física) o general estalvia hores.' },
            { text: 'Canviar el monitor per un altre.', ok: false, fb: 'El monitor mostra imatge; el problema és de connectivitat de xarxa.' },
          ],
        },
        {
          symptom: 'Comprovat: el cable està connectat i la resta de l’aula sí té internet. Quin és el SEGON pas?',
          opts: [
            { text: 'Verificar la configuració IP / DNS del sistema (ex.: `ipconfig` o `ping` a la porta d’enllaç).', ok: true, fb: '✓ Perfecte! Així confirmes si l’equip rep IP del router i resol noms DNS.' },
            { text: 'Desmuntar la font d’alimentació.', ok: false, fb: '⚠️ Innecessari i risc elèctric: l’equip ja encén correctament.' },
          ],
        },
      ]
    : [
        {
          symptom: 'Incidencia: un ordenador del taller no abre ninguna página web. ¿Cuál es el PRIMER paso lógico de diagnóstico (de capa física a software)?',
          opts: [
            { text: 'Formatear el disco duro y reinstalar el sistema operativo.', ok: false, fb: '⚠️ ¡Error grave de protocolo! Nunca formatees sin comprobar antes conexiones básicas.' },
            { text: 'Comprobar el cable de red / Wi-Fi y si otros equipos del aula sí tienen conexión.', ok: true, fb: '✓ ¡Correcto! Aislar si es fallo local (capa física) o general ahorra horas.' },
            { text: 'Cambiar el monitor por otro.', ok: false, fb: 'El monitor muestra imagen; el problema es de conectividad de red.' },
          ],
        },
        {
          symptom: 'Comprobado: el cable está conectado y el resto del aula sí tiene internet. ¿Cuál es el SEGUNDO paso?',
          opts: [
            { text: 'Verificar la configuración IP / DNS del equipo (ej.: `ipconfig` o `ping` a la puerta de enlace).', ok: true, fb: '✓ ¡Perfecto! Así confirmas si el equipo recibe IP del router y resuelve DNS.' },
            { text: 'Desmontar la fuente de alimentación.', ok: false, fb: '⚠️ Innecesario y riesgo eléctrico: el equipo ya enciende correctamente.' },
          ],
        },
      ];

  let idx = 0;
  let chosen = null;

  const paint = () => {
    const s = STEPS[idx];
    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <span class="demo-chip">${isVa ? 'Protocol pas' : 'Protocolo paso'} ${idx + 1} / ${STEPS.length}</span>
          ${idx > 0 ? `<button type="button" class="btn btn-ghost btn-sm" id="fp-reset">↻ ${isVa ? 'Reiniciar cas' : 'Reiniciar caso'}</button>` : ''}
        </div>
        <div class="demo-problem-box"><p class="demo-problem-text" style="margin:0;">${s.symptom}</p></div>
        <div class="demo-hints-stack">
          ${s.opts
            .map(
              (o, i) => `
            <button type="button" class="option-btn ${chosen === i ? (o.ok ? 'is-correct' : 'is-wrong') : ''}" data-fp-opt="${i}">
              ${o.text}
            </button>`
            )
            .join('')}
        </div>
        ${
          chosen !== null
            ? `<div class="challenge-feedback ${s.opts[chosen].ok ? 'is-correct' : 'is-wrong'}">
                 ${s.opts[chosen].fb}
                 ${
                   s.opts[chosen].ok && idx < STEPS.length - 1
                     ? `<div style="margin-top:0.5rem;"><button type="button" class="btn btn-sage btn-sm" id="fp-next">${isVa ? 'Següent comprovació →' : 'Siguiente comprobación →'}</button></div>`
                     : ''
                 }
               </div>`
            : ''
        }
      </div>
    `;

    root.querySelectorAll('[data-fp-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        chosen = Number(b.dataset.fpOpt);
        paint();
      });
    });
    root.querySelector('#fp-next')?.addEventListener('click', () => {
      idx += 1;
      chosen = null;
      paint();
    });
    root.querySelector('#fp-reset')?.addEventListener('click', () => {
      idx = 0;
      chosen = null;
      paint();
    });
  };
  paint();
}

/* ---------- 13. Clickable "Spot the 3 Errors" ---------- */
function renderErrorHuntDemo(root, isVa) {
  const SEGMENTS = isVa
    ? [
        { text: 'La fotosíntesi és el procés pel qual les plantes fabriquen el seu propi aliment usant llum solar, aigua i diòxid de carboni.', err: false },
        { text: ' Aquest procés ocorre exclusivament de nit, quan no hi ha sol.', err: true, fix: 'Error 1 caçat! La fase lluminosa necessita llum solar (ocorre de dia).' },
        { text: ' Els orgànuls encarregats de captar la llum són els cloroplasts, que contenen clorofil·la.', err: false },
        { text: ' Com a resultat, les plantes alliberen diòxid de carboni a l’atmosfera com a residu principal.', err: true, fix: 'Error 2 caçat! La fotosíntesi allibera OXIGEN (O₂), no diòxid de carboni.' },
        { text: ' Gràcies a aquest procés es manté l’equilibri de gasos a la Terra', err: false },
        { text: ' i per això els animals també realitzen la fotosíntesi per la pell.', err: true, fix: 'Error 3 caçat! Els animals som heteròtrofs i no tenim cloroplasts per a fer la fotosíntesi.' },
      ]
    : [
        { text: 'La fotosíntesis es el proceso por el cual las plantas fabrican su propio alimento usando luz solar, agua y dióxido de carbono.', err: false },
        { text: ' Este proceso ocurre exclusivamente de noche, cuando no hay sol.', err: true, fix: '¡Error 1 cazado! La fase luminosa necesita luz solar (ocurre de día).' },
        { text: ' Los orgánulos encargados de captar la luz son los cloroplastos, que contienen clorofila.', err: false },
        { text: ' Como resultado, las plantas liberan dióxido de carbono a la atmósfera como residuo principal.', err: true, fix: '¡Error 2 cazado! La fotosíntesis libera OXÍGENO (O₂), no dióxido de carbono.' },
        { text: ' Gracias a este proceso se mantiene el equilibrio de gases en la Tierra', err: false },
        { text: ' y por eso los animales también realizan la fotosíntesis por la piel.', err: true, fix: '¡Error 3 cazado! Los animales somos heterótrofos y no tenemos cloroplastos.' },
      ];

  const found = new Set();
  let lastMsg = '';
  let lastOk = true;

  const paint = () => {
    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <p class="demo-lead" style="margin:0;">${
            isVa
              ? 'Aquest text pareix convincent, però amaga <strong>3 errors</strong>. Fes clic damunt les frases falses:'
              : 'Este texto parece convincente, pero esconde <strong>3 errores</strong>. Haz clic sobre las frases falsas:'
          }</p>
          <span class="mission-status-pill ${found.size === 3 ? 'is-done' : 'is-progress'}">
            ${found.size} / 3 ${isVa ? 'caçats' : 'cazados'}
          </span>
        </div>
        <div class="demo-hunt-text">
          ${SEGMENTS.map(
            (seg, i) => `
            <span class="demo-hunt-seg ${found.has(i) ? 'is-found' : ''}" data-seg-idx="${i}" role="button" tabindex="0">
              ${seg.text}
            </span>`
          ).join('')}
        </div>
        ${
          lastMsg
            ? `<div class="challenge-feedback ${lastOk ? 'is-correct' : 'is-wrong'}" style="margin-top:0.8rem;">${lastMsg}</div>`
            : ''
        }
      </div>
    `;

    root.querySelectorAll('[data-seg-idx]').forEach((el) => {
      el.addEventListener('click', () => {
        const i = Number(el.dataset.segIdx);
        const seg = SEGMENTS[i];
        if (seg.err) {
          found.add(i);
          lastOk = true;
          lastMsg =
            found.size === 3
              ? `${seg.fix} ${isVa ? '🎉 Has trobat els 3 errors!' : '🎉 ¡Has encontrado los 3 errores!'}`
              : seg.fix;
        } else {
          lastOk = false;
          lastMsg = isVa
            ? 'Aquesta frase és correcta. Busca afirmacions que contradiguen el funcionament real.'
            : 'Esa frase es correcta. Busca afirmaciones que contradigan el funcionamiento real.';
        }
        paint();
      });
    });
  };
  paint();
}

/* ---------- 14. Live Interactive "Before Submitting" Rubric ---------- */
function renderLiveRubricDemo(root, isVa) {
  const CRITERIA = isVa
    ? [
        { name: 'Idees clau del tema', tips: ['Inclou almenys les 3 idees principals abans d’entregar.', 'Afig 1 exemple concret per a cada idea principal.', 'Molt bé! Revisa només si pots afegir una connexió personal.'] },
        { name: 'Organització i claredat', tips: ['Separa el text en introducció, desenvolupament i tancament.', 'Revisa connectors entre paràgrafs per a facilitar la lectura.', 'Estructura impecable i molt clara per a corregir.'] },
        { name: 'Fonts i revisió pròpia', tips: ['Anota d’on has tret les dades i rellegix faltes abans de pujar.', 'Comprova una última vegada les dades clau i la bibliografia.', 'Entrega verificada i llesta per a pujar a l’aula virtual!'] },
      ]
    : [
        { name: 'Ideas clave del tema', tips: ['Incluye al menos las 3 ideas principales antes de entregar.', 'Añade 1 ejemplo concreto para cada idea principal.', '¡Muy bien! Revisa solo si puedes añadir una conexión personal.'] },
        { name: 'Organización y claridad', tips: ['Separa el texto en introducción, desarrollo y cierre.', 'Revisa conectores entre párrafos para facilitar la lectura.', 'Estructura impecable y muy clara para corregir.'] },
        { name: 'Fuentes y revisión propia', tips: ['Anota de dónde sacaste los datos y relee faltas antes de subir.', 'Comprueba una última vez las fechas/datos clave y las fuentes.', '¡Entrega verificada y lista para subir al aula virtual!'] },
      ];
  const LEVELS = isVa ? ['En inici', 'En procés', 'Assolit ✓'] : ['En inicio', 'En proceso', 'Logrado ✓'];
  const scores = [1, 1, 1];

  const paint = () => {
    const total = scores.reduce((a, b) => a + b, 0);
    const pct = Math.round((total / (CRITERIA.length * 2)) * 100);
    const lowestIdx = scores.indexOf(Math.min(...scores));
    const advice = CRITERIA[lowestIdx].tips[scores[lowestIdx]];

    root.innerHTML = `
      <div class="demo-stage">
        <p class="demo-lead">${
          isVa
            ? 'L’estudiant marca com veu el seu esborrany abans de pujar la tasca i rep feedback immediat:'
            : 'El estudiante marca cómo ve su borrador antes de subir la tarea y recibe feedback inmediato:'
        }</p>
        <div class="demo-rubric-rows">
          ${CRITERIA.map(
            (crit, cIdx) => `
            <div class="demo-rubric-row">
              <strong>${crit.name}</strong>
              <div class="demo-rubric-btns">
                ${LEVELS.map(
                  (lvl, lIdx) => `
                  <button type="button" class="chip ${scores[cIdx] === lIdx ? 'is-active' : ''}" data-rc="${cIdx}" data-rl="${lIdx}">
                    ${lvl}
                  </button>`
                ).join('')}
              </div>
            </div>`
          ).join('')}
        </div>
        <div class="demo-rubric-summary">
          <div class="progress-meta" style="margin-bottom:0.4rem;">
            <span><strong>${isVa ? 'Preparació del teu esborrany:' : 'Preparación de tu borrador:'}</strong></span>
            <span><strong>${pct}%</strong></span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <p class="demo-rubric-tip">💡 <strong>${isVa ? 'Consell abans de pujar:' : 'Consejo antes de subir:'}</strong> ${advice}</p>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-rc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        scores[Number(btn.dataset.rc)] = Number(btn.dataset.rl);
        paint();
      });
    });
  };
  paint();
}

/* ---------- 15. DUA 3-Pace Adaptive Study Guide ---------- */
function renderThreePacesDemo(root, isVa) {
  const LEVELS = isVa
    ? {
        easy: {
          tab: '🟢 Lectura fàcil (Exprés)',
          title: 'Energies renovables: l’essencial en 3 punts',
          body: '• Venen de fonts que la natura reposa soles: sol, vent i aigua.\n• Quasi no contaminen l’aire ni s’esgoten.\n• Exemple pròxim: plaques solars al sostre d’un institut.',
        },
        std: {
          tab: '🟡 Nivell estàndard',
          title: 'Energies renovables i transició energètica',
          body: 'Les energies renovables (solar fotovoltaica, eòlica, hidràulica i geotèrmica) aprofiten fluxos naturals continus. El seu repte principal és la intermitència —el vent i el sol varien—, per la qual cosa cal combinar-les amb emmagatzematge en bateries i xarxes intel·ligents.',
        },
        deep: {
          tab: '🔵 Vull aprofundir',
          title: 'Repte d’ampliació: equilibri de xarxa i retorn energètic',
          body: 'Més enllà de la generació neta, la transició implica analitzar la taxa de retorn energètic (TRE), l’impacte miner dels materials de les bateries i l’hidrogen verd per a indústries d’alta temperatura. Pregunta d’anàlisi: com equilibraries generació solar diürna i demanda nocturna a la Comunitat Valenciana?',
        },
      }
    : {
        easy: {
          tab: '🟢 Lectura fácil (Express)',
          title: 'Energías renovables: lo esencial en 3 puntos',
          body: '• Vienen de fuentes que la naturaleza repone sola: sol, viento y agua.\n• Apenas contaminan el aire y no se agotan.\n• Ejemplo cercano: placas solares en el tejado de un instituto.',
        },
        std: {
          tab: '🟡 Nivel estándar',
          title: 'Energías renovables y transición energética',
          body: 'Las energías renovables (solar fotovoltaica, eólica, hidráulica y geotérmica) aprovechan flujos naturales continuos. Su principal reto es la intermitencia —el viento y el sol varían—, por lo que se combinan con almacenamiento en baterías y redes inteligentes.',
        },
        deep: {
          tab: '🔵 Quiero profundizar',
          title: 'Reto de ampliación: equilibrio de red y retorno energético',
          body: 'Más allá de la generación limpia, la transición implica analizar la tasa de retorno energético (TRE), el impacto minero de las baterías y el hidrógeno verde para industrias de alta temperatura. Pregunta de análisis: ¿cómo equilibrarías la generación solar diurna y la demanda nocturna?',
        },
      };

  let cur = 'easy';
  const paint = () => {
    const item = LEVELS[cur];
    root.innerHTML = `
      <div class="demo-stage">
        <p class="demo-lead">${
          isVa
            ? 'El mateix contingut adaptat a 3 ritmes de lectura en una sola pàgina (DUA):'
            : 'El mismo contenido adaptado a 3 ritmos de lectura en una sola página (DUA):'
        }</p>
        <div class="demo-math-row">
          ${Object.entries(LEVELS)
            .map(([k, v]) => `<button type="button" class="chip ${cur === k ? 'is-active' : ''}" data-pace-k="${k}">${v.tab}</button>`)
            .join('')}
        </div>
        <div class="demo-tl-card">
          <h4>${item.title}</h4>
          <p style="margin:0;white-space:pre-line;color:var(--ink-secondary);line-height:1.6;">${item.body}</p>
        </div>
      </div>
    `;
    root.querySelectorAll('[data-pace-k]').forEach((b) => {
      b.addEventListener('click', () => {
        cur = b.dataset.paceK;
        paint();
      });
    });
  };
  paint();
}

/* ---------- 16. Mini 4-Lock Escape Room ---------- */
function renderEscapeRoomDemo(root, isVa) {
  const LOCKS = isVa
    ? [
        { q: 'Candau 1 · Quants passos té el mètode C-R-O-F?', ans: '4', hint: 'C-R-O-F té 4 lletres.' },
        { q: 'Candau 2 · Quin pH té l’aigua pura neutra?', ans: '7', hint: 'És just al centre entre 0 i 14.' },
        { q: 'Candau 3 · Quants colors té el Semàfor d’ús de la IA?', ans: '3', hint: 'Verd, Ambre i Roig.' },
        { q: 'Candau 4 · Si un article de 100 € baixa un 50 %, quantes desenes costa? (1 dígit)', ans: '5', hint: '50 € són 5 desenes.' },
      ]
    : [
        { q: 'Candado 1 · ¿Cuántas letras tiene el método C-R-O-F?', ans: '4', hint: 'C-R-O-F tiene 4 letras.' },
        { q: 'Candado 2 · ¿Qué pH tiene el agua pura neutra?', ans: '7', hint: 'Está justo en el centro entre 0 y 14.' },
        { q: 'Candado 3 · ¿Cuántos colores tiene el Semáforo de uso de la IA?', ans: '3', hint: 'Verde, Ámbar y Rojo.' },
        { q: 'Candado 4 · Si un artículo de 100 € baja un 50 %, ¿cuántas decenas cuesta? (1 dígito)', ans: '5', hint: '50 € son 5 decenas.' },
      ];

  const solved = [false, false, false, false];
  let active = 0;
  let fb = '';
  let fbOk = true;

  const paint = () => {
    const allDone = solved.every(Boolean);
    const codeDisplay = LOCKS.map((l, i) => (solved[i] ? l.ans : '•')).join(' ');
    const cur = LOCKS[active];

    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <span class="demo-chip">${isVa ? 'Codi de la caixa forta:' : 'Código de la caja fuerte:'} <strong style="font-family:var(--font-mono);font-size:1rem;">[ ${codeDisplay} ]</strong></span>
          <span class="mission-status-pill ${allDone ? 'is-done' : 'is-progress'}">${solved.filter(Boolean).length}/4 ${isVa ? 'oberts' : 'abiertos'}</span>
        </div>
        <div class="demo-timeline-bar">
          ${LOCKS.map(
            (_, i) => `
            <button type="button" class="demo-tl-node ${i === active ? 'is-active' : ''}" data-lock-i="${i}">
              <strong>${solved[i] ? `🔓 ${LOCKS[i].ans}` : `🔒 #${i + 1}`}</strong>
              <span>${solved[i] ? (isVa ? 'Obert' : 'Abierto') : (isVa ? 'Pendent' : 'Pendiente')}</span>
            </button>`
          ).join('')}
        </div>
        ${
          allDone
            ? `<div class="challenge-feedback is-correct">🎉 ${
                isVa
                  ? 'Caixa forta oberta! Codi complet: 4 7 3 5. Així de motivador és repassar una unitat en equip.'
                  : '¡Caja fuerte abierta! Código completo: 4 7 3 5. Así de motivador es repasar una unidad en equipo.'
              }</div>`
            : `<div class="demo-problem-box">
                 <p class="demo-problem-text" style="margin:0 0 0.7rem;">${cur.q}</p>
                 <div class="demo-math-row">
                   <input type="text" id="lock-input" class="input" maxlength="2" placeholder="${isVa ? '1 dígit' : '1 dígito'}" style="max-width:110px;" />
                   <button type="button" class="btn btn-sage btn-sm" id="lock-check">${isVa ? 'Provar dígit' : 'Probar dígito'}</button>
                   <button type="button" class="btn btn-ghost btn-sm" id="lock-hint">💡 ${isVa ? 'Pista' : 'Pista'}</button>
                 </div>
               </div>`
        }
        ${fb && !allDone ? `<div class="challenge-feedback ${fbOk ? 'is-correct' : 'is-wrong'}">${fb}</div>` : ''}
      </div>
    `;

    root.querySelectorAll('[data-lock-i]').forEach((b) => {
      b.addEventListener('click', () => {
        active = Number(b.dataset.lockI);
        fb = '';
        paint();
      });
    });
    root.querySelector('#lock-hint')?.addEventListener('click', () => {
      fbOk = true;
      fb = `💡 ${cur.hint}`;
      paint();
    });
    root.querySelector('#lock-check')?.addEventListener('click', () => {
      const val = (root.querySelector('#lock-input')?.value || '').trim();
      if (!val) return;
      if (val === cur.ans) {
        solved[active] = true;
        fbOk = true;
        fb = isVa ? `✓ Candau ${active + 1} desbloquejat!` : `✓ ¡Candado ${active + 1} desbloqueado!`;
        const nextPending = solved.findIndex((s) => !s);
        if (nextPending >= 0) active = nextPending;
      } else {
        fbOk = false;
        fb = isVa ? 'Eixe dígit no obri el candau. Prova una altra vegada o demana pista!' : 'Ese dígito no abre el candado. ¡Vuelve a intentarlo o pide pista!';
      }
      paint();
    });
  };
  paint();
}
