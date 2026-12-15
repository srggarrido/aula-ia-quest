import { normalizeLang } from './i18n.js';

/**
 * Galería de inspiración docente (Castellano / Valencià):
 * 16 ejemplos concretos repartidos por departamentos + 6 demos interactivas en vivo
 * para proyectar delante del claustro y abrir la imaginación antes de crear en Antigravity.
 */

export const SHOWCASE_AREAS = {
  es: [
    { id: 'all', label: 'Todas las áreas (16)' },
    { id: 'ciencias', label: 'Ciencias y Matemáticas' },
    { id: 'lenguas', label: 'Lenguas e Idiomas' },
    { id: 'humanidades', label: 'Humanidades y Sociales' },
    { id: 'fp_econ', label: 'Economía, FP y Tecnología' },
    { id: 'transversal', label: 'DUA, Tutoría y Evaluación' },
  ],
  va: [
    { id: 'all', label: 'Totes les àrees (16)' },
    { id: 'ciencias', label: 'Ciències i Matemàtiques' },
    { id: 'lenguas', label: 'Llengües i Idiomes' },
    { id: 'humanidades', label: 'Humanitats i Socials' },
    { id: 'fp_econ', label: 'Economia, FP i Tecnologia' },
    { id: 'transversal', label: 'DUA, Tutoria i Avaluació' },
  ],
};

export const SHOWCASE_EXAMPLES = [
  {
    id: 'ex_simulador_ph',
    area: 'ciencias',
    demoId: 'simulador_ph',
    icon: '🧪',
    es: {
      dept: 'Física, Química y Biología',
      modality: 'Distancia y Ordinaria',
      title: 'Simulador visual de laboratorio con deslizadores',
      desc: 'Permite manipular variables en directo (pH, voltaje de un circuito, ósmosis o genética) y ver cómo reacciona el fenómeno al instante sin equipamiento costoso.',
      classroomUse: 'Ideal para proyectar en clase o que el alumnado a distancia experimente desde casa.',
      prompt: `Crea en Google Antigravity un simulador educativo interactivo en un solo archivo HTML (sin cuentas ni servidor) sobre [FENÓMENO: ej. escala de pH / ley de Ohm / ósmosis celular].
Incluye:
1. Un deslizador o controles interactivos que cambien una visualización en tiempo real (colores, valores o diagrama).
2. Ejemplos cotidianos asociados a cada rango de valores y una explicación breve y clara.
3. Un mini-reto de 3 preguntas rápidas basadas en lo que acaban de probar con el simulador.
Diseño limpio, cálido y legible en ordenador y móvil.`,
    },
    va: {
      dept: 'Física, Química i Biologia',
      modality: 'Distància i Ordinària',
      title: 'Simulador visual de laboratori amb lliscadors',
      desc: 'Permet manipular variables en directe (pH, voltatge d’un circuit, osmosi o genètica) i vore com reacciona el fenomen a l’instant sense equipament costós.',
      classroomUse: "Ideal per a projectar a classe o perquè l'alumnat a distància experimente des de casa.",
      prompt: `Crea en Google Antigravity un simulador educatiu interactiu en un sol arxiu HTML (sense comptes ni servidor) sobre [FENOMEN: ex. escala de pH / llei d'Ohm / osmosi cel·lular].
Inclou:
1. Un lliscador o controls interactius que canvien una visualització en temps real (colors, valors o diagrama).
2. Exemples quotidians associats a cada rang de valors i una explicació breu i clara.
3. Un minirepte de 3 preguntes ràpides basades en el que acaben de provar amb el simulador.
Disseny net, càlid i llegible en ordinador i mòbil.`,
    },
  },
  {
    id: 'ex_entrenador_pistas',
    area: 'ciencias',
    demoId: 'entrenador_pistas',
    icon: '📐',
    es: {
      dept: 'Matemáticas y Física',
      modality: 'Ideal adultos a distancia',
      title: 'Entrenador de problemas con pistas graduadas',
      desc: 'En lugar de soltar la solución de golpe, el alumnado desbloquea Pista 1 (planteamiento), Pista 2 (operación) y Pista 3 (comprobación), y puede generar ejercicios nuevos infinitos.',
      classroomUse: 'Reduce bloqueos estudiando solo en casa y evita que dependan de pedir la solución hecha.',
      prompt: `Crea en Google Antigravity un entrenador interactivo de problemas (un solo archivo HTML) sobre [TEMA: ej. porcentajes y descuentos / ecuaciones de 1.er grado / estequiometría].
Incluye:
1. Un botón «Nuevo problema» que cambie los datos numéricos automáticamente para practicar tantas veces como quieran.
2. Tres botones progresivos de ayuda: «Pista 1: Qué datos tengo», «Pista 2: Planteamiento» y «Pista 3: Solución explicada».
3. Una casilla para introducir la respuesta con corrección inmediata y mensaje de ánimo.
Estilo limpio y muy legible en móvil.`,
    },
    va: {
      dept: 'Matemàtiques i Física',
      modality: 'Ideal adults a distància',
      title: 'Entrenador de problemes amb pistes graduades',
      desc: 'En compte de soltar la solució de colp, l’alumnat desbloqueja Pista 1 (plantejament), Pista 2 (operació) i Pista 3 (comprovació), i pot generar exercicis nous infinits.',
      classroomUse: "Redueix bloquejos estudiant sol a casa i evita que depenguen de demanar la solució feta.",
      prompt: `Crea en Google Antigravity un entrenador interactiu de problemes (un sol arxiu HTML) sobre [TEMA: ex. percentatges i descomptes / equacions de 1r grau / estequiometria].
Inclou:
1. Un botó «Nou problema» que canvie les dades numèriques automàticament per a practicar tantes vegades com vulguen.
2. Tres botons progressius d'ajuda: «Pista 1: Quines dades tinc», «Pista 2: Plantejament» i «Pista 3: Solució explicada».
3. Una casella per a introduir la resposta amb correcció immediata i missatge d'ànim.
Estil net i molt llegible en mòbil.`,
    },
  },
  {
    id: 'ex_linea_tiempo',
    area: 'humanidades',
    demoId: 'linea_tiempo',
    icon: '🧭',
    es: {
      dept: 'Geografía e Historia',
      modality: 'Distancia y Ordinaria',
      title: 'Línea del tiempo interactiva con causas y consecuencias',
      desc: 'Hitos clicables donde cada fecha despliega contexto, causa, consecuencia, una breve fuente histórica y una pregunta rápida de conexión.',
      classroomUse: 'Transforma un tema denso de fechas en un recorrido visual explorable a su propio ritmo.',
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
      desc: 'Fites clicables on cada data desplega context, causa, conseqüència, una breu font històrica i una pregunta ràpida de connexió.',
      classroomUse: 'Transforma un tema dens de dates en un recorregut visual explorable al seu propi ritme.',
      prompt: `Crea en Google Antigravity una línia del temps interactiva (un sol arxiu HTML) sobre [ETAPA HISTÒRICA O PROCÉS].
Inclou:
1. Entre 5 i 6 fites clicables ordenades cronològicament amb barra visual neta.
2. En fer clic en cada fita: data, què va passar en 3 línies, 1 causa clau, 1 conseqüència i una cita o dada curiosa.
3. Al final, una activitat ràpida d'ordenar o relacionar 3 fets clau amb feedback immediat.`,
    },
  },
  {
    id: 'ex_caza_errores',
    area: 'lenguas',
    demoId: 'caza_errores',
    icon: '🔍',
    es: {
      dept: 'Todas las materias · Pensamiento crítico',
      modality: 'Distancia y Ordinaria',
      title: '«Caza los 3 errores» interactivo',
      desc: 'Presenta un texto, comentario o resolución aparentemente impecable donde el alumnado debe detectar y clicar 3 errores conceptuales sutiles escondidos.',
      classroomUse: 'Entrena lectura crítica y demuestra en clase por qué nunca debemos fiarnos a ciegas de la IA.',
      prompt: `Crea en Google Antigravity una actividad interactiva de «Caza los 3 errores» (un solo archivo HTML) sobre [TEMA DE TU MATERIA].
Incluye:
1. Un texto breve (o resolución de un problema) dividido en fragmentos clicables donde exactamente 3 contienen errores sutiles y realistas.
2. Cuando el alumnado hace clic en un error real, se resalta en verde y aparece la explicación de por qué estaba mal y cuál es la versión correcta.
3. Si clica una frase correcta, recibe una pista breve sin penalizar.
4. Contador de progreso (0/3 → 3/3) y resumen final de repaso.`,
    },
    va: {
      dept: 'Totes les matèries · Pensament crític',
      modality: 'Distància i Ordinària',
      title: '«Caça els 3 errors» interactiu',
      desc: "Presenta un text, comentari o resolució aparentment impecable on l'alumnat ha de detectar i clicar 3 errors conceptuals subtils amagats.",
      classroomUse: "Entrena lectura crítica i demostra a classe per què mai hem de fiar-nos a cegues de la IA.",
      prompt: `Crea en Google Antigravity una activitat interactiva de «Caça els 3 errors» (un sol arxiu HTML) sobre [TEMA DE LA TEUA MATÈRIA].
Inclou:
1. Un text breu (o resolució d'un problema) dividit en fragments clicables on exactament 3 contenen errors subtils i realistes.
2. Quan l'alumnat fa clic en un error real, es ressalta en verd i apareix l'explicació de per què estava malament i quina és la versió correcta.
3. Si clica una frase correcta, rep una pista breu sense penalitzar.
4. Comptador de progrés (0/3 → 3/3) i resum final de repàs.`,
    },
  },
  {
    id: 'ex_flashcards',
    area: 'lenguas',
    demoId: 'flashcards',
    icon: '🗂️',
    es: {
      dept: 'Idiomas, Lengua y Vocabulario técnico',
      modality: 'Distancia y Ordinaria',
      title: 'Tarjetas giratorias (Flashcards) con audio y repaso',
      desc: 'Baraja interactiva que gira al tocar, lee en voz alta usando el sintetizador del navegador y separa las tarjetas en «Dominada» o «Repasar otra vez».',
      classroomUse: 'Perfecta para vocabulario, verbos, fórmulas, términos médicos/técnicos o autores.',
      prompt: `Crea en Google Antigravity una app ligera de tarjetas giratorias (flashcards) en un solo archivo HTML sobre [TEMA O VOCABULARIO].
Incluye:
1. 10 tarjetas con término/pregunta en el anverso y definición clara + ejemplo real en el reverso.
2. Botón de audio opcional (usando Web Speech API del navegador) para escuchar la pronunciación.
3. Botones «Ya me la sé» y «Repetir luego» para repasar al final solo las pendientes.
Diseño limpio y táctil para estudiar desde el móvil.`,
    },
    va: {
      dept: 'Idiomes, Llengua i Vocabulari tècnic',
      modality: 'Distància i Ordinària',
      title: 'Targetes giratòries (Flashcards) amb àudio i repàs',
      desc: 'Baralla interactiva que gira en tocar, llig en veu alta usant el sintetitzador del navegador i separa les targetes en «Dominada» o «Repassar una altra vegada».',
      classroomUse: 'Perfecta per a vocabulari, verbs, fórmules, termes mèdics/tècnics o autors.',
      prompt: `Crea en Google Antigravity una app lleugera de targetes giratòries (flashcards) en un sol arxiu HTML sobre [TEMA O VOCABULARI].
Inclou:
1. 10 targetes amb terme/pregunta a l'anvers i definició clara + exemple real al revers.
2. Botó d'àudio opcional (usant Web Speech API del navegador) per a escoltar la pronunciació.
3. Botons «Ja me la sé» i «Repetir després» per a repassar al final només les pendents.
Disseny net i tàctil per a estudiar des del mòbil.`,
    },
  },
  {
    id: 'ex_rubrica_viva',
    area: 'transversal',
    demoId: 'rubrica_viva',
    icon: '✅',
    es: {
      dept: 'Evaluación · Todas las materias',
      modality: 'Ideal adultos a distancia',
      title: 'Rúbrica interactiva «Antes de entregar»',
      desc: 'El alumnado marca en qué nivel cree que está su borrador en cada criterio y la página le devuelve al instante qué detalle concreto mejorar antes de subir la tarea.',
      classroomUse: 'Multiplica la calidad de las entregas y ahorra decenas de correos de dudas antes de la fecha límite.',
      prompt: `Crea en Google Antigravity una rúbrica interactiva de autoevaluación «Antes de entregar» (un solo archivo HTML) para la tarea [NOMBRE DE LA TAREA].
Incluye:
1. 4 criterios observables con 4 niveles clicables cada uno (En inicio, En proceso, Logrado, Destacado).
2. Al marcar su nivel en cada criterio, muestra un indicador visual de preparación y 1 consejo concreto para subir al siguiente nivel.
3. Botón para copiar un breve resumen de autoevaluación (sin recoger datos personales ni notas oficiales).`,
    },
    va: {
      dept: 'Avaluació · Totes les matèries',
      modality: 'Ideal adults a distància',
      title: "Rúbrica interactiva «Abans d'entregar»",
      desc: "L'alumnat marca en quin nivell creu que està el seu esborrany en cada criteri i la pàgina li retorna a l'instant quin detall concret millorar abans de pujar la tasca.",
      classroomUse: 'Multiplica la qualitat de les entregues i estalvia desenes de correus de dubtes abans de la data límit.',
      prompt: `Crea en Google Antigravity una rúbrica interactiva d'autoavaluació «Abans d'entregar» (un sol arxiu HTML) per a la tasca [NOM DE LA TASCA].
Inclou:
1. 4 criteris observables amb 4 nivells clicables cadascun (En inici, En procés, Assolit, Destacat).
2. En marcar el seu nivell en cada criteri, mostra un indicador visual de preparació i 1 consell concret per a pujar al nivell següent.
3. Botó per a copiar un breu resum d'autoavaluació (sense recollir dades personals ni notes oficials).`,
    },
  },
  {
    id: 'ex_generador_infinito',
    area: 'ciencias',
    icon: '♾️',
    es: {
      dept: 'Matemáticas, Química y Sintaxis',
      modality: 'Distancia y Ordinaria',
      title: 'Generador infinito de ejercicios con paso a paso',
      desc: 'Crea ejercicios distintos cada vez que el estudiante pulsa «Otro ejercicio» (fracciones, ajuste de reacciones, derivadas o análisis) con corrección automática y desarrollo.',
      classroomUse: 'Fin a preparar 5 fichas distintas para practicar lo mismo o para recuperaciones.',
      prompt: `Crea en Google Antigravity un generador interactivo de ejercicios (un solo archivo HTML) sobre [TIPO DE EJERCICIO: ej. operaciones con fracciones / ecuaciones / formulación inorgánica].
Incluye selector de dificultad (Básico / Intermedio / Reto), botón «Generar nuevo ejercicio», campo de respuesta con comprobación inmediata y despliegue del procedimiento paso a paso.`,
    },
    va: {
      dept: 'Matemàtiques, Química i Sintaxi',
      modality: 'Distància i Ordinària',
      title: 'Generador infinit d’exercicis amb pas a pas',
      desc: 'Crea exercicis distints cada vegada que l’estudiant polsa «Un altre exercici» (fraccions, ajust de reaccions, derivades o anàlisi) amb correcció automàtica i desenvolupament.',
      classroomUse: 'Fi a preparar 5 fitxes distintes per a practicar el mateix o per a recuperacions.',
      prompt: `Crea en Google Antigravity un generador interactiu d'exercicis (un sol arxiu HTML) sobre [TIPUS D'EXERCICI: ex. operacions amb fraccions / equacions / formulació inorgànica].
Inclou selector de dificultat (Bàsic / Intermedi / Repte), botó «Generar nou exercici», camp de resposta amb comprovació immediata i desplegament del procediment pas a pas.`,
    },
  },
  {
    id: 'ex_esquema_clicable',
    area: 'ciencias',
    icon: '🗺️',
    es: {
      dept: 'Biología, Geografía y Ed. Física',
      modality: 'Distancia y Ordinaria',
      title: 'Esquema visual o mapa mudo interactivo',
      desc: 'Un diagrama limpio en SVG (la célula, el sistema circulatorio, relieve o mapa político) con modo «Explorar» (clicas y lees la función) y modo «Ponte a prueba».',
      classroomUse: 'Sustituye la fotocopia en blanco y negro por un recurso táctil con autoevaluación inmediata.',
      prompt: `Crea en Google Antigravity un diagrama interactivo en SVG (un solo archivo HTML) sobre [TEMA: ej. partes de la célula eucariota / ríos de España / músculos principales].
Incluye 2 modos: «Modo Explorar» (al clicar cada zona muestra nombre y función) y «Modo Prueba» (pide localizar cada elemento en el dibujo con contador de aciertos).`,
    },
    va: {
      dept: 'Biologia, Geografia i Ed. Física',
      modality: 'Distància i Ordinària',
      title: 'Esquema visual o mapa mut interactiu',
      desc: 'Un diagrama net en SVG (la cèl·lula, el sistema circulatori, relleu o mapa polític) amb mode «Explorar» (cliques i lliges la funció) i mode «Posa’t a prova».',
      classroomUse: 'Substitueix la fotocòpia en blanc i negre per un recurs tàctil amb autoavaluació immediata.',
      prompt: `Crea en Google Antigravity un diagrama interactiu en SVG (un sol arxiu HTML) sobre [TEMA: ex. parts de la cèl·lula eucariota / rius / músculs principals].
Inclou 2 modes: «Mode Explorar» (en clicar cada zona mostra nom i funció) i «Mode Prova» (demana localitzar cada element al dibuix amb comptador d'encerts).`,
    },
  },
  {
    id: 'ex_comentarios_colores',
    area: 'lenguas',
    icon: '🖍️',
    es: {
      dept: 'Lengua, Valencià y Literatura',
      modality: 'Distancia y Ordinaria',
      title: 'Analizador visual de textos por colores',
      desc: 'Muestra un texto modelo donde el alumnado activa o desactiva capas de color (tesis, argumentos, conectores, figuras retóricas) para ver cómo está construido un buen comentario.',
      classroomUse: 'Hace visible la estructura invisible de un texto argumentativo o literario.',
      prompt: `Crea en Google Antigravity un analizador visual de texto modelo (un solo archivo HTML) sobre [TIPO DE TEXTO: ej. texto argumentativo / poema / artículo periodístico].
Incluye botones interruptor para resaltar con colores distintos cada elemento (tesis, argumentos, conectores, conclusión) con una nota breve explicativa al clicar cada fragmento, y 3 preguntas finales de comprensión.`,
    },
    va: {
      dept: 'Llengua, Valencià i Literatura',
      modality: 'Distància i Ordinària',
      title: 'Analitzador visual de textos per colors',
      desc: "Mostra un text model on l'alumnat activa o desactiva capes de color (tesi, arguments, connectors, figures retòriques) per a vore com està construït un bon comentari.",
      classroomUse: "Fa visible l'estructura invisible d'un text argumentatiu o literari.",
      prompt: `Crea en Google Antigravity un analitzador visual de text model (un sol arxiu HTML) sobre [TIPUS DE TEXT: ex. text argumentatiu / poema / article periodístic].
Inclou botons interruptor per a ressaltar amb colors distints cada element (tesi, arguments, connectors, conclusió) amb una nota breu explicativa en clicar cada fragment, i 3 preguntes finals de comprensió.`,
    },
  },
  {
    id: 'ex_simulador_entrevista',
    area: 'lenguas',
    icon: '💬',
    es: {
      dept: 'Idiomas, FOL y Orientación',
      modality: 'Ideal adultos y FP',
      title: 'Simulador de conversación o entrevista laboral',
      desc: 'Diálogo interactivo paso a paso (una entrevista de trabajo, una reclamación formal o una situación en otro idioma) donde cada respuesta elegida recibe feedback de tono y registro.',
      classroomUse: 'Quita el miedo escénico practicando situaciones reales en un entorno seguro.',
      prompt: `Crea en Google Antigravity un simulador interactivo de diálogo en 5 turnos (un solo archivo HTML) para practicar [SITUACIÓN: ej. entrevista de trabajo / atención al cliente / diálogo en otro idioma].
En cada turno muestra 3 respuestas posibles (una adecuada, una demasiado informal y una mejorable), explica por qué funciona o falla cada registro y ofrece un resumen final de consejos.`,
    },
    va: {
      dept: 'Idiomes, FOL i Orientació',
      modality: 'Ideal adults i FP',
      title: "Simulador de conversa o entrevista laboral",
      desc: "Diàleg interactiu pas a pas (una entrevista de treball, una reclamació formal o una situació en un altre idioma) on cada resposta triada rep feedback de to i registre.",
      classroomUse: 'Lleva la por escènica practicant situacions reals en un entorn segur.',
      prompt: `Crea en Google Antigravity un simulador interactiu de diàleg en 5 torns (un sol arxiu HTML) per a practicar [SITUACIÓ: ex. entrevista de treball / atenció al client / diàleg en un altre idioma].
En cada torn mostra 3 respostes possibles (una adequada, una massa informal i una millorable), explica per què funciona o falla cada registre i ofereix un resum final de consells.`,
    },
  },
  {
    id: 'ex_dilemas_aventura',
    area: 'humanidades',
    icon: '⚖️',
    es: {
      dept: 'Filosofía, Ética y Ciencias Sociales',
      modality: 'Ordinaria y Distancia',
      title: '«Elige tu propia aventura» de dilemas y casos',
      desc: 'Historia ramificada de 4 decisiones donde el alumnado asume un rol (ciudadano, juez, científico, empresario) y comprueba las consecuencias éticas o históricas de cada elección.',
      classroomUse: 'Dispara el debate en clase y conecta la teoría abstracta con decisiones reales.',
      prompt: `Crea en Google Antigravity una actividad interactiva tipo «Elige tu propia aventura» (un solo archivo HTML) con 4 escenas y decisiones sobre [DILEMA O CASO HISTÓRICO/ÉTICO].
Cada elección muestra sus consecuencias inmediatas y la postura filosófica o histórica con la que conecta, terminando con una ficha breve de reflexión personal.`,
    },
    va: {
      dept: 'Filosofia, Ètica i Ciències Socials',
      modality: 'Ordinària i Distància',
      title: '«Tria la teua aventura» de dilemes i casos',
      desc: "Història ramificada de 4 decisions on l'alumnat assumeix un rol (ciutadà, jutge, científic, empresari) i comprova les conseqüències ètiques o històriques de cada elecció.",
      classroomUse: 'Dispara el debat a classe i connecta la teoria abstracta amb decisions reals.',
      prompt: `Crea en Google Antigravity una activitat interactiva tipus «Tria la teua aventura» (un sol arxiu HTML) amb 4 escenes i decisions sobre [DILEMA O CAS HISTÒRIC/ÈTIC].
Cada elecció mostra les seues conseqüències immediates i la postura filosòfica o històrica amb què connecta, acabant amb una fitxa breu de reflexió personal.`,
    },
  },
  {
    id: 'ex_comparador_corrientes',
    area: 'humanidades',
    icon: '🏛️',
    es: {
      dept: 'Historia, Arte y Filosofía',
      modality: 'Distancia y Ordinaria',
      title: 'Comparador interactivo de autores, estilos o fuentes',
      desc: 'El estudiante elige dos autores, movimientos artísticos o épocas en dos desplegables y ve automáticamente sus similitudes, diferencias clave y un minirreto de clasificación.',
      classroomUse: 'Ideal para preparar comparaciones de Bachillerato, pruebas de acceso o síntesis de unidad.',
      prompt: `Crea en Google Antigravity un comparador interactivo (un solo archivo HTML) de 4 a 6 [AUTORES / ESTILOS ARTÍSTICOS / CORRIENTES].
Permite seleccionar dos a la vez para ver lado a lado contexto, idea central, diferencias clave y obras representativas, más un minijuego de «¿A cuál pertenece esta afirmación?».`,
    },
    va: {
      dept: 'Història, Art i Filosofia',
      modality: 'Distància i Ordinària',
      title: "Comparador interactiu d'autors, estils o fonts",
      desc: "L'estudiant tria dos autors, moviments artístics o èpoques en dos desplegables i veu automàticament similituds, diferències clau i un minirepte de classificació.",
      classroomUse: "Ideal per a preparar comparacions de Batxillerat, proves d'accés o síntesi d'unitat.",
      prompt: `Crea en Google Antigravity un comparador interactiu (un sol arxiu HTML) de 4 a 6 [AUTORS / ESTILS ARTÍSTICS / CORRENTS].
Permet seleccionar-ne dos alhora per a vore costat a costat context, idea central, diferències clau i obres representatives, més un minijoc de «A quin pertany aquesta afirmació?».`,
    },
  },
  {
    id: 'ex_calculadora_vida',
    area: 'fp_econ',
    icon: '💶',
    es: {
      dept: 'Economía, FOL y Matemáticas aplicadas',
      modality: 'Ideal adultos a distancia',
      title: 'Simulador de vida real: nómina, factura o presupuesto',
      desc: 'Una calculadora visual interactiva donde tocan retenciones, gastos fijos, consumo eléctrico o tipos de interés y ven al momento el gráfico y el impacto real.',
      classroomUse: 'Conecta al instante con los intereses del alumnado adulto y hace tangible cualquier fórmula.',
      prompt: `Crea en Google Antigravity una calculadora visual educativa (un solo archivo HTML) para entender [TEMA: ej. una nómina paso a paso / presupuesto mensual 50-30-20 / interés compuesto / factura eléctrica].
Incluye controles deslizantes, gráfico visual sencillo sin librerías externas, explicaciones emergentes de cada concepto y 2 casos prácticos guiados.`,
    },
    va: {
      dept: 'Economia, FOL i Matemàtiques aplicades',
      modality: 'Ideal adults a distància',
      title: 'Simulador de vida real: nòmina, factura o pressupost',
      desc: "Una calculadora visual interactiva on toquen retencions, despeses fixes, consum elèctric o tipus d'interés i veuen al moment el gràfic i l'impacte real.",
      classroomUse: "Connecta a l'instant amb els interessos de l'alumnat adult i fa tangible qualsevol fórmula.",
      prompt: `Crea en Google Antigravity una calculadora visual educativa (un sol arxiu HTML) per a entendre [TEMA: ex. una nòmina pas a pas / pressupost mensual 50-30-20 / interés compost / factura elèctrica].
Inclou controls lliscants, gràfic visual senzill sense llibreries externes, explicacions emergents de cada concepte i 2 casos pràctics guiats.`,
    },
  },
  {
    id: 'ex_protocolo_fp',
    area: 'fp_econ',
    icon: '🛠️',
    es: {
      dept: 'FP, Tecnología e Informática',
      modality: 'FP y Ordinaria',
      title: 'Simulador de diagnóstico de averías o protocolo',
      desc: 'Plantea un fallo realista (red que no conecta, circuito que no enciende, incidencia sanitaria o de oficina) donde el estudiante decide qué comprobar primero y en qué orden.',
      classroomUse: 'Entrena procedimientos de taller antes de tocar equipos reales o en modalidad semipresencial.',
      prompt: `Crea en Google Antigravity un simulador paso a paso de diagnóstico o protocolo (un solo archivo HTML) sobre [CASO TÉCNICO O PROTOCOLO DE TU MÓDULO].
Presenta los síntomas iniciales, 4 pasos de comprobación con decisiones, alertas de seguridad si eligen un paso riesgoso y un informe final con el orden óptimo explicado.`,
    },
    va: {
      dept: 'FP, Tecnologia i Informàtica',
      modality: 'FP i Ordinària',
      title: "Simulador de diagnòstic d'avaries o protocol",
      desc: "Planteja una fallada realista (xarxa que no connecta, circuit que no s'encén, incidència sanitària o d'oficina) on l'estudiant decideix què comprovar primer i en quin orde.",
      classroomUse: 'Entrena procediments de taller abans de tocar equips reals o en modalitat semipresencial.',
      prompt: `Crea en Google Antigravity un simulador pas a pas de diagnòstic o protocol (un sol arxiu HTML) sobre [CAS TÈCNIC O PROTOCOL DEL TEU MÒDUL].
Presenta els símptomes inicials, 4 passos de comprovació amb decisions, alertes de seguretat si trien un pas arriscat i un informe final amb l'orde òptim explicat.`,
    },
  },
  {
    id: 'ex_guia_3_ritmos',
    area: 'transversal',
    icon: '🎚️',
    es: {
      dept: 'DUA · Atención a la diversidad',
      modality: 'Ideal adultos a distancia',
      title: 'Un mismo tema en 3 ritmos (Express / Normal / Profundizo)',
      desc: 'Con un solo clic arriba, el alumnado elige leer el tema en lectura fácil (con glosario emergente), en versión estándar o con ampliación y retos extra.',
      classroomUse: 'Atiende distintos niveles previos en un mismo aula virtual sin multiplicar tus archivos.',
      prompt: `Crea en Google Antigravity una guía interactiva de estudio DUA en 3 niveles (un solo archivo HTML) sobre [TEMA DE TU MATERIA].
Añade un selector superior con 3 pestañas: «Lectura fácil (esencial)», «Nivel estándar» y «Quiero profundizar», además de palabras clave clicables con su definición breve y 3 preguntas de autocomprobación.`,
    },
    va: {
      dept: 'DUA · Atenció a la diversitat',
      modality: 'Ideal adults a distància',
      title: 'Un mateix tema en 3 ritmes (Exprés / Normal / Aprofundisc)',
      desc: "Amb un sol clic dalt, l'alumnat tria llegir el tema en lectura fàcil (amb glossari emergent), en versió estàndard o amb ampliació i reptes extra.",
      classroomUse: 'Atén distints nivells previs en una mateixa aula virtual sense multiplicar els teus arxius.',
      prompt: `Crea en Google Antigravity una guia interactiva d'estudi DUA en 3 nivells (un sol arxiu HTML) sobre [TEMA DE LA TEUA MATÈRIA].
Afig un selector superior amb 3 pestanyes: «Lectura fàcil (essencial)», «Nivell estàndard» i «Vull aprofundir», a més de paraules clau clicables amb la seua definició breu i 3 preguntes d'autocomprovació.`,
    },
  },
  {
    id: 'ex_escape_room',
    area: 'transversal',
    icon: '🔐',
    es: {
      dept: 'Gamificación · Todas las materias',
      modality: 'Ideal adolescentes en ordinaria',
      title: 'Mini Escape Room de 4 candados para repasar',
      desc: 'Una narrativa breve con 4 retos rápidos de la unidad: cada acierto revela un dígito del código final para abrir la caja fuerte y superar el repaso.',
      classroomUse: 'Convierte la sesión previa al examen en una dinámica cooperativa súper motivadora.',
      prompt: `Crea en Google Antigravity un mini Escape Room educativo de 4 candados (un solo archivo HTML, sin cuentas) para repasar [TEMA DE TU UNIDAD].
Incluye una breve historia introductoria, 4 pruebas variadas (no solo tipo test) con botón de pista opcional, un candado final que se abre con los 4 dígitos obtenidos y pantalla de celebración.`,
    },
    va: {
      dept: 'Gamificació · Totes les matèries',
      modality: 'Ideal adolescents en ordinària',
      title: 'Mini Escape Room de 4 cadenats per a repassar',
      desc: "Una narrativa breu amb 4 reptes ràpids de la unitat: cada encert revela un dígit del codi final per a obrir la caixa forta i superar el repàs.",
      classroomUse: 'Converteix la sessió prèvia a l’examen en una dinàmica cooperativa supermotivadora.',
      prompt: `Crea en Google Antigravity un mini Escape Room educatiu de 4 cadenats (un sol arxiu HTML, sense comptes) per a repassar [TEMA DE LA TEUA UNITAT].
Inclou una breu història introductòria, 4 proves variades (no només tipus test) amb botó de pista opcional, un cadenat final que s'obri amb els 4 dígits obtinguts i pantalla de celebració.`,
    },
  },
];

/* ==========================================================================
   6 LIVE INTERACTIVE DEMOS (mounted directly inside #demo-modal-body)
   ========================================================================== */

export function renderLiveDemo(demoId, containerEl, lang = 'es') {
  const isVa = normalizeLang(lang) === 'va';
  containerEl.innerHTML = '';

  if (demoId === 'simulador_ph') {
    renderPhSimulator(containerEl, isVa);
    return;
  }
  if (demoId === 'entrenador_pistas') {
    renderMathHintTrainer(containerEl, isVa);
    return;
  }
  if (demoId === 'linea_tiempo') {
    renderTimelineDemo(containerEl, isVa);
    return;
  }
  if (demoId === 'caza_errores') {
    renderErrorHuntDemo(containerEl, isVa);
    return;
  }
  if (demoId === 'flashcards') {
    renderFlashcardsDemo(containerEl, isVa);
    return;
  }
  if (demoId === 'rubrica_viva') {
    renderLiveRubricDemo(containerEl, isVa);
  }
}

/* ---------- Demo 1: Interactive pH Simulator ---------- */
function renderPhSimulator(root, isVa) {
  const PH_SCALE = [
    { ph: 1, color: '#d93829', es: ['Ácido muy fuerte', 'Ácido de batería / jugo gástrico', 'Alta concentración de iones H⁺. Corrosivo en laboratorio.'], va: ['Àcid molt fort', 'Àcid de bateria / suc gàstric', 'Alta concentració d’ions H⁺. Corrosiu al laboratori.'] },
    { ph: 2, color: '#e55427', es: ['Ácido fuerte', 'Zumo de limón o vinagre', 'Sabor ácido característico; reacciona con el bicarbonato liberando CO₂.'], va: ['Àcid fort', 'Suc de llima o vinagre', 'Sabor àcid característic; reacciona amb el bicarbonat alliberant CO₂.'] },
    { ph: 4, color: '#ef8a24', es: ['Ácido moderado', 'Tomate / café solo', 'Acidez cotidiana segura para consumo pero capaz de desgastar el esmalte dental.'], va: ['Àcid moderat', 'Tomaca / café sol', 'Acidesa quotidiana segura per al consum però capaç de desgastar l’esmalt dental.'] },
    { ph: 6, color: '#c4b828', es: ['Ligeramente ácido', 'Leche / agua de lluvia', 'Muy cerca de la neutralidad; el agua de lluvia disuelve algo de CO₂ atmosférico.'], va: ['Lleugerament àcid', 'Llet / aigua de pluja', 'Molt prop de la neutralitat; l’aigua de pluja dissol un poc de CO₂ atmosfèric.'] },
    { ph: 7, color: '#2f855a', es: ['Neutro', 'Agua pura (25 °C)', 'Equilibrio exacto entre iones H⁺ y OH⁻. Punto de referencia central de la escala.'], va: ['Neutre', 'Aigua pura (25 °C)', 'Equilibri exacte entre ions H⁺ i OH⁻. Punt de referència central de l’escala.'] },
    { ph: 8, color: '#2b7a78', es: ['Ligeramente básico', 'Agua de mar / bicarbonato', 'Neutraliza suavemente los ácidos (por eso se usa como antiácido casero).'], va: ['Lleugerament bàsic', 'Aigua de mar / bicarbonat', 'Neutralitza suaument els àcids (per això s’usa com a antiàcid casolà).'] },
    { ph: 10, color: '#2b6cb0', es: ['Base moderada', 'Jabón de manos / leche de magnesia', 'Tacto jabonoso al disolver grasas; pH habitual en productos de higiene.'], va: ['Base moderada', 'Sabó de mans / llet de magnèsia', 'Tacte sabonós en dissoldre greixos; pH habitual en productes d’higiene.'] },
    { ph: 12, color: '#553c9a', es: ['Base fuerte', 'Amoníaco doméstico / lejía diluida', 'Alto poder desengrasante y desinfectante; requiere guantes y ventilación.'], va: ['Base forta', 'Amoníac domèstic / lleixiu diluït', 'Alt poder desengreixant i desinfectant; requereix guants i ventilació.'] },
    { ph: 14, color: '#44337a', es: ['Base muy fuerte', 'Sosa cáustica (NaOH)', 'Alcalinidad extrema; altamente corrosiva.'], va: ['Base molt forta', 'Sosa càustica (NaOH)', 'Alcalinitat extrema; altament corrosiva.'] },
  ];

  const getClosest = (val) =>
    PH_SCALE.reduce((prev, curr) => (Math.abs(curr.ph - val) < Math.abs(prev.ph - val) ? curr : prev));

  root.innerHTML = `
    <div class="demo-stage">
      <p class="demo-lead">${
        isVa
          ? 'Mou el lliscador per a vore com canvia el líquid del vas, el tipus de substància i l’exemple quotidià en temps real:'
          : 'Mueve el deslizador para ver cómo cambia el líquido del vaso, el tipo de sustancia y el ejemplo cotidiano en tiempo real:'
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
          <span>${isVa ? '0 · Molt àcid' : '0 · Muy ácido'}</span>
          <strong>pH <span id="demo-ph-num">7</span></strong>
          <span>${isVa ? '14 · Molt bàsic' : '14 · Muy básico'}</span>
        </label>
        <input type="range" id="demo-ph-range" min="1" max="14" step="1" value="7" class="demo-range" />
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
    const val = Number(range.value);
    const info = getClosest(val);
    const [cat, example, note] = isVa ? info.va : info.es;
    liquid.style.background = info.color;
    liquid.style.height = `${38 + val * 3.8}%`;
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

/* ---------- Demo 2: Graduated-Hint Math Trainer ---------- */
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
          ${hints
            .slice(0, hintsShown)
            .map((h) => `<div class="demo-hint-card">${h}</div>`)
            .join('')}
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
      const val = Number(root.querySelector('#demo-math-input').value);
      const fb = root.querySelector('#demo-math-feedback');
      if (!val && val !== 0) return;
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

/* ---------- Demo 3: Clickable Historical Timeline ---------- */
function renderTimelineDemo(root, isVa) {
  const EVENTS = isVa
    ? [
        {
          year: '1769',
          title: 'Màquina de vapor de Watt',
          cause: 'Necessitat d’extraure aigua de les mines i augmentar la força motriu més enllà dels rius.',
          consequence: 'Les fàbriques es traslladen a les ciutats i naix la producció mecanitzada en sèrie.',
          quote: '«El vapor no depén del vent ni del cabal d’un riu: funciona les 24 hores.»',
        },
        {
          year: '1825',
          title: 'Primer ferrocarril públic',
          cause: 'Calia transportar carbó, ferro i mercaderies ràpidament entre zones industrials i ports.',
          consequence: 'Es redueixen temps i costos de viatge, integrant mercats nacionals i canviant la percepció del temps.',
          quote: '«Les distàncies que abans costaven dies ara es recorren en hores.»',
        },
        {
          year: '1848',
          title: 'Expansió del moviment obrer',
          cause: 'Jornades de 14 hores, treball infantil i salaris mínims en barris obrers saturats.',
          consequence: 'Apareixen sindicats, reivindicacions de jornada de 8 hores i les primeres lleis laborals.',
          quote: '«Organitzar-se va ser l’única via per a aconseguir drets laborals bàsics.»',
        },
        {
          year: '1879',
          title: 'Electricitat i Segona Revolució',
          cause: 'Nous descobriments científics aplicats a l’energia elèctrica, el petroli i la química.',
          consequence: 'Il·luminació urbana, telèfon, cadena de muntatge i naixement de la societat de consum.',
          quote: '«La ciència entra definitivament dins de la fàbrica i de les llars.»',
        },
      ]
    : [
        {
          year: '1769',
          title: 'Máquina de vapor de Watt',
          cause: 'Necesidad de extraer agua de las minas y conseguir fuerza motriz sin depender de ríos.',
          consequence: 'Las fábricas se trasladan a las ciudades y nace la producción mecanizada en serie.',
          quote: '«El vapor no depende del viento ni del caudal de un río: funciona las 24 horas.»',
        },
        {
          year: '1825',
          title: 'Primer ferrocarril público',
          cause: 'Hacía falta transportar carbón, hierro y mercancías rápido entre zonas industriales y puertos.',
          consequence: 'Caen los tiempos y costes de viaje, se integran mercados nacionales y cambia la vida cotidiana.',
          quote: '«Las distancias que antes costaban días ahora se recorren en horas.»',
        },
        {
          year: '1848',
          title: 'Auge del movimiento obrero',
          cause: 'Jornadas de 14 horas, trabajo infantil y salarios mínimos en barrios obreros saturados.',
          consequence: 'Nacen sindicatos, la reivindicación de las 8 horas y las primeras leyes laborales.',
          quote: '«Organizarse fue la única vía para conquistar derechos laborales básicos.»',
        },
        {
          year: '1879',
          title: 'Electricidad y Segunda Revolución',
          cause: 'Avances científicos aplicados a la energía eléctrica, el petróleo y la industria química.',
          consequence: 'Alumbrado urbano, teléfono, cadena de montaje y nacimiento de la sociedad de consumo.',
          quote: '«La ciencia entra definitivamente en la fábrica y en los hogares.»',
        },
      ];

  let active = 0;
  const paint = () => {
    const ev = EVENTS[active];
    root.innerHTML = `
      <div class="demo-stage">
        <p class="demo-lead">${
          isVa
            ? 'Fes clic en cada fita de la Revolució Industrial per a explorar causes, conseqüències i connexions:'
            : 'Haz clic en cada hito de la Revolución Industrial para explorar causas, consecuencias y conexiones:'
        }</p>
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

/* ---------- Demo 4: Clickable "Spot the 3 Errors" ---------- */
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

/* ---------- Demo 5: Interactive Flip Flashcards + Audio ---------- */
function renderFlashcardsDemo(root, isVa) {
  const CARDS = isVa
    ? [
        { tag: 'Biologia', front: 'Homeòstasi', back: 'Capacitat d’un organisme per a mantindre estable el seu medi intern (ex.: temperatura corporal a 36,5 °C).', speak: 'Homeòstasi' },
        { tag: 'Economia', front: 'Inflació', back: 'Pujada generalitzada i sostinguda dels preus que fa que amb els mateixos diners es compre menys.', speak: 'Inflació' },
        { tag: 'Literatura', front: 'Metàfora', back: 'Identificació d’un terme real amb un altre d’imaginari per semblança (ex.: «les perles de la seua boca»).', speak: 'Metàfora' },
      ]
    : [
        { tag: 'Biología', front: 'Homeostasis', back: 'Capacidad de un organismo para mantener estable su medio interno (ej.: temperatura corporal a 36,5 °C).', speak: 'Homeostasis' },
        { tag: 'Economía', front: 'Inflación', back: 'Subida generalizada y sostenida de los precios que hace que con el mismo dinero se compre menos.', speak: 'Inflación' },
        { tag: 'Literatura', front: 'Metáfora', back: 'Identificación de un término real con otro imaginario por semejanza (ej.: «las perlas de su boca»).', speak: 'Metáfora' },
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
          <span class="demo-fc-side">${flipped ? (isVa ? 'DEFINICIÓ I EXEMPLE' : 'DEFINICIÓN Y EJEMPLO') : (isVa ? 'CONCEPTE (TOCA PER A GIRAR)' : 'CONCEPTO (TOCA PARA GIRAR)')}</span>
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
          u.lang = isVa ? 'ca-ES' : 'es-ES';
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

/* ---------- Demo 6: Live Interactive "Before Submitting" Rubric ---------- */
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
