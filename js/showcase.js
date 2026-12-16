import { normalizeLang } from './i18n.js';

/**
 * Galería de inspiración docente (Castellano / Valencià):
 * 20 ejemplos organizados en contenedores por asignatura + bloque transversal + bloque final «Ideas brillantes»,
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
  {
    id: 'ideas_brillantes',
    icon: '💡',
    es: {
      title: 'Ideas brillantes — Efecto ¡WOW! para cualquier asignatura',
      subtitle: 'Tres recursos visuales de alto impacto, 100 % inclusivos (DUA) y adaptables a cualquier materia para cerrar inspirando al claustro.',
    },
    va: {
      title: 'Idees brillants — Efecte ¡WOW! per a qualsevol assignatura',
      subtitle: "Tres recursos visuals d'alt impacte, 100 % inclusius (DUA) i adaptables a qualsevol matèria per a tancar inspirant el claustre.",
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

  /* ===== 8. IDEAS BRILLANTES — EFECTO ¡WOW! PARA CUALQUIER ASIGNATURA ===== */
  {
    id: 'ex_constelacion_viva',
    group: 'ideas_brillantes',
    demoId: 'constelacion_viva',
    icon: '🗺️',
    es: {
      dept: 'Cualquier asignatura · Mapa vivo + DUA',
      modality: 'Distancia y Ordinaria',
      title: 'Constelación viva de conceptos con barra DUA y retos críticos',
      desc: 'Mapa mental interactivo en SVG con nodos luminosos, recorrido guiado con voz, barra DUA real (lectura amigable y alto contraste) y un «Modo Conecta» exigente: efecto dominó, puente oculto y caza del enlace falso.',
      classroomUse: 'Sustituye el PDF lineal por un mapa que hace pensar en relaciones causa-efecto y atiende a todo el alumnado.',
      prompt: `Crea en Google Antigravity una Constelación Viva de Conceptos (un solo archivo HTML, sin cuentas) sobre [TEMA DE TU ASIGNATURA].
Incluye:
1. Un mapa visual interactivo en SVG con 6 nodos conectados que iluminan sus relaciones al hacer clic y muestran explicación breve + ejemplo cotidiano.
2. Barra DUA superior real: lectura en voz alta (Web Speech API), modo lectura amigable (más interlineado/espaciado) y alto contraste.
3. Tres modos: «Explorar», «Recorrido guiado paso a paso» y «Modo Conecta» con 3 retos de pensamiento profundo: efecto dominó (qué falla si desaparece un nodo), puente oculto entre dos nodos lejanos y detectar una conexión falsa.`,
    },
    va: {
      dept: 'Qualsevol assignatura · Mapa viu + DUA',
      modality: 'Distància i Ordinària',
      title: 'Constel·lació viva de conceptes amb barra DUA i reptes crítics',
      desc: "Mapa mental interactiu en SVG amb nodes lluminosos, recorregut guiat amb veu, barra DUA real (lectura amigable i alt contrast) i un «Mode Connecta» exigent: efecte dòmino, pont ocult i caça de l'enllaç fals.",
      classroomUse: 'Substitueix el PDF lineal per un mapa que fa pensar en relacions causa-efecte i atén tot l’alumnat.',
      prompt: `Crea en Google Antigravity una Constel·lació Viva de Conceptes (un sol arxiu HTML, sense comptes) sobre [TEMA DE LA TEUA ASSIGNATURA].
Inclou:
1. Un mapa visual interactiu en SVG amb 6 nodes connectats que il·luminen les seues relacions en fer clic i mostren explicació breu + exemple quotidià.
2. Barra DUA superior real: lectura en veu alta (Web Speech API), mode lectura amigable (més interlineat/espaiat) i alt contrast.
3. Tres modes: «Explorar», «Recorregut guiat pas a pas» i «Mode Connecta» amb 3 reptes de pensament profund: efecte dòmino (què falla si desapareix un node), pont ocult entre dos nodes llunyans i detectar una connexió falsa.`,
    },
  },
  {
    id: 'ex_cortina_antes_despues',
    group: 'ideas_brillantes',
    demoId: 'cortina_antes_despues',
    icon: '🎞️',
    es: {
      dept: 'Cualquier asignatura · Comparador visual',
      modality: 'Distancia y Ordinaria',
      title: 'Cortina mágica «Antes y Después» con chinchetas y audio',
      desc: 'Escena ilustrada estilo reportaje interactivo con un deslizador vertical arrastrable para descubrir transformaciones en directo, puntos calientes clicables con audio DUA y pregunta de análisis.',
      classroomUse: 'Visual al instante en el proyector: sirve para ecosistemas, mapas históricos, cuadros, textos borrador vs. pulidos o circuitos.',
      prompt: `Crea en Google Antigravity una lámina interactiva tipo «Cortina mágica Antes y Después» (un solo archivo HTML) sobre [TRANSFORMACIÓN DE TU MATERIA: ej. paisaje antes/después, texto borrador vs. revisado, obra de arte con capas, circuito abierto vs. cerrado].
Incluye:
1. Un comparador visual con deslizador arrastrable (ratón, dedo y teclado) que descubre la imagen del «Después» sobre el «Antes».
2. 3 chinchetas numeradas clicables sobre la escena con explicación clara y botón de lectura en voz alta.
3. Una pregunta breve de reflexión final con feedback inmediato.`,
    },
    va: {
      dept: 'Qualsevol assignatura · Comparador visual',
      modality: 'Distància i Ordinària',
      title: 'Cortina màgica «Abans i Després» amb xinxetes i àudio',
      desc: "Escena il·lustrada estil reportatge interactiu amb un lliscador vertical arrossegable per a descobrir transformacions en directe, punts calents clicables amb àudio DUA i pregunta d'anàlisi.",
      classroomUse: 'Visual a l’instant al projector: serveix per a ecosistemes, mapes històrics, quadres, textos esborrany vs. polits o circuits.',
      prompt: `Crea en Google Antigravity una làmina interactiva tipus «Cortina màgica Abans i Després» (un sol arxiu HTML) sobre [TRANSFORMACIÓ DE LA TEUA MATÈRIA: ex. paisatge abans/després, text esborrany vs. revisat, obra d'art amb capes, circuit obert vs. tancat].
Inclou:
1. Un comparador visual amb lliscador arrossegable (ratolí, dit i teclat) que descobreix la imatge del «Després» sobre l'«Abans».
2. 3 xinxetes numerades clicables sobre l'escena amb explicació clara i botó de lectura en veu alta.
3. Una pregunta breu de reflexió final amb feedback immediat.`,
    },
  },
  {
    id: 'ex_radar_diagnostico',
    group: 'ideas_brillantes',
    demoId: 'radar_diagnostico',
    icon: '🎯',
    es: {
      dept: 'Cualquier asignatura · Diagnóstico DUA',
      modality: 'Ideal distancia y diversidad',
      title: 'Radar diagnóstico (10 preguntas) + Plan de estudio personalizado',
      desc: 'Cuestionario diagnóstico de 10 micro-retos en 5 ejes que redibuja un gráfico radar SVG en tiempo real y genera al instante un plan personalizado de 15 minutos sin etiquetas negativas.',
      classroomUse: 'Adiós al «café para todos»: cada estudiante sabe exactamente qué reforzar y qué ampliar en 15 minutos.',
      prompt: `Crea en Google Antigravity un Radar Diagnóstico interactivo de 10 preguntas (un solo archivo HTML, sin recoger datos personales) para [UNIDAD DE TU MATERIA].
Incluye:
1. 10 preguntas cortas repartidas en 5 ejes del tema (2 por eje) con feedback respetuoso inmediato.
2. Un gráfico radar (telaraña SVG) que se redibuja en vivo a cada respuesta mostrando el nivel por eje.
3. Al completar las 10 preguntas, genera automáticamente un «Plan de estudio personalizado de 15 minutos» con refuerzo específico en los 2 ejes más flojos, un reto extra en el eje más fuerte y botón para copiar el plan.`,
    },
    va: {
      dept: 'Qualsevol assignatura · Diagnòstic DUA',
      modality: 'Ideal distància i diversitat',
      title: "Radar diagnòstic (10 preguntes) + Pla d'estudi personalitzat",
      desc: "Qüestionari diagnòstic de 10 minireptes en 5 eixos que redibuixa un gràfic radar SVG en temps real i genera a l'instant un pla personalitzat de 15 minuts sense etiquetes negatives.",
      classroomUse: 'Adéu al «café per a tots»: cada estudiant sap exactament què reforçar i què ampliar en 15 minuts.',
      prompt: `Crea en Google Antigravity un Radar Diagnòstic interactiu de 10 preguntes (un sol arxiu HTML, sense recollir dades personals) per a [UNITAT DE LA TEUA MATÈRIA].
Inclou:
1. 10 preguntes curtes repartides en 5 eixos del tema (2 per eix) amb feedback respectuós immediat.
2. Un gràfic radar (teranyina SVG) que es redibuixa en directe a cada resposta mostrant el nivell per eix.
3. En completar les 10 preguntes, genera automàticament un «Pla d'estudi personalitzat de 15 minuts» amb reforç específic als 2 eixos més fluixos, un repte extra a l'eix més fort i botó per a copiar el pla.`,
    },
  },
];

/* ==========================================================================
   20 LIVE INTERACTIVE DEMOS (mounted directly inside #demo-modal-body)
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
    constelacion_viva: renderConstellationDemo,
    cortina_antes_despues: renderBeforeAfterCurtainDemo,
    radar_diagnostico: renderDiagnosticRadarDemo,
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

/* ---------- 18. Living Concept Constellation + Real DUA Bar + 3 Distinct Modes ---------- */
function renderConstellationDemo(root, isVa) {
  const NODES = isVa
    ? [
        { id: 'atencio', num: 1, x: 90, y: 98, icon: '👁️', short: 'Atenció focal', desc: 'Filtra estímuls i obri la porta d’entrada a la informació rellevant.', ex: 'Silenciar notificacions durant 20 minuts d’estudi.', ask: 'Quina distracció trenca més sovint la vostra atenció en estudiar?' },
        { id: 'previa', num: 2, x: 90, y: 228, icon: '🧩', short: 'Coneixement previ', desc: 'Ancora la informació nova en el que l’estudiant ja sap de la seua vida o d’altres temes.', ex: 'Relacionar un concepte nou amb un exemple quotidià.', ask: 'Amb quina experiència quotidiana podem connectar aquest tema?' },
        { id: 'treball', num: 3, x: 280, y: 98, icon: '⚡', short: 'Memòria de treball', desc: 'Reté 3 o 4 idees alhora mentre les processem, però s’ompli ràpidament.', ex: 'Dividir un problema llarg en passos curts per a no saturar-la.', ask: 'Com podem trossejar aquesta explicació perquè no sature en 5 minuts?' },
        { id: 'practica', num: 4, x: 280, y: 228, icon: '🛠️', short: 'Pràctica activa', desc: 'Obliga el cervell a recuperar i aplicar la idea sense mirar els apunts.', ex: 'Explicar el tema en veu alta o resoldre 3 preguntes curtes.', ask: 'Quina microactivitat de 3 minuts obliga a pensar sense copiar?' },
        { id: 'descans', num: 5, x: 470, y: 98, icon: '🌙', short: 'Descans i son', desc: 'Durant el son profund el cervell consolida i ordena allò practicat durant el dia.', ex: 'Repassar 15 min i dormir bé rendeix molt més que fer nit en blanc.', ask: 'Per què espaiar 3 dies rendeix el doble que estudiar la nit abans?' },
        { id: 'llarg', num: 6, x: 470, y: 228, icon: '🏛️', short: 'Memòria duradora', desc: 'Coneixement consolidat que es pot transferir a situacions i exàmens nous.', ex: 'Recordar una estratègia setmanes després sense rellegir-la.', ask: 'Com sabrem d’ací a un mes que això s’ha aprés de veritat?' },
      ]
    : [
        { id: 'atencio', num: 1, x: 90, y: 98, icon: '👁️', short: 'Atención focal', desc: 'Filtra distracciones y abre la puerta de entrada a la información relevante.', ex: 'Silenciar notificaciones durante 20 minutos de estudio.', ask: '¿Qué distracción rompe más a menudo vuestra atención al estudiar?' },
        { id: 'previa', num: 2, x: 90, y: 228, icon: '🧩', short: 'Conocimiento previo', desc: 'Ancla lo nuevo sobre experiencias o saberes que el alumnado ya domina.', ex: 'Conectar un concepto abstracto con un ejemplo cotidiano.', ask: '¿Con qué experiencia real podemos conectar este tema al empezar?' },
        { id: 'treball', num: 3, x: 280, y: 98, icon: '⚡', short: 'Memoria de trabajo', desc: 'Sostiene 3 o 4 ideas a la vez mientras pensamos, pero se satura muy rápido.', ex: 'Dividir un problema largo en pasos breves para evitar bloqueos.', ask: '¿Cómo podemos trocear este bloque para evitar saturación cognitiva?' },
        { id: 'practica', num: 4, x: 280, y: 228, icon: '🛠️', short: 'Práctica activa', desc: 'Obliga al cerebro a evocar y aplicar la idea sin mirar los apuntes.', ex: 'Explicar el tema con tus palabras o resolver 3 micro-retos.', ask: '¿Qué micro-actividad de 3 minutos obliga a evocar sin copiar?' },
        { id: 'descans', num: 5, x: 470, y: 98, icon: '🌙', short: 'Descanso y sueño', desc: 'Durante el sueño profundo el cerebro consolida y fija lo entrenado en el día.', ex: 'Repasar 15 min y dormir bien rinde mucho más que trasnochar.', ask: '¿Por qué repasar 3 días seguidos 15 min supera al atracón nocturno?' },
        { id: 'llarg', num: 6, x: 470, y: 228, icon: '🏛️', short: 'Memoria duradera', desc: 'Aprendizaje consolidado listo para transferirse a casos y pruebas nuevas.', ex: 'Aplicar un concepto semanas después sin releer el tema.', ask: '¿Qué señal real nos demuestra dentro de un mes que esto se consolidó?' },
      ];

  const EDGES = [
    { a: 'atencio', b: 'treball', es: 'filtra', va: 'filtra' },
    { a: 'previa', b: 'treball', es: 'ancla', va: 'ancora' },
    { a: 'treball', b: 'practica', es: 'procesa', va: 'processa', ly: 172 },
    { a: 'previa', b: 'practica', es: 'da sentido', va: 'dona sentit' },
    { a: 'practica', b: 'descans', es: 'prepara', va: 'prepara' },
    { a: 'practica', b: 'llarg', es: 'fija', va: 'fixa' },
    { a: 'descans', b: 'llarg', es: 'consolida', va: 'consolida', ly: 172 },
    { a: 'descans', b: 'atencio', es: 'recarga', va: 'recarrega', curveCy: -44, lx: 280, ly: 27 },
  ];

  const CHALLENGES = isVa
    ? [
        {
          id: 'domino',
          kind: 'domino',
          badge: 'Simulació 1/3 · Apagada en cadena',
          title: 'Què col·lapsa si eliminem «Descans i son»?',
          prompt: 'Hem apagat «Descans i son» (fer nit en blanc). Toca al mapa els 2 nodes que cauen directament en cadena i tria la causa:',
          brokenNode: 'descans',
          targets: ['llarg', 'atencio'],
          reasons: [
            { id: 'r1', label: 'Sense son profund no es consolida la memòria duradora i l’atenció cau en picat l’endemà.', ok: true },
            { id: 'r2', label: 'Es borra automàticament tot el coneixement previ d’anys anteriors.', ok: false },
            { id: 'r3', label: 'Cap node resulta afectat si rellegim els apunts dues hores.', ok: false },
          ],
          okExplain: 'Pensament sistèmic de 10! Sense descans falla la consolidació (Memòria duradora) i l’endemà s’enfonsa l’Atenció focal.',
        },
        {
          id: 'bridge',
          kind: 'bridge',
          badge: 'Simulació 2/3 · Reconstrueix el pont',
          title: 'Falta la peça central entre «Atenció» i «Memòria duradora»',
          prompt: 'Hem esborrat els cables centrals del mapa. Toca el node pont que transforma la informació passatgera en record durador per a reconectar el circuit:',
          pair: ['atencio', 'llarg'],
          targets: ['practica'],
          reasons: [
            { id: 'r1', label: 'La pràctica activa obliga el cervell a recuperar i aplicar el que ha estudiat.', ok: true },
            { id: 'r2', label: 'Només cal subratllar amb retolador fluorescent en la primera lectura.', ok: false },
            { id: 'r3', label: 'La memòria de treball ho guarda tot automàticament per sempre.', ok: false },
          ],
          okExplain: 'Circuit reconectat! Sense pràctica activa (evocar, aplicar, explicar), el que entra per atenció s’evapora.',
        },
        {
          id: 'myth',
          kind: 'myth',
          badge: 'Simulació 3/3 · Talla el mite',
          title: 'Hi ha 1 cable fals en el circuit: talla’l amb les tisores',
          prompt: 'Un dels 3 cables etiquetats al mapa és un mite d’estudi fals. Fes clic damunt el cable fals per a tallar-lo i explica per què:',
          targets: ['cable_false'],
          reasons: [
            { id: 'r1', label: 'Rellegir 5 vegades crea il·lusió de familiaritat, però no entrena la recuperació real.', ok: true },
            { id: 'r2', label: 'Rellegir només falla en ciències; en lletres funciona sempre.', ok: false },
            { id: 'r3', label: 'El cable fals és el de «Descans», perquè dormir no influeix en estudiar.', ok: false },
          ],
          okExplain: 'Mite tallat! La relectura passiva enganya el cervell: convé substituir-la per evocació, connexió i descans.',
        },
      ]
    : [
        {
          id: 'domino',
          kind: 'domino',
          badge: 'Simulación 1/3 · Apagón en cadena',
          title: '¿Qué colapsa si apagamos «Descanso y sueño»?',
          prompt: 'Hemos apagado «Descanso y sueño» (trasnochar estudiando). Toca en el mapa los 2 nodos que caen directamente en cadena y elige la causa:',
          brokenNode: 'descans',
          targets: ['llarg', 'atencio'],
          reasons: [
            { id: 'r1', label: 'Sin sueño profundo no se consolida la memoria duradera y la atención se desploma al día siguiente.', ok: true },
            { id: 'r2', label: 'Se borra automáticamente todo el conocimiento previo acumulado en cursos anteriores.', ok: false },
            { id: 'r3', label: 'Ningún nodo sufre si releemos los apuntes dos horas seguidas.', ok: false },
          ],
          okExplain: '¡Pensamiento sistémico de 10! Sin descanso falla la consolidación (Memoria duradera) y al día siguiente cae la Atención focal.',
        },
        {
          id: 'bridge',
          kind: 'bridge',
          badge: 'Simulación 2/3 · Reconstruye el puente',
          title: 'Falta la pieza clave entre «Atención» y «Memoria duradera»',
          prompt: 'Hemos desconectado los cables centrales. Toca el nodo puente que convierte la información pasajera en aprendizaje duradero para reconectar el circuito:',
          pair: ['atencio', 'llarg'],
          targets: ['practica'],
          reasons: [
            { id: 'r1', label: 'La práctica activa obliga al cerebro a evocar y aplicar lo estudiado, creando huella real.', ok: true },
            { id: 'r2', label: 'Basta con subrayar con rotulador fosforito durante la primera lectura.', ok: false },
            { id: 'r3', label: 'La memoria de trabajo archiva todo automáticamente para siempre.', ok: false },
          ],
          okExplain: '¡Circuito reconectado! Prestar atención solo abre la puerta: sin práctica activa, lo leído se evapora.',
        },
        {
          id: 'myth',
          kind: 'myth',
          badge: 'Simulación 3/3 · Corta el mito',
          title: 'Hay 1 cable falso en el circuito: córtalo con las tijeras',
          prompt: 'Uno de los 3 cables etiquetados en el mapa es un mito de estudio falso. Haz clic sobre el cable falso para cortarlo y elige el porqué:',
          targets: ['cable_false'],
          reasons: [
            { id: 'r1', label: 'Releer 5 veces genera ilusión de familiaridad, pero no entrena la recuperación real.', ok: true },
            { id: 'r2', label: 'Releer solo falla en matemáticas; en lectura basta con mirar los apuntes.', ok: false },
            { id: 'r3', label: 'El cable falso es el de «Descanso», porque dormir no influye en el aprendizaje.', ok: false },
          ],
          okExplain: '¡Mito cortado! La relectura pasiva engaña al cerebro; hay que sustituirla por práctica activa, conexión previa y descanso.',
        },
      ];

  let mode = 'explore'; // 'explore' | 'tour' | 'connect'
  let selectedId = 'atencio';
  let tourIdx = 0;
  let tourPlaying = false;
  let tourTimer = null;

  let chalIdx = 0;
  const pickedSet = new Set();
  let wrongPickMsg = '';
  let pickedReason = null;
  const solvedChals = new Set();

  let duaDyslexia = false;
  let duaContrast = false;
  let isSpeaking = false;

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
  };

  const stopTourTimer = () => {
    if (tourTimer) {
      clearInterval(tourTimer);
      tourTimer = null;
    }
    tourPlaying = false;
  };

  const toggleSpeak = (txt) => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      stopSpeech();
      paint();
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = isVa ? 'ca-ES' : 'es-ES';
    isSpeaking = true;
    u.onend = () => {
      isSpeaking = false;
      if (root.isConnected) paint();
    };
    u.onerror = () => {
      isSpeaking = false;
      if (root.isConnected) paint();
    };
    window.speechSynthesis.speak(u);
    paint();
  };

  const renderEdgePath = (e, nodeMap, cls) => {
    const na = nodeMap[e.a];
    const nb = nodeMap[e.b];
    if (typeof e.curveCy === 'number') {
      const cx = (na.x + nb.x) / 2;
      return `<path d="M ${na.x} ${na.y} Q ${cx} ${e.curveCy} ${nb.x} ${nb.y}" fill="none" class="${cls}" />`;
    }
    return `<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" class="${cls}" />`;
  };

  const paint = () => {
    const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]));
    const curNode = mode === 'tour' ? NODES[tourIdx] : nodeMap[selectedId] || NODES[0];
    const chal = CHALLENGES[chalIdx];

    const allTargetsFound = chal.targets.every((t) => pickedSet.has(t));
    const reasonObj = chal.reasons.find((r) => r.id === pickedReason);
    const chalSolved = allTargetsFound && reasonObj && reasonObj.ok;
    if (chalSolved) solvedChals.add(chal.id);

    /* --- Build Mode-Specific SVG (Visually Distinct for Explore / Tour / Connect!) --- */
    let svgInner = '';

    if (mode === 'explore') {
      const neighbors = EDGES.filter((e) => e.a === curNode.id || e.b === curNode.id);
      const neighborIds = new Set(neighbors.map((e) => (e.a === curNode.id ? e.b : e.a)));

      const edgesSvg = EDGES.map((e) => {
        const na = nodeMap[e.a];
        const nb = nodeMap[e.b];
        const lit = e.a === curNode.id || e.b === curNode.id;
        const mx = typeof e.lx === 'number' ? e.lx : (na.x + nb.x) / 2;
        const my = typeof e.ly === 'number' ? e.ly : (na.y + nb.y) / 2;
        const lbl = isVa ? e.va : e.es;
        const pillW = Math.max(68, lbl.length * 7 + 16);
        return `
          ${renderEdgePath(e, nodeMap, `constel-edge ${lit ? 'is-lit' : 'is-dim'}`)}
          ${
            lit
              ? `<rect x="${mx - pillW / 2}" y="${my - 10}" width="${pillW}" height="18" rx="9" class="constel-edge-pill" />
                 <text x="${mx}" y="${my + 3}" text-anchor="middle" class="constel-edge-txt">${lbl}</text>`
              : ''
          }
        `;
      }).join('');

      const nodesSvg = NODES.map((n) => {
        const cls = n.id === curNode.id ? 'constel-node is-active' : neighborIds.has(n.id) ? 'constel-node is-neighbor' : 'constel-node is-dim';
        return `
          <g class="${cls}" data-c-node="${n.id}" transform="translate(${n.x}, ${n.y})" role="button" tabindex="0">
            <circle r="32" class="constel-ring" />
            <circle r="24" class="constel-core" />
            <text y="6" text-anchor="middle" font-size="17">${n.icon}</text>
            <rect x="-58" y="29" width="116" height="20" rx="8" class="constel-lbl-bg" />
            <text y="42.5" text-anchor="middle" class="constel-lbl">${n.short}</text>
          </g>
        `;
      }).join('');

      svgInner = edgesSvg + nodesSvg;
    } else if (mode === 'tour') {
      // Progressive step-by-step numbered reveal path: 1 -> 2 -> 3 -> 4 -> 5 -> 6!
      const revealedSet = new Set(NODES.slice(0, tourIdx + 1).map((n) => n.id));
      const seqPairs = [
        ['atencio', 'previa'],
        ['previa', 'treball'],
        ['treball', 'practica'],
        ['practica', 'descans'],
        ['descans', 'llarg'],
      ];

      const pathSvg = seqPairs
        .map(([a, b], i) => {
          const na = nodeMap[a];
          const nb = nodeMap[b];
          const unlocked = i < tourIdx;
          return `<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" class="constel-edge ${unlocked ? 'is-tour-lit' : 'is-locked'}" />`;
        })
        .join('');

      const nodesSvg = NODES.map((n, i) => {
        const isCurrent = i === tourIdx;
        const isRevealed = revealedSet.has(n.id);
        const cls = isCurrent ? 'constel-node is-active' : isRevealed ? 'constel-node is-visited' : 'constel-node is-locked';
        return `
          <g class="${cls}" data-c-tour-node="${i}" transform="translate(${n.x}, ${n.y})" role="button" tabindex="0">
            <circle r="32" class="constel-ring" />
            <circle r="24" class="constel-core" />
            <text y="6" text-anchor="middle" font-size="16" font-weight="700" fill="#ffffff">${isRevealed ? n.icon : `🔒`}</text>
            <circle cx="20" cy="-19" r="10" class="constel-step-badge" />
            <text x="20" y="-15.5" text-anchor="middle" font-size="10" font-weight="800" fill="#15212c">${n.num}</text>
            <rect x="-58" y="29" width="116" height="20" rx="8" class="constel-lbl-bg" />
            <text y="42.5" text-anchor="middle" class="constel-lbl">${isRevealed ? `${n.num}. ${n.short}` : `${isVa ? 'Pas' : 'Paso'} ${n.num}`}</text>
          </g>
        `;
      }).join('');

      svgInner = pathSvg + nodesSvg;
    } else {
      // Connect Mode: 3 Distinct Visual Simulations!
      if (chal.kind === 'domino') {
        const edgesSvg = EDGES.map((e) => {
          const touchesBroken = e.a === 'descans' || e.b === 'descans';
          return renderEdgePath(e, nodeMap, `constel-edge ${touchesBroken ? 'is-broken' : 'is-dim'}`);
        }).join('');

        const nodesSvg = NODES.map((n) => {
          let cls = 'constel-node';
          let badgeTxt = '';
          if (n.id === 'descans') {
            cls += ' is-broken';
            badgeTxt = isVa ? 'APAGAT' : 'APAGADO';
          } else if (pickedSet.has(n.id)) {
            cls += ' is-right';
            badgeTxt = isVa ? '✓ AFECTAT' : '✓ AFECTADO';
          }
          return `
            <g class="${cls}" data-c-sim="${n.id}" transform="translate(${n.x}, ${n.y})" role="button" tabindex="0">
              <circle r="33" class="constel-ring" />
              <circle r="24" class="constel-core" />
              <text y="6" text-anchor="middle" font-size="17">${n.id === 'descans' ? '⚡✕' : n.icon}</text>
              ${badgeTxt ? `<rect x="-42" y="-42" width="84" height="16" rx="8" fill="${n.id === 'descans' ? '#c53030' : '#2f6b55'}" /><text y="-31" text-anchor="middle" fill="#fff" font-size="9" font-weight="800">${badgeTxt}</text>` : ''}
              <rect x="-58" y="29" width="116" height="20" rx="8" class="constel-lbl-bg" />
              <text y="42.5" text-anchor="middle" class="constel-lbl">${n.short}</text>
            </g>
          `;
        }).join('');

        svgInner = edgesSvg + nodesSvg;
      } else if (chal.kind === 'bridge') {
        const bridged = pickedSet.has('practica');
        const na = nodeMap.atencio;
        const np = nodeMap.practica;
        const nl = nodeMap.llarg;
        const bridgeSvg = bridged
          ? `<line x1="${na.x}" y1="${na.y}" x2="${np.x}" y2="${np.y}" class="constel-edge is-lit" />
             <line x1="${np.x}" y1="${np.y}" x2="${nl.x}" y2="${nl.y}" class="constel-edge is-lit" />
             <rect x="206" y="156" width="148" height="22" rx="11" fill="#2f6b55" />
             <text x="280" y="171" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">✓ ${isVa ? 'Pont connectat!' : '¡Puente conectado!'}</text>`
          : `<line x1="${na.x}" y1="${na.y}" x2="${nl.x}" y2="${nl.y}" class="constel-edge is-locked" />
             <rect x="204" y="156" width="152" height="24" rx="12" fill="#d8643a" />
             <text x="280" y="172" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800">? ${isVa ? 'Quin node fa de pont?' : '¿Qué nodo hace de puente?'}</text>`;

        const nodesSvg = NODES.map((n) => {
          let cls = 'constel-node';
          if (n.id === 'atencio' || n.id === 'llarg') cls += ' is-pair';
          else if (bridged && n.id === 'practica') cls += ' is-right';
          return `
            <g class="${cls}" data-c-sim="${n.id}" transform="translate(${n.x}, ${n.y})" role="button" tabindex="0">
              <circle r="32" class="constel-ring" />
              <circle r="24" class="constel-core" />
              <text y="6" text-anchor="middle" font-size="17">${n.icon}</text>
              <rect x="-58" y="29" width="116" height="20" rx="8" class="constel-lbl-bg" />
              <text y="42.5" text-anchor="middle" class="constel-lbl">${n.short}</text>
            </g>
          `;
        }).join('');

        svgInner = bridgeSvg + nodesSvg;
      } else {
        // Myth Surgery: 3 labeled clickable cables — cut the false one!
        const cut = pickedSet.has('cable_false');
        const cables = [
          { id: 'cable_ok1', x1: 280, y1: 228, x2: 470, y2: 228, lx: 375, ly: 228, label: isVa ? 'Cable A: Pràctica → Record' : 'Cable A: Práctica → Recuerdo', isFalse: false },
          { id: 'cable_false', x1: 90, y1: 98, x2: 470, y2: 228, lx: 280, ly: 146, label: cut ? (isVa ? '✂️ MITE TALLAT!' : '✂️ ¡MITO CORTADO!') : isVa ? '✂️ Cable B: Rellegir 5 vegades → Record' : '✂️ Cable B: Releer 5 veces → Recuerdo', isFalse: true },
          { id: 'cable_ok2', x1: 470, y1: 98, x2: 470, y2: 228, lx: 470, ly: 172, label: isVa ? 'Cable C: Descans → Record' : 'Cable C: Descanso → Recuerdo', isFalse: false },
        ];

        const cablesSvg = cables
          .map((c) => {
            const stroke = c.isFalse ? (cut ? '#48bb78' : '#f56565') : '#f6b963';
            const fill = c.isFalse ? (cut ? '#2f6b55' : '#c53030') : '#294055';
            const w = c.isFalse ? 218 : 158;
            return `
              <g class="constel-false-group" data-c-sim="${c.id}" role="button" tabindex="0">
                <line x1="${c.x1}" y1="${c.y1}" x2="${c.x2}" y2="${c.y2}" stroke="${stroke}" stroke-width="${c.isFalse ? 3.5 : 2.6}" stroke-dasharray="${c.isFalse ? '7 5' : 'none'}" opacity="${cut && c.isFalse ? 0.35 : 1}" />
                <rect x="${c.lx - w / 2}" y="${c.ly - 11}" width="${w}" height="22" rx="11" fill="${fill}" stroke="#ffffff" stroke-width="1.2" />
                <text x="${c.lx}" y="${c.ly + 3.5}" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">${c.label}</text>
              </g>
            `;
          })
          .join('');

        const nodesSvg = NODES.filter((n) => ['atencio', 'practica', 'descans', 'llarg'].includes(n.id))
          .map(
            (n) => `
          <g class="constel-node" transform="translate(${n.x}, ${n.y})">
            <circle r="24" class="constel-core" />
            <text y="6" text-anchor="middle" font-size="17">${n.icon}</text>
            <rect x="-58" y="29" width="116" height="20" rx="8" class="constel-lbl-bg" />
            <text y="42.5" text-anchor="middle" class="constel-lbl">${n.short}</text>
          </g>`
          )
          .join('');

        svgInner = cablesSvg + nodesSvg;
      }
    }

    /* --- Build Mode-Specific Bottom Panel --- */
    let panelHtml = '';
    if (mode === 'explore') {
      const neighbors = EDGES.filter((e) => e.a === curNode.id || e.b === curNode.id).map((e) => {
        const other = nodeMap[e.a === curNode.id ? e.b : e.a];
        return { other, verb: isVa ? e.va : e.es };
      });
      panelHtml = `
        <div class="demo-tl-card">
          <div class="demo-hunt-head" style="margin-bottom:0.4rem;">
            <h4 style="margin:0;">${curNode.icon} ${curNode.short}</h4>
            <span class="demo-chip">${isVa ? 'Exploració lliure · Toca nodes o connexions' : 'Exploración libre · Toca nodos o conexiones'}</span>
          </div>
          <p style="margin:0 0 0.55rem;color:var(--ink-secondary);">${curNode.desc}</p>
          <div class="demo-starter-box" style="margin-bottom:0.65rem;">
            <strong>${isVa ? 'Exemple real d’aula:' : 'Ejemplo real de aula:'}</strong>
            <span>${curNode.ex}</span>
          </div>
          <div class="demo-math-row">
            <span style="font-size:0.8rem;font-weight:700;color:var(--ink-muted);">${isVa ? 'Saltar a connexió:' : 'Saltar a conexión:'}</span>
            ${neighbors
              .map(
                ({ other, verb }) => `<button type="button" class="chip" data-c-jump="${other.id}">${other.icon} ${other.short} <em>(${verb})</em></button>`
              )
              .join('')}
          </div>
        </div>
      `;
    } else if (mode === 'tour') {
      panelHtml = `
        <div class="demo-tl-card">
          <div class="demo-hunt-head" style="margin-bottom:0.5rem;">
            <span class="demo-chip">${isVa ? 'Mini-classe pas a pas' : 'Mini-clase paso a paso'} · ${tourIdx + 1}/${NODES.length}</span>
            <button type="button" class="btn ${tourPlaying ? 'btn-primary' : 'btn-sage'} btn-sm" id="c-tour-auto">
              ${tourPlaying ? (isVa ? '⏸ Pausar recorregut' : '⏸ Pausar recorrido') : isVa ? '▶ Reproduir recorregut automàtic' : '▶ Reproducir recorrido automático'}
            </button>
          </div>
          <div class="demo-commentary-steps" style="margin-bottom:0.65rem;">
            ${NODES.map(
              (n, i) => `<button type="button" class="chip ${i === tourIdx ? 'is-active' : ''}" data-c-tour-node="${i}">${i < tourIdx ? '✓ ' : ''}${n.num}. ${n.short}</button>`
            ).join('')}
          </div>
          <h4 style="margin:0 0 0.35rem;">${curNode.num}. ${curNode.icon} ${curNode.short}</h4>
          <p style="margin:0 0 0.55rem;color:var(--ink-secondary);">${curNode.desc}</p>
          <div class="demo-starter-box">
            <strong>💬 ${isVa ? 'Pregunta per a llançar a classe en aquest pas:' : 'Pregunta para lanzar a clase en este paso:'}</strong>
            <span>${curNode.ask}</span>
          </div>
          <div class="demo-math-row" style="justify-content:space-between;margin-top:0.75rem;">
            <button type="button" class="btn btn-ghost btn-sm" id="c-tour-prev">← ${isVa ? 'Pas anterior' : 'Paso anterior'}</button>
            <button type="button" class="btn btn-secondary btn-sm" id="c-tour-next">${isVa ? 'Desbloquejar següent pas' : 'Desbloquear siguiente paso'} →</button>
          </div>
        </div>
      `;
    } else {
      panelHtml = `
        <div class="demo-tl-card">
          <div class="demo-hunt-head" style="margin-bottom:0.45rem;">
            <span class="demo-chip">${chal.badge}</span>
            <div class="demo-math-row">
              ${CHALLENGES.map(
                (c, i) => `<button type="button" class="chip ${chalIdx === i ? 'is-active' : ''}" data-c-chal="${i}">${solvedChals.has(c.id) ? '✓ ' : ''}${isVa ? 'Repte' : 'Reto'} ${i + 1}</button>`
              ).join('')}
            </div>
          </div>
          <h4 style="margin:0 0 0.3rem;">${chal.title}</h4>
          <p style="margin:0 0 0.6rem;color:var(--ink-secondary);font-size:var(--text-sm);">${chal.prompt}</p>
          <div style="margin-bottom:0.65rem;font-size:var(--text-sm);">
            ${
              allTargetsFound
                ? `<span style="color:var(--accent-sage);font-weight:700;">✓ ${isVa ? 'Acció al mapa completada! Ara tria la justificació correcta:' : '¡Acción en el mapa completada! Ahora elige la justificación correcta:'}</span>`
                : wrongPickMsg
                  ? `<span style="color:#c53030;font-weight:700;">✕ ${wrongPickMsg}</span>`
                  : `<span style="color:var(--accent-terracotta);font-weight:700;">👆 ${isVa ? `Progrés al mapa: ${pickedSet.size}/${chal.targets.length}` : `Progreso en el mapa: ${pickedSet.size}/${chal.targets.length}`}</span>`
            }
          </div>
          <div class="demo-hints-stack">
            ${chal.reasons
              .map(
                (r) => `
              <button type="button" class="demo-reason-btn ${pickedReason === r.id ? (r.ok ? 'is-right' : 'is-wrong') : ''}" data-c-reason="${r.id}">
                ${r.label}
              </button>`
              )
              .join('')}
          </div>
          ${
            chalSolved
              ? `<div class="challenge-feedback is-correct" style="margin-top:0.7rem;">✓ ${chal.okExplain}</div>`
              : pickedReason && reasonObj && !reasonObj.ok
                ? `<div class="challenge-feedback is-wrong" style="margin-top:0.7rem;">${isVa ? 'Revisa eixa justificació: pensa en què necessita realment el cervell.' : 'Revisa esa justificación: piensa en qué necesita realmente el cerebro.'}</div>`
                : ''
          }
        </div>
      `;
    }

    root.innerHTML = `
      <div class="demo-stage ${duaDyslexia ? 'is-dua-dyslexia' : ''} ${duaContrast ? 'is-dua-contrast' : ''}">
        <div class="demo-dua-bar">
          <span class="demo-dua-tag">♿ ${isVa ? 'Barra DUA:' : 'Barra DUA:'}</span>
          <button type="button" class="chip ${duaDyslexia ? 'is-active' : ''}" id="dua-dys">Aa ${isVa ? 'Lectura amigable' : 'Lectura amigable'}</button>
          <button type="button" class="chip ${duaContrast ? 'is-active' : ''}" id="dua-con">◑ ${isVa ? 'Alt contrast' : 'Alto contraste'}</button>
          <button type="button" class="chip ${isSpeaking ? 'is-active' : ''}" id="dua-speak">
            ${isSpeaking ? (isVa ? '⏹ Aturar lectura' : '⏹ Detener lectura') : isVa ? '🔊 Llegir en veu alta' : '🔊 Leer en voz alta'}
          </button>
        </div>

        <div class="demo-subtabs" role="tablist">
          <button type="button" class="demo-subtab ${mode === 'explore' ? 'is-active' : ''}" data-c-mode="explore">🧭 ${isVa ? '1. Explorar connexions' : '1. Explorar conexiones'}</button>
          <button type="button" class="demo-subtab ${mode === 'tour' ? 'is-active' : ''}" data-c-mode="tour">👣 ${isVa ? '2. Classe guiada (1→6)' : '2. Clase guiada (1→6)'}</button>
          <button type="button" class="demo-subtab ${mode === 'connect' ? 'is-active' : ''}" data-c-mode="connect">🧠 ${isVa ? '3. Simulador de reptes' : '3. Simulador de retos'} (${solvedChals.size}/3)</button>
        </div>

        <div class="constel-canvas-wrap">
          <svg viewBox="0 0 560 292" class="constel-svg" role="img" aria-label="${isVa ? 'Constel·lació interactiva de conceptes' : 'Constelación interactiva de conceptos'}">
            ${svgInner}
          </svg>
        </div>

        ${panelHtml}
      </div>
    `;

    root.querySelector('#dua-dys').addEventListener('click', () => {
      duaDyslexia = !duaDyslexia;
      paint();
    });
    root.querySelector('#dua-con').addEventListener('click', () => {
      duaContrast = !duaContrast;
      paint();
    });
    root.querySelector('#dua-speak').addEventListener('click', () => {
      const text =
        mode === 'connect'
          ? `${chal.title}. ${chal.prompt}`
          : mode === 'tour'
            ? `${isVa ? 'Pas' : 'Paso'} ${curNode.num}. ${curNode.short}. ${curNode.desc} ${curNode.ask}`
            : `${curNode.short}. ${curNode.desc} ${curNode.ex}`;
      toggleSpeak(text);
    });
    root.querySelectorAll('[data-c-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        stopSpeech();
        stopTourTimer();
        mode = b.dataset.cMode;
        paint();
      });
    });
    root.querySelectorAll('[data-c-node], [data-c-jump]').forEach((el) => {
      el.addEventListener('click', () => {
        selectedId = el.dataset.cNode || el.dataset.cJump;
        paint();
      });
    });
    root.querySelectorAll('[data-c-tour-node]').forEach((el) => {
      el.addEventListener('click', () => {
        stopTourTimer();
        tourIdx = Number(el.dataset.cTourNode);
        paint();
      });
    });
    root.querySelector('#c-tour-prev')?.addEventListener('click', () => {
      stopTourTimer();
      tourIdx = (tourIdx - 1 + NODES.length) % NODES.length;
      paint();
    });
    root.querySelector('#c-tour-next')?.addEventListener('click', () => {
      stopTourTimer();
      tourIdx = (tourIdx + 1) % NODES.length;
      paint();
    });
    root.querySelector('#c-tour-auto')?.addEventListener('click', () => {
      if (tourPlaying) {
        stopTourTimer();
        paint();
      } else {
        tourPlaying = true;
        paint();
        tourTimer = setInterval(() => {
          if (!root.isConnected) {
            stopTourTimer();
            return;
          }
          if (tourIdx < NODES.length - 1) {
            tourIdx += 1;
            paint();
          } else {
            stopTourTimer();
            paint();
          }
        }, 2200);
      }
    });
    root.querySelectorAll('[data-c-chal]').forEach((b) => {
      b.addEventListener('click', () => {
        stopSpeech();
        chalIdx = Number(b.dataset.cChal);
        pickedSet.clear();
        wrongPickMsg = '';
        pickedReason = null;
        paint();
      });
    });
    root.querySelectorAll('[data-c-sim]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.cSim;
        if (chal.targets.includes(id)) {
          pickedSet.add(id);
          wrongPickMsg = '';
        } else if (id !== chal.brokenNode) {
          wrongPickMsg = isVa
            ? 'Eixe element no és el que busquem en aquesta simulació. Observa bé les connexions!'
            : 'Ese elemento no es el objetivo de esta simulación. ¡Observa bien las conexiones!';
        }
        paint();
      });
    });
    root.querySelectorAll('[data-c-reason]').forEach((b) => {
      b.addEventListener('click', () => {
        pickedReason = b.dataset.cReason;
        paint();
      });
    });
  };

  paint();
}

/* ---------- 19. Magic Before/After Curtain Slider + Hotspots + DUA Audio ---------- */
function renderBeforeAfterCurtainDemo(root, isVa) {
  const SCENES = isVa
    ? [
        {
          id: 'ciudad',
          label: '🌿 Ecosistema urbà (Ciències / Geografia)',
          beforeTag: 'ABANS · Illa de calor',
          afterTag: 'DESPRÉS · Corredor verd',
          pins: [
            { n: 1, x: 24, y: 66, title: 'Sòl impermeable vs. paviments drenants', body: 'L’asfalt acumula calor i provoca inundacions amb pluges intenses; el sòl vegetal filtra l’aigua de pluja i refresca l’ambient.' },
            { n: 2, x: 62, y: 46, title: 'Ombra arbrada (−9 °C en superfície)', body: 'La coberta vegetal redueix la radiació directa, millora la qualitat de l’aire i fa el carrer transitable a peu i en bici.' },
            { n: 3, x: 80, y: 34, title: 'Edificis eficients i plaques solars', body: 'Les cobertes solars i verdes aïllen tèrmicament l’edifici i redueixen fins a un 35 % el consum en climatització.' },
          ],
          quiz: {
            q: 'Quin efecte directe es veu en lliscar la cortina cap a la dreta?',
            opts: [
              { label: 'Baixa la temperatura urbana gràcies a l’ombra, el drenatge i les cobertes verdes', ok: true },
              { label: 'Augmenta l’asfalt per a fer més places d’aparcament', ok: false },
              { label: 'No canvia el microclima del barri', ok: false },
            ],
            okMsg: 'Exacte! En un sol gest visual, l’alumnat compara causes i solucions sense memoritzar un llistat abstracte.',
            failMsg: 'Prova a arrossegar la cortina d’esquerra a dreta i fixa’t en el termòmetre (38 °C → 29 °C) i en els arbres.',
          },
        },
        {
          id: 'apuntes',
          label: '📖 Apunts densos vs. Guia DUA (Qualsevol matèria)',
          beforeTag: 'ABANS · Bloc dens sense jerarquia',
          afterTag: 'DESPRÉS · Material visual DUA',
          pins: [
            { n: 1, x: 26, y: 30, title: 'Títol clar i objectiu visible', body: 'Substitueix el mur de text monocrom per una idea guia clara perquè el cervell sàpia què ha de buscar.' },
            { n: 2, x: 56, y: 54, title: 'Blocs curts + codi de colors', body: 'Agrupar la informació en 3 targetes redueix la càrrega cognitiva per a adults amb poc temps i alumnat amb dificultats lectores.' },
            { n: 3, x: 78, y: 74, title: 'Autoavaluació integrada', body: 'Afegir un minirepte al peu transforma una lectura passiva en pràctica activa immediata.' },
          ],
          quiz: {
            q: 'Per què el disseny «Després» millora l’accessibilitat (DUA)?',
            opts: [
              { label: 'Elimina contingut important per a fer-lo més fàcil', ok: false },
              { label: 'Manté el rigor però redueix barreres visuals amb jerarquia, espaiat i comprovació', ok: true },
              { label: 'Només serveix per a educació infantil', ok: false },
            ],
            okMsg: 'Molt bé! El DUA no rebaixa el nivell: presenta el mateix contingut de manera clara i navegable per a tothom.',
            failMsg: 'Fixa’t en la versió «Després»: manté la informació clau, però l’ordena visualment per a evitar bloquejos.',
          },
        },
      ]
    : [
        {
          id: 'ciudad',
          label: '🌿 Ecosistema urbano (Ciencias / Geografía)',
          beforeTag: 'ANTES · Isla de calor',
          afterTag: 'DESPUÉS · Corredor verde',
          pins: [
            { n: 1, x: 24, y: 66, title: 'Asfalto impermeable vs. suelo drenante', body: 'El asfalto acumula calor y agrava escorrentías con lluvias fuertes; el suelo vegetal filtra el agua y refresca la calle.' },
            { n: 2, x: 62, y: 46, title: 'Sombra arbolada (−9 °C en superficie)', body: 'La cubierta vegetal corta la radiación directa, mejora el aire y convierte la calle en un espacio seguro para caminar.' },
            { n: 3, x: 80, y: 34, title: 'Edificios eficientes y energía solar', body: 'Las cubiertas verdes y fotovoltaicas aíslan el edificio y reducen hasta un 35 % el gasto en climatización.' },
          ],
          quiz: {
            q: '¿Qué transformación directa se observa al deslizar la cortina?',
            opts: [
              { label: 'Baja la temperatura urbana gracias a la sombra, el suelo permeable y cubiertas verdes', ok: true },
              { label: 'Aumenta el asfalto para ampliar carriles de tráfico', ok: false },
              { label: 'El microclima del barrio permanece exactamente igual', ok: false },
            ],
            okMsg: '¡Exacto! En un solo gesto visual, el alumnado compara problema y solución sin memorizar una lista abstracta.',
            failMsg: 'Arrastra la cortina de izquierda a derecha y fíjate en el termómetro (38 °C → 29 °C) y el arbolado.',
          },
        },
        {
          id: 'apuntes',
          label: '📖 Apuntes densos vs. Guía DUA (Cualquier materia)',
          beforeTag: 'ANTES · Muro de texto sin jerarquía',
          afterTag: 'DESPUÉS · Material visual DUA',
          pins: [
            { n: 1, x: 26, y: 30, title: 'Título claro y objetivo visible', body: 'Sustituye el muro de texto monocromo por una idea guía clara para que el alumnado sepa qué va a aprender.' },
            { n: 2, x: 56, y: 54, title: 'Bloques breves + código de colores', body: 'Trocear la explicación en 3 tarjetas reduce la carga cognitiva en adultos con poco tiempo y alumnado con dificultades lectoras.' },
            { n: 3, x: 78, y: 74, title: 'Comprobación activa integrada', body: 'Incluir una pregunta rápida al cierre convierte la lectura pasiva en aprendizaje activo al instante.' },
          ],
          quiz: {
            q: '¿Por qué la versión «Después» mejora la inclusión (DUA)?',
            opts: [
              { label: 'Recorta contenido importante para bajar el nivel', ok: false },
              { label: 'Mantiene el rigor pero elimina barreras con jerarquía visual, espaciado y autocomprobación', ok: true },
              { label: 'Solo es útil en cursos de primaria', ok: false },
            ],
            okMsg: '¡Muy bien! El DUA no baja el listón: organiza la misma información para que todo el mundo pueda acceder a ella.',
            failMsg: 'Observa la mitad «Después»: conserva el contenido clave, pero lo estructura visualmente para evitar saturación.',
          },
        },
      ];

  const svgCityBefore = () => `
    <svg viewBox="0 0 600 260" class="curtain-svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="skyHot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c9896b"/><stop offset="100%" stop-color="#ebd2be"/>
        </linearGradient>
      </defs>
      <rect width="600" height="260" fill="url(#skyHot)"/>
      <circle cx="88" cy="64" r="24" fill="#e55a2b" opacity="0.88"/>
      <rect x="40" y="95" width="110" height="105" fill="#7d7671" rx="3"/>
      <rect x="170" y="70" width="125" height="130" fill="#6b6560" rx="3"/>
      <rect x="320" y="84" width="115" height="116" fill="#7a736e" rx="3"/>
      <rect x="455" y="64" width="115" height="136" fill="#655f5a" rx="3"/>
      <g fill="#a39b95">
        <rect x="56" y="110" width="18" height="20"/><rect x="86" y="110" width="18" height="20"/><rect x="116" y="110" width="18" height="20"/>
        <rect x="188" y="88" width="22" height="22"/><rect x="224" y="88" width="22" height="22"/><rect x="260" y="88" width="22" height="22"/>
        <rect x="338" y="102" width="20" height="20"/><rect x="372" y="102" width="20" height="20"/><rect x="406" y="102" width="20" height="20"/>
        <rect x="472" y="82" width="22" height="22"/><rect x="506" y="82" width="22" height="22"/><rect x="538" y="82" width="22" height="22"/>
      </g>
      <rect y="196" width="600" height="64" fill="#464341"/>
      <line x1="0" y1="228" x2="600" y2="228" stroke="#99928c" stroke-width="3" stroke-dasharray="20 14"/>
      <rect x="220" y="202" width="62" height="22" rx="6" fill="#9c4a3c"/>
      <circle cx="234" cy="224" r="6" fill="#222"/><circle cx="268" cy="224" r="6" fill="#222"/>
      <rect x="390" y="204" width="68" height="22" rx="6" fill="#5e5a57"/>
      <circle cx="406" cy="226" r="6" fill="#222"/><circle cx="442" cy="226" r="6" fill="#222"/>
      <rect x="16" y="218" width="106" height="28" rx="14" fill="#9b2c2c" stroke="#ffffff" stroke-width="1.5"/>
      <text x="69" y="237" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">🌡️ 38 °C</text>
    </svg>`;

  const svgCityAfter = () => `
    <svg viewBox="0 0 600 260" class="curtain-svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="skyCool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#87c2d4"/><stop offset="100%" stop-color="#e5f4f0"/>
        </linearGradient>
      </defs>
      <rect width="600" height="260" fill="url(#skyCool)"/>
      <circle cx="88" cy="64" r="22" fill="#f7cf61"/>
      <rect x="40" y="95" width="110" height="105" fill="#f2eadf" stroke="#d5c7b5" stroke-width="2" rx="4"/>
      <rect x="170" y="70" width="125" height="130" fill="#faf5ee" stroke="#d5c7b5" stroke-width="2" rx="4"/>
      <rect x="320" y="84" width="115" height="116" fill="#f2eadf" stroke="#d5c7b5" stroke-width="2" rx="4"/>
      <rect x="455" y="64" width="115" height="136" fill="#faf5ee" stroke="#d5c7b5" stroke-width="2" rx="4"/>
      <rect x="44" y="89" width="102" height="8" rx="4" fill="#3a8a63"/>
      <rect x="176" y="63" width="113" height="9" rx="3" fill="#2b5ca8"/>
      <rect x="326" y="78" width="103" height="8" rx="4" fill="#3a8a63"/>
      <rect x="462" y="57" width="101" height="9" rx="3" fill="#2b5ca8"/>
      <g fill="#a9d4e3">
        <rect x="56" y="110" width="18" height="20" rx="2"/><rect x="86" y="110" width="18" height="20" rx="2"/><rect x="116" y="110" width="18" height="20" rx="2"/>
        <rect x="188" y="88" width="22" height="22" rx="2"/><rect x="224" y="88" width="22" height="22" rx="2"/><rect x="260" y="88" width="22" height="22" rx="2"/>
        <rect x="338" y="102" width="20" height="20" rx="2"/><rect x="372" y="102" width="20" height="20" rx="2"/><rect x="406" y="102" width="20" height="20" rx="2"/>
        <rect x="472" y="82" width="22" height="22" rx="2"/><rect x="506" y="82" width="22" height="22" rx="2"/><rect x="538" y="82" width="22" height="22" rx="2"/>
      </g>
      <rect y="196" width="600" height="64" fill="#dfe8df"/>
      <rect y="216" width="600" height="24" fill="#4f9978" opacity="0.32"/>
      <rect x="148" y="148" width="10" height="52" fill="#7c5439"/><circle cx="153" cy="138" r="28" fill="#2f7d58"/>
      <rect x="304" y="142" width="10" height="58" fill="#7c5439"/><circle cx="309" cy="132" r="32" fill="#3d9168"/>
      <rect x="444" y="146" width="10" height="54" fill="#7c5439"/><circle cx="449" cy="136" r="29" fill="#2f7d58"/>
      <ellipse cx="105" cy="212" rx="46" ry="9" fill="#4ea37a"/>
      <ellipse cx="380" cy="212" rx="54" ry="9" fill="#4ea37a"/>
      <rect x="478" y="218" width="106" height="28" rx="14" fill="#236c4e" stroke="#ffffff" stroke-width="1.5"/>
      <text x="531" y="237" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">🌿 29 °C</text>
    </svg>`;

  const svgNotesBefore = () => `
    <svg viewBox="0 0 600 260" class="curtain-svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="260" fill="#e9e4dc"/>
      <rect x="34" y="42" width="532" height="200" rx="6" fill="#f7f5f0" stroke="#c8c0b4" stroke-width="1.5"/>
      <g fill="#9e968c">
        ${Array.from({ length: 12 }, (_, i) => `<rect x="54" y="${58 + i * 14}" width="${455 + ((i * 23) % 35)}" height="6" rx="2"/>`).join('')}
      </g>
      <rect x="48" y="206" width="114" height="26" rx="13" fill="#8f3b28"/>
      <text x="105" y="223" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">${isVa ? 'Mur de text' : 'Muro de texto'}</text>
    </svg>`;

  const svgNotesAfter = () => `
    <svg viewBox="0 0 600 260" class="curtain-svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="260" fill="#f5efe6"/>
      <rect x="34" y="42" width="532" height="200" rx="12" fill="#ffffff" stroke="#d8cbb8" stroke-width="2"/>
      <rect x="54" y="54" width="230" height="18" rx="6" fill="#c8532a"/>
      <rect x="54" y="78" width="320" height="7" rx="3.5" fill="#d8cfc3"/>
      <rect x="54" y="98" width="152" height="76" rx="10" fill="#eef6f1" stroke="#2f6b55" stroke-width="2"/>
      <rect x="68" y="112" width="84" height="10" rx="4" fill="#2f6b55"/>
      <rect x="68" y="129" width="122" height="7" rx="3" fill="#82a898"/>
      <rect x="68" y="143" width="108" height="7" rx="3" fill="#82a898"/>
      <rect x="224" y="98" width="152" height="76" rx="10" fill="#fef5ec" stroke="#d8643a" stroke-width="2"/>
      <rect x="238" y="112" width="90" height="10" rx="4" fill="#d8643a"/>
      <rect x="238" y="129" width="122" height="7" rx="3" fill="#d99a7e"/>
      <rect x="238" y="143" width="104" height="7" rx="3" fill="#d99a7e"/>
      <rect x="394" y="98" width="152" height="76" rx="10" fill="#eef4fb" stroke="#2b6cb0" stroke-width="2"/>
      <rect x="408" y="112" width="94" height="10" rx="4" fill="#2b6cb0"/>
      <rect x="408" y="129" width="120" height="7" rx="3" fill="#7da4cf"/>
      <rect x="408" y="143" width="100" height="7" rx="3" fill="#7da4cf"/>
      <rect x="54" y="186" width="492" height="40" rx="10" fill="#2f6b55"/>
      <text x="300" y="211" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">✓ ${isVa ? 'Comprovació ràpida + Lectura en veu alta DUA' : 'Comprobación rápida + Lectura en voz alta DUA'}</text>
    </svg>`;

  let sceneIdx = 0;
  let pos = 52; // percentage (0..100)
  let activePin = 0;
  let quizChoice = null;
  let isSpeaking = false;

  const paint = () => {
    const sc = SCENES[sceneIdx];
    const pin = sc.pins[activePin] || sc.pins[0];
    const beforeSvg = sc.id === 'ciudad' ? svgCityBefore() : svgNotesBefore();
    const afterSvg = sc.id === 'ciudad' ? svgCityAfter() : svgNotesAfter();

    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <div class="demo-math-row">
            ${SCENES.map(
              (s, i) => `<button type="button" class="chip ${sceneIdx === i ? 'is-active' : ''}" data-cur-scene="${i}">${s.label}</button>`
            ).join('')}
          </div>
          <span class="demo-chip">↔ ${isVa ? 'Arrossega la cortina i toca les xinxetes' : 'Arrastra la cortina y toca las chinchetas'}</span>
        </div>

        <div class="curtain-stage" id="curtain-stage">
          <div class="curtain-layer">${afterSvg}</div>
          <div class="curtain-layer curtain-before" id="curtain-before" style="clip-path: inset(0 ${100 - pos}% 0 0);">
            ${beforeSvg}
          </div>
          <span class="curtain-badge is-left">${sc.beforeTag}</span>
          <span class="curtain-badge is-right">${sc.afterTag}</span>
          <div class="curtain-divider" id="curtain-divider" style="left:${pos}%;">
            <div class="curtain-handle" aria-hidden="true">⇄</div>
          </div>
          ${sc.pins
            .map(
              (p, i) => `
            <button type="button" class="curtain-pin ${activePin === i ? 'is-active' : ''}" style="left:${p.x}%;top:${p.y}%;" data-cur-pin="${i}" aria-label="${p.title}">
              ${p.n}
            </button>`
            )
            .join('')}
        </div>

        <div class="demo-slider-wrap" style="padding:0.55rem 0.9rem;">
          <label class="demo-slider-labels" for="curtain-range">
            <span>◀ ${isVa ? 'Vore Abans' : 'Ver Antes'}</span>
            <strong>${Math.round(pos)} %</strong>
            <span>${isVa ? 'Vore Després' : 'Ver Después'} ▶</span>
          </label>
          <input type="range" id="curtain-range" min="4" max="96" value="${Math.round(pos)}" class="demo-range" />
        </div>

        <div class="demo-hl-note" style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;flex-wrap:wrap;">
          <div style="flex:1;min-width:220px;">
            <strong>📍 ${pin.n}. ${pin.title}:</strong> ${pin.body}
          </div>
          <button type="button" class="btn ${isSpeaking ? 'btn-primary' : 'btn-ghost'} btn-sm" id="cur-speak">
            ${isSpeaking ? (isVa ? '⏹ Aturar' : '⏹ Parar') : isVa ? '🔊 Escoltar' : '🔊 Escuchar'}
          </button>
        </div>

        <div class="demo-tl-card">
          <h4 style="margin-bottom:0.45rem;">${isVa ? 'Pregunta d’anàlisi' : 'Pregunta de análisis'}: ${sc.quiz.q}</h4>
          <div class="demo-math-row">
            ${sc.quiz.opts
              .map(
                (o, i) => `<button type="button" class="chip ${quizChoice === i ? 'is-active' : ''}" data-cur-q="${i}">${o.label}</button>`
              )
              .join('')}
          </div>
          ${
            quizChoice !== null
              ? `<div class="challenge-feedback ${sc.quiz.opts[quizChoice].ok ? 'is-correct' : 'is-wrong'}" style="margin-top:0.65rem;">
                  ${sc.quiz.opts[quizChoice].ok ? `✓ ${sc.quiz.okMsg}` : sc.quiz.failMsg}
                </div>`
              : ''
          }
        </div>
      </div>
    `;

    const stage = root.querySelector('#curtain-stage');
    const beforeEl = root.querySelector('#curtain-before');
    const dividerEl = root.querySelector('#curtain-divider');
    const rangeEl = root.querySelector('#curtain-range');
    const pctLabel = root.querySelector('.demo-slider-labels strong');

    const setPos = (next) => {
      pos = Math.max(4, Math.min(96, next));
      beforeEl.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
      dividerEl.style.left = `${pos}%`;
      rangeEl.value = String(Math.round(pos));
      if (pctLabel) pctLabel.textContent = `${Math.round(pos)} %`;
    };

    rangeEl.addEventListener('input', () => setPos(Number(rangeEl.value)));

    let dragging = false;
    const moveFromClientX = (clientX) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      setPos(((clientX - rect.left) / rect.width) * 100);
    };
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('[data-cur-pin]')) return;
      dragging = true;
      try { stage.setPointerCapture(e.pointerId); } catch {}
      moveFromClientX(e.clientX);
    });
    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      moveFromClientX(e.clientX);
    });
    stage.addEventListener('pointerup', () => {
      dragging = false;
    });
    stage.addEventListener('pointercancel', () => {
      dragging = false;
    });

    root.querySelectorAll('[data-cur-scene]').forEach((b) => {
      b.addEventListener('click', () => {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        isSpeaking = false;
        sceneIdx = Number(b.dataset.curScene);
        activePin = 0;
        quizChoice = null;
        pos = 52;
        paint();
      });
    });
    root.querySelectorAll('[data-cur-pin]').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        isSpeaking = false;
        activePin = Number(b.dataset.curPin);
        paint();
      });
    });
    root.querySelector('#cur-speak').addEventListener('click', () => {
      if (!('speechSynthesis' in window)) return;
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        isSpeaking = false;
        paint();
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(`${pin.title}. ${pin.body}`);
      u.lang = isVa ? 'ca-ES' : 'es-ES';
      isSpeaking = true;
      u.onend = () => {
        isSpeaking = false;
        if (root.isConnected) paint();
      };
      u.onerror = () => {
        isSpeaking = false;
        if (root.isConnected) paint();
      };
      window.speechSynthesis.speak(u);
      paint();
    });
    root.querySelectorAll('[data-cur-q]').forEach((b) => {
      b.addEventListener('click', () => {
        quizChoice = Number(b.dataset.curQ);
        paint();
      });
    });
  };

  paint();
}

/* ---------- 20. 10-Question Diagnostic Radar + Personalized 15-Min Study Plan ---------- */
function renderDiagnosticRadarDemo(root, isVa) {
  const AXES = isVa
    ? [
        { id: 'comp', label: 'Comprensió', tip: 'Fes un resum oral de 3 frases del tema abans de mirar els apunts i comprova què falta.', stretch: 'Crea un esquema visual de 5 conceptes clau per a explicar el tema a una altra persona.' },
        { id: 'apli', label: 'Aplicació', tip: 'Resol 2 casos pràctics curts amb pistes graduades abans de passar a exercicis sense ajuda.', stretch: 'Inventa un cas real de la teua vida o entorn laboral on s’aplique aquest concepte.' },
        { id: 'vocab', label: 'Vocabulari', tip: 'Repassa 5 termes tècnics clau amb flashcards i escriu una frase pròpia amb cadascun.', stretch: 'Substitueix 3 paraules genèriques del teu esborrany per termes precisos de la matèria.' },
        { id: 'crit', label: 'Criteri crític', tip: 'Practica amb un exercici de «Caça els 3 errors» per a entrenar la verificació de dades.', stretch: 'Contrasta dues fonts distintes sobre el tema i anota en què coincideixen i en què difereixen.' },
        { id: 'met', label: 'Mètode', tip: 'Divideix l’estudi en blocs de 15 minuts amb una meta concreta i un descans curt de 3 minuts.', stretch: 'Dissenya la teua pròpia llista de control «Abans d’entregar» per a la pròxima tasca.' },
      ]
    : [
        { id: 'comp', label: 'Comprensión', tip: 'Resume en 3 frases con tus palabras la idea central sin mirar apuntes y comprueba qué faltó.', stretch: 'Crea un esquema de 5 nodos clave para explicar el tema a otra persona en 2 minutos.' },
        { id: 'apli', label: 'Aplicación', tip: 'Resuelve 2 casos prácticos guiados con pistas progresivas antes de pasar a ejercicios abiertos.', stretch: 'Diseña un caso práctico propio aplicado a una situación cotidiana o profesional.' },
        { id: 'vocab', label: 'Vocabulario', tip: 'Repasa 5 términos clave con tarjetas giratorias y redacta un ejemplo breve con cada uno.', stretch: 'Revisa un párrafo propio y sustituye 3 palabras genéricas por términos precisos del tema.' },
        { id: 'crit', label: 'Criterio crítico', tip: 'Entrena con un ejercicio de «Caza los 3 errores» para verificar datos antes de darlos por buenos.', stretch: 'Contrasta dos fuentes distintas sobre un mismo tema y señala un matiz relevante.' },
        { id: 'met', label: 'Método', tip: 'Divide el estudio en bloques cortos de 15 minutos con un objetivo medible y pausa breve.', stretch: 'Elabora tu propia lista de verificación «Antes de entregar» para la próxima tarea.' },
      ];

  const QUESTIONS = isVa
    ? [
        { axis: 0, q: '1. Quan comences un tema nou, quina estratègia fixa millor la idea central?', opts: [{ t: 'Explicar-la amb les teues paraules en 2 frases', ok: true }, { t: 'Copiar el text literalment sense resumir', ok: false }] },
        { axis: 0, q: '2. Com saps si realment has comprés una definició?', opts: [{ t: 'Si la reconeixes en llegir-la en el llibre', ok: false }, { t: 'Si eres capaç de posar un exemple nou propi', ok: true }] },
        { axis: 1, q: '3. Davant un problema pràctic bloquejant, quin és el primer pas útil?', opts: [{ t: 'Separar les dades conegudes i el que et demanen', ok: true }, { t: 'Buscar directament la solució final sense intentar-ho', ok: false }] },
        { axis: 1, q: '4. Per a transferir un concepte a un cas real convé…', opts: [{ t: 'Provar el procediment en un exemple quotidià distint', ok: true }, { t: 'Memoritzar només l’exemple del llibre', ok: false }] },
        { axis: 2, q: '5. Per què importa usar vocabulari precís en una entrega?', opts: [{ t: 'Evita ambigüitats i demostra domini real de la matèria', ok: true }, { t: 'Només serveix per a fer el text més llarg', ok: false }] },
        { axis: 2, q: '6. Quina és la millor manera de dominar termes tècnics nous?', opts: [{ t: 'Usar-los en context dins una frase pròpia', ok: true }, { t: 'Llegir una llista alfabètica una sola vegada', ok: false }] },
        { axis: 3, q: '7. Una IA et dona una dada exacta amb molta seguretat. Què fas?', opts: [{ t: 'La contraste amb els apunts o una font fiable', ok: true }, { t: 'La done per certa perquè està ben redactada', ok: false }] },
        { axis: 3, q: '8. En un article d’opinió, què distingeix un fet d’una opinió?', opts: [{ t: 'El fet es pot comprovar amb evidències; l’opinió és valorativa', ok: true }, { t: 'El fet sempre apareix en negreta', ok: false }] },
        { axis: 4, q: '9. Quina planificació funciona millor per a estudiar a distància o abans d’un examen?', opts: [{ t: 'Sessions curtes espaiades durant diversos dies', ok: true }, { t: 'Una marató única la nit anterior', ok: false }] },
        { axis: 4, q: '10. Abans d’entregar una tasca, quin hàbit puja més la qualitat?', opts: [{ t: 'Revisar-la amb la rúbrica de criteris del docent', ok: true }, { t: 'Pujar-la de seguida sense rellegir-la', ok: false }] },
      ]
    : [
        { axis: 0, q: '1. Al empezar un tema nuevo, ¿qué estrategia fija mejor la idea central?', opts: [{ t: 'Explicarla con tus propias palabras en 2 frases', ok: true }, { t: 'Copiar el párrafo literalmente sin sintetizar', ok: false }] },
        { axis: 0, q: '2. ¿Cómo sabes si realmente has comprendido una definición?', opts: [{ t: 'Si te suena familiar al releerla en los apuntes', ok: false }, { t: 'Si eres capaz de inventar un ejemplo propio', ok: true }] },
        { axis: 1, q: '3. Ante un problema práctico donde te bloqueas, ¿cuál es el mejor primer paso?', opts: [{ t: 'Separar qué datos tienes y qué te piden exactamente', ok: true }, { t: 'Mirar directamente la solución hecha sin intentarlo', ok: false }] },
        { axis: 1, q: '4. Para aplicar lo aprendido a una situación real conviene…', opts: [{ t: 'Probar el procedimiento en un caso cotidiano distinto', ok: true }, { t: 'Memorizar únicamente el ejemplo del manual', ok: false }] },
        { axis: 2, q: '5. ¿Por qué importa usar vocabulario preciso en una entrega?', opts: [{ t: 'Evita ambigüedades y demuestra dominio real de la materia', ok: true }, { t: 'Solo sirve para alargar la extensión del texto', ok: false }] },
        { axis: 2, q: '6. ¿Cuál es la forma más eficaz de fijar términos técnicos nuevos?', opts: [{ t: 'Utilizarlos en contexto dentro de una frase propia', ok: true }, { t: 'Leer una lista alfabética una sola vez', ok: false }] },
        { axis: 3, q: '7. Una IA te ofrece un dato exacto con mucha seguridad. ¿Qué haces?', opts: [{ t: 'Lo contrasto con los apuntes o una fuente fiable', ok: true }, { t: 'Lo doy por válido porque suena convincente', ok: false }] },
        { axis: 3, q: '8. En un texto argumentativo, ¿qué diferencia un hecho de una opinión?', opts: [{ t: 'El hecho es verificable con pruebas; la opinión es valorativa', ok: true }, { t: 'El hecho siempre aparece al principio del párrafo', ok: false }] },
        { axis: 4, q: '9. ¿Qué planificación funciona mejor al estudiar a distancia o para una prueba?', opts: [{ t: 'Sesiones cortas espaciadas durante varios días', ok: true }, { t: 'Un atracón único la noche antes del examen', ok: false }] },
        { axis: 4, q: '10. Antes de subir una tarea, ¿qué hábito mejora más el resultado final?', opts: [{ t: 'Revisarla con la rúbrica de criterios del docente', ok: true }, { t: 'Entregarla inmediatamente sin releerla', ok: false }] },
      ];

  let qIdx = 0;
  const answers = new Array(QUESTIONS.length).fill(null); // null | true | false
  let copiedMsg = '';

  const getAxisScores = () =>
    AXES.map((_, aIdx) => {
      let correct = 0;
      let total = 0;
      QUESTIONS.forEach((q, i) => {
        if (q.axis === aIdx) {
          total += 1;
          if (answers[i] === true) correct += 1;
        }
      });
      return total ? Math.round((correct / total) * 100) : 0;
    });

  const buildRadarSvg = (scores) => {
    const cx = 190;
    const cy = 138;
    const maxR = 78;
    const n = AXES.length;
    const pt = (idx, ratio) => {
      const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / n;
      return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
    };
    const rings = [0.25, 0.5, 0.75, 1]
      .map((r) => {
        const pts = AXES.map((_, i) => pt(i, r).map((v) => v.toFixed(1)).join(',')).join(' ');
        return `<polygon points="${pts}" fill="none" stroke="#ddd3c5" stroke-width="1" />`;
      })
      .join('');
    const spokes = AXES.map((_, i) => {
      const [x, y] = pt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e3dacd" stroke-width="1" />`;
    }).join('');
    const dataPts = scores
      .map((s, i) => pt(i, Math.max(0.14, s / 100)).map((v) => v.toFixed(1)).join(','))
      .join(' ');
    const dots = scores
      .map((s, i) => {
        const [x, y] = pt(i, Math.max(0.14, s / 100));
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#c8532a" stroke="#ffffff" stroke-width="1.8" />`;
      })
      .join('');
    const labels = AXES.map((ax, i) => {
      const [x, y] = pt(i, i === 0 ? 1.24 : 1.18);
      const anchor = x < cx - 12 ? 'end' : x > cx + 12 ? 'start' : 'middle';
      return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" font-size="11" font-weight="700" fill="#3a332c">${ax.label} (${scores[i]}%)</text>`;
    }).join('');

    return `
      <svg viewBox="0 0 380 272" class="radar-svg" role="img" aria-label="${isVa ? 'Gràfic radar diagnòstic' : 'Gráfico radar diagnóstico'}">
        ${rings}
        ${spokes}
        <polygon points="${dataPts}" fill="hsla(16, 65%, 50%, 0.24)" stroke="#c8532a" stroke-width="2.5" class="radar-poly" />
        ${dots}
        ${labels}
      </svg>
    `;
  };

  const paint = () => {
    const answeredCount = answers.filter((a) => a !== null).length;
    const isDone = answeredCount === QUESTIONS.length;
    const scores = getAxisScores();
    const curQ = QUESTIONS[qIdx];

    const ranked = AXES.map((ax, i) => ({ ...ax, score: scores[i] })).sort((a, b) => a.score - b.score);
    const focus1 = ranked[0];
    const focus2 = ranked[1];
    const strongest = ranked[ranked.length - 1];

    root.innerHTML = `
      <div class="demo-stage">
        <div class="demo-hunt-head">
          <span class="demo-chip">${isVa ? 'Progrés:' : 'Progreso:'} ${answeredCount}/${QUESTIONS.length} ${isVa ? 'preguntes' : 'preguntas'}</span>
          <div class="demo-math-row">
            ${
              !isDone
                ? `<button type="button" class="btn btn-ghost btn-sm" id="rad-sim">⚡ ${isVa ? 'Simular respostes (vista ràpida)' : 'Simular respuestas (vista rápida)'}</button>`
                : ''
            }
            <button type="button" class="btn btn-ghost btn-sm" id="rad-reset">↺ ${isVa ? 'Reiniciar' : 'Reiniciar'}</button>
          </div>
        </div>

        <div class="radar-progress-bar">
          <div class="radar-progress-fill" style="width:${(answeredCount / QUESTIONS.length) * 100}%;"></div>
        </div>

        <div class="radar-layout">
          <div class="radar-chart-card">
            ${buildRadarSvg(scores)}
          </div>

          <div class="radar-panel-card">
            ${
              !isDone
                ? `<span class="demo-chip" style="margin-bottom:0.45rem;display:inline-block;">${isVa ? 'Eix:' : 'Eje:'} ${AXES[curQ.axis].label}</span>
                   <h4 style="margin:0 0 0.7rem;font-size:1rem;">${curQ.q}</h4>
                   <div class="demo-hints-stack">
                     ${curQ.opts
                       .map(
                         (o, i) => `<button type="button" class="demo-reason-btn" data-rad-opt="${i}">${o.t}</button>`
                       )
                       .join('')}
                   </div>
                   <p style="margin:0.7rem 0 0;font-size:0.8rem;color:var(--ink-muted);">
                     ${isVa ? 'Observa com es redibuixa el radar en directe a cada resposta.' : 'Observa cómo se redibuja el radar en directo con cada respuesta.'}
                   </p>`
                : `<h4 style="margin:0 0 0.45rem;color:var(--accent-sage);">✓ ${isVa ? 'Pla d’estudi personalitzat (15 min)' : 'Plan de estudio personalizado (15 min)'}</h4>
                   <p style="margin:0 0 0.65rem;font-size:var(--text-sm);color:var(--ink-secondary);">
                     ${isVa ? 'Sense etiquetes negatives: reforça només el que necessites i amplia on ja destaques.' : 'Sin etiquetas negativas: refuerza justo lo que necesitas y amplía donde ya destacas.'}
                   </p>
                   <div class="demo-hints-stack">
                     <div class="demo-hint-card demo-slot-fb is-weak">
                       <strong>1. ${isVa ? 'Comença per ací (5 min)' : 'Empieza por aquí (5 min)'} · ${focus1.label} (${focus1.score}%):</strong> ${focus1.tip}
                     </div>
                     <div class="demo-hint-card demo-slot-fb is-weak">
                       <strong>2. ${isVa ? 'Practica açò (5 min)' : 'Practica esto (5 min)'} · ${focus2.label} (${focus2.score}%):</strong> ${focus2.tip}
                     </div>
                     <div class="demo-hint-card demo-slot-fb is-best">
                       <strong>3. ${isVa ? 'Repte extra (5 min)' : 'Reto extra (5 min)'} · ${strongest.label} (${strongest.score}%):</strong> ${strongest.stretch}
                     </div>
                   </div>
                   <div class="demo-math-row" style="margin-top:0.75rem;">
                     <button type="button" class="btn btn-sage btn-sm" id="rad-copy">📋 ${isVa ? 'Copiar el meu pla' : 'Copiar mi plan'}</button>
                     ${copiedMsg ? `<span style="font-size:0.82rem;color:var(--accent-sage);font-weight:600;">${copiedMsg}</span>` : ''}
                   </div>`
            }
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-rad-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        const chosen = curQ.opts[Number(b.dataset.radOpt)];
        answers[qIdx] = chosen.ok;
        const nextNull = answers.findIndex((a) => a === null);
        if (nextNull >= 0) qIdx = nextNull;
        paint();
      });
    });

    root.querySelector('#rad-sim')?.addEventListener('click', () => {
      // Realistic mixed profile: strong in Comprensión (100%) & Método (100%), medium in Aplicación (50%), lower in Vocabulario (50%) & Criterio crítico (0%)
      const preset = [true, true, true, false, false, true, false, false, true, true];
      preset.forEach((v, i) => {
        if (answers[i] === null) answers[i] = v;
      });
      copiedMsg = '';
      paint();
    });

    root.querySelector('#rad-reset').addEventListener('click', () => {
      answers.fill(null);
      qIdx = 0;
      copiedMsg = '';
      paint();
    });

    root.querySelector('#rad-copy')?.addEventListener('click', async () => {
      const planText = isVa
        ? `Pla d'estudi personalitzat (15 min)\n1. ${focus1.label} (${focus1.score}%): ${focus1.tip}\n2. ${focus2.label} (${focus2.score}%): ${focus2.tip}\n3. Repte extra · ${strongest.label} (${strongest.score}%): ${strongest.stretch}`
        : `Plan de estudio personalizado (15 min)\n1. ${focus1.label} (${focus1.score}%): ${focus1.tip}\n2. ${focus2.label} (${focus2.score}%): ${focus2.tip}\n3. Reto extra · ${strongest.label} (${strongest.score}%): ${strongest.stretch}`;
      try {
        await navigator.clipboard.writeText(planText);
        copiedMsg = isVa ? '✓ Pla copiat!' : '✓ ¡Plan copiado!';
      } catch {
        copiedMsg = isVa ? '✓ Llest per a copiar' : '✓ Listo para copiar';
      }
      paint();
    });
  };

  paint();
}

