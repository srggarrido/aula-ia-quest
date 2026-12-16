import { getModalityConfig } from './state.js';
import { normalizeLang } from './i18n.js';

/**
 * Aula IA Quest — Asistente «Mini-Sergio» virtual estilo Clippy (Castellano / Valencià).
 */

const VALID_MOODS = ['guide', 'idea', 'thinking', 'celebrate'];

const MOOD_LABELS_BY_LANG = {
  es: {
    guide: 'Mini-Sergio',
    idea: 'Mini-Sergio · ¡Idea!',
    thinking: 'Mini-Sergio · Pensando',
    celebrate: 'Mini-Sergio · ¡Genial!',
  },
  va: {
    guide: 'Mini-Sergio',
    idea: 'Mini-Sergio · Idea!',
    thinking: 'Mini-Sergio · Pensant',
    celebrate: 'Mini-Sergio · Genial!',
  },
};

const QUICK_TIPS_BY_LANG = {
  es: [
    {
      mood: 'idea',
      text: 'Truco Antigravity: empieza pidiendo 1 actividad de 5 preguntas con pistas; luego la pules en 2 frases cortas.',
    },
    {
      mood: 'idea',
      text: 'Pide siempre en Antigravity «un solo archivo HTML sin servidor»: así puedes subirlo al aula virtual o abrirlo sin instalar nada.',
    },
    {
      mood: 'idea',
      text: '¿Te gustó una actividad en Antigravity? Dile: «añade un modo lectura fácil y un reto extra para quien termine antes».',
    },
    {
      mood: 'idea',
      text: 'Las tarjetas giratorias (flashcards) con botón «Repetir solo las falladas» funcionan de maravilla en móvil para repasar vocabulario o conceptos.',
    },
    {
      mood: 'thinking',
      text: 'Si un diseño de Antigravity te parece recargado, dile: «quita lo accesorio, sube el tamaño de letra y deja más aire en pantalla».',
    },
    {
      mood: 'guide',
      text: 'Puedes pedir a Antigravity un botón «Imprimir / Guardar PDF» al final de cualquier recurso para tener versión en papel y digital a la vez.',
    },
    {
      mood: 'idea',
      text: 'Enseña el truco socrático al alumnado: pedir «no me des la solución, hazme preguntas guía de una en una hasta que lo saque yo».',
    },
    {
      mood: 'idea',
      text: 'La dinámica «Caza los 3 errores de la IA» entrena el pensamiento crítico al instante y demuestra por qué hay que verificar siempre los datos.',
    },
    {
      mood: 'guide',
      text: 'Pedir 2 líneas de transparencia al final de una tarea («cómo usé la IA o si no la usé») reduce la picaresca mucho más que prohibir.',
    },
    {
      mood: 'thinking',
      text: 'Ojo con los detectores automáticos de IA: cometen muchos falsos positivos, sobre todo con textos formales o de alumnado adulto.',
    },
    {
      mood: 'idea',
      text: 'Para mejorar redacciones sin copia-pega, enseña a pedir: «dame 3 preguntas para mejorar mi borrador sin reescribirlo tú».',
    },
    {
      mood: 'idea',
      text: 'Anima al alumnado a pedir analogías cotidianas: «explícame este tema comparándolo con cocina, deporte o una situación de trabajo».',
    },
    {
      mood: 'idea',
      text: 'Al pedir una rúbrica, prohíbe palabras vagas como «bien», «regular» o «adecuado»: exige siempre conductas concretas y observables.',
    },
    {
      mood: 'guide',
      text: 'En formación a distancia, acompañar la rúbrica con una lista «Antes de entregar» de 5 puntos recorta a la mitad los correos de dudas.',
    },
    {
      mood: 'idea',
      text: 'Pide que los 4 criterios de tu rúbrica incluyan porcentajes que sumen 100 % para encajarla directamente en tu programación.',
    },
    {
      mood: 'celebrate',
      text: 'Crea un banco de 9 frases de feedback (logro concreto + siguiente paso alcanzable) y ahorrarás muchísimo tiempo corrigiendo en el aula virtual.',
    },
    {
      mood: 'idea',
      text: 'Para adolescentes en ordinaria, pide una versión simplificada de tu rúbrica en 3 niveles para hacer coevaluación rápida en parejas.',
    },
    {
      mood: 'guide',
      text: 'Línea roja evaluadora: la IA redacta la rúbrica y ejemplos de feedback, pero la calificación final es siempre decisión humana.',
    },
    {
      mood: 'thinking',
      text: 'Prueba el interruptor de arriba entre «A distancia · Adultos» y «Ordinaria · Adolescentes» para ver cómo cambian todos los prompts al vuelo.',
    },
    {
      mood: 'guide',
      text: 'Para alumnado adulto que estudia de noche desde el móvil, pide materiales en bloques cortos autocontenidos con solución comentada.',
    },
    {
      mood: 'idea',
      text: 'Si la IA te suelta una parrafada larga o demasiado teórica, respóndele en 6 palabras: «resúmelo en una tabla de 5 filas».',
    },
    {
      mood: 'guide',
      text: 'Regla de oro RGPD: describe siempre la necesidad educativa («apoyo lector»), jamás nombres reales, notas ni informes médicos.',
    },
    {
      mood: 'guide',
      text: '¿Cambias del ordenador del centro al de casa? En «Guías y progreso» puedes exportar tu avance en .json e importarlo sin crear cuentas.',
    },
    {
      mood: 'celebrate',
      text: '¡Truco de Mini-Sergio! Si en algún momento te tapo un botón, agárrame con el ratón o el dedo y arrástrame a cualquier esquina.',
    },
  ],
  va: [
    {
      mood: 'idea',
      text: 'Truc Antigravity: comença demanant 1 activitat de 5 preguntes amb pistes; després la poleixes en 2 frases curtes.',
    },
    {
      mood: 'idea',
      text: "Demana sempre en Antigravity «un sol arxiu HTML sense servidor»: així pots pujar-lo a l'aula virtual o obrir-lo sense instal·lar res.",
    },
    {
      mood: 'idea',
      text: "T'ha agradat una activitat en Antigravity? Digues-li: «afig un mode lectura fàcil i un repte extra per a qui acabe abans».",
    },
    {
      mood: 'idea',
      text: 'Les targetes giratòries (flashcards) amb botó «Repetir només les fallades» funcionen de meravella en mòbil per a repassar vocabulari o conceptes.',
    },
    {
      mood: 'thinking',
      text: 'Si un disseny d’Antigravity et sembla recarregat, digues-li: «lleva l’accessori, puja la mida de lletra i deixa més aire en pantalla».',
    },
    {
      mood: 'guide',
      text: 'Pots demanar a Antigravity un botó «Imprimir / Guardar PDF» al final de qualsevol recurs per a tindre versió en paper i digital alhora.',
    },
    {
      mood: 'idea',
      text: "Ensenya el truc socràtic a l'alumnat: demanar «no em dones la solució, fes-me preguntes guia d'una en una fins que ho traga jo».",
    },
    {
      mood: 'idea',
      text: "La dinàmica «Caça els 3 errors de la IA» entrena el pensament crític a l'instant i demostra per què cal verificar sempre les dades.",
    },
    {
      mood: 'guide',
      text: "Demanar 2 línies de transparència al final d'una tasca («com he usat la IA o si no l'he usada») redueix la picaresca molt més que prohibir.",
    },
    {
      mood: 'thinking',
      text: "Ull amb els detectors automàtics d'IA: cometen molts falsos positius, sobretot amb textos formals o d'alumnat adult.",
    },
    {
      mood: 'idea',
      text: 'Per a millorar redaccions sense copia-apega, ensenya a demanar: «dona’m 3 preguntes per a millorar el meu esborrany sense reescriure’l tu».',
    },
    {
      mood: 'idea',
      text: "Anima l'alumnat a demanar analogies quotidianes: «explica'm aquest tema comparant-lo amb cuina, esport o una situació de treball».",
    },
    {
      mood: 'idea',
      text: 'En demanar una rúbrica, prohibeix paraules vagues com «bé», «regular» o «adequat»: exigeix sempre conductes concretes i observables.',
    },
    {
      mood: 'guide',
      text: "En formació a distància, acompanyar la rúbrica amb una llista «Abans d'entregar» de 5 punts retalla a la meitat els correus de dubtes.",
    },
    {
      mood: 'idea',
      text: 'Demana que els 4 criteris de la teua rúbrica incloguen percentatges que sumen 100 % per a encaixar-la directament en la teua programació.',
    },
    {
      mood: 'celebrate',
      text: "Crea un banc de 9 frases de feedback (assoliment concret + pas següent assolible) i estalviaràs moltíssim temps corregint a l'aula virtual.",
    },
    {
      mood: 'idea',
      text: 'Per a adolescents en ordinària, demana una versió simplificada de la teua rúbrica en 3 nivells per a fer coavaluació ràpida en parelles.',
    },
    {
      mood: 'guide',
      text: 'Línia roja avaluadora: la IA redacta la rúbrica i exemples de feedback, però la qualificació final és sempre decisió humana.',
    },
    {
      mood: 'thinking',
      text: "Prova l'interruptor de dalt entre «A distància · Adults» i «Ordinària · Adolescents» per a vore com canvien tots els prompts al vol.",
    },
    {
      mood: 'guide',
      text: 'Per a alumnat adult que estudia de nit des del mòbil, demana materials en blocs curts autocontinguts amb solució comentada.',
    },
    {
      mood: 'idea',
      text: 'Si la IA et solta una parrafada llarga o massa teòrica, respon-li en 6 paraules: «resumeix-ho en una taula de 5 files».',
    },
    {
      mood: 'guide',
      text: "Regla d'or RGPD: descriu sempre la necessitat educativa («suport lector»), mai noms reals, notes ni informes mèdics.",
    },
    {
      mood: 'guide',
      text: "Canvies de l'ordinador del centre al de casa? En «Guies i progrés» pots exportar el teu avanç en .json i importar-lo sense crear comptes.",
    },
    {
      mood: 'celebrate',
      text: "Truc de Mini-Sergio! Si en algun moment et tape un botó, agarra'm amb el ratolí o el dit i arrossega'm a qualsevol racó.",
    },
  ],
};

function createShuffledDeck(length) {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const SESSION_INTROS_BY_LANG = {
  es: {
    s1: '«Diseño de materiales con IA: Antigravity»: hoy descubrimos cómo crear 1 material interactivo real para tus clases sin saber programar.',
    s2: '«Enseñar al alumnado a usar la IA»: dejamos atrás el miedo al copia-pega y convertimos la IA en un tutor socrático.',
    s3: '«Diseñar materiales con IA: rúbricas»: vamos a crear una rúbrica con criterios observables, lista «Antes de entregar» y frases de feedback.',
  },
  va: {
    s1: '«Disseny de materials amb IA: Antigravity»: hui descobrim com crear 1 material interactiu real per a les teues classes sense saber programar.',
    s2: "«Ensenyar l'alumnat a usar la IA»: deixem arrere la por al copia-apega i convertim la IA en un tutor socràtic.",
    s3: "«Dissenyar materials amb IA: rúbriques»: crearem una rúbrica amb criteris observables, llista «Abans d'entregar» i frases de feedback.",
  },
};

const COMPANION_COPY = {
  es: {
    welcome:
      'Welcome! Aquí tienes sesiones prácticas y amenas sin agobios. Elige arriba Distancia (Adultos) u Ordinaria (Adolescentes) y empezamos.',
    langChanged:
      'Welcome! A partir de ahora te hablo en castellano. Elige arriba tu modalidad y seguimos cuando quieras.',
    restore: '¡He vuelto! ¿Seguimos con alguna de las sesiones?',
    viewRuta: (mod) =>
      `¡Aquí tienes las sesiones adaptadas a «${mod}»! Pulsa «¿Qué hago ahora?» para abrir la siguiente.`,
    viewLab:
      'En el Laboratorio puedes generar prompts para Antigravity, guías de IA para el alumnado o rúbricas listas en 1 clic.',
    viewEjemplos:
      '¡Aquí está la chispita! Todas las ideas están ordenadas por asignatura, las 20 tienen demo en vivo y al final te esperan 3 «Ideas brillantes» con efecto ¡WOW!.',
    viewLib:
      'Filtra por Antigravity, IA con Alumnado o Rúbricas, o cambia entre Adultos a distancia y Adolescentes en ordinaria para adaptar todas las tarjetas.',
    viewDl:
      'Desde aquí puedes imprimir la guía de bolsillo de las sesiones, el semáforo de centro o tu constancia de progreso.',
    phaseGuiaFallback:
      'Lee la idea clave en 2 minutos y fíjate en la comparación «Antes vs. Después».',
    phaseReto:
      '¡Reto rápido sin agobios! Piensa en tu aula real y elige la opción más práctica y ética (+50 XP).',
    phaseAula:
      'Copia el prompt, pruébalo en la ventana de Antigravity que se ha abierto y marca los 3 pasos para desbloquear tu entrega.',
    phaseEntrega:
      '¡Último paso! Rellena 3 líneas rápidas sobre lo que has creado, descarga o copia tu entrega y reclama tu insignia.',
  },
  va: {
    welcome:
      'Welcome! Ací tens sessions pràctiques i amenes sense aclaparaments. Tria dalt Distància (Adults) o Ordinària (Adolescents) i comencem.',
    langChanged:
      "Welcome! A partir d'ara et parle en valencià. Tria dalt la teua modalitat i seguim quan vulgues.",
    restore: 'He tornat! Seguim amb alguna de les sessions?',
    viewRuta: (mod) =>
      `Ací tens les sessions adaptades a «${mod}»! Polsa «Què faig ara?» per a obrir la següent.`,
    viewLab:
      "Al Laboratori pots generar prompts per a Antigravity, guies d'IA per a l'alumnat o rúbriques llestes en 1 clic.",
    viewEjemplos:
      "Ací està l'espurna! Totes les idees estan ordenades per assignatura, totes 20 tenen demo en directe i al final t'esperen 3 «Idees brillants» amb efecte ¡WOW!.",
    viewLib:
      'Filtra per Antigravity, IA amb Alumnat o Rúbriques, o canvia entre Adults a distància i Adolescents en ordinària per a adaptar totes les targetes.',
    viewDl:
      'Des d’ací pots imprimir la guia de butxaca de les sessions, el semàfor de centre o la teua constància de progrés.',
    phaseGuiaFallback:
      'Llig la idea clau en 2 minuts i fixa’t en la comparació «Abans vs. Després».',
    phaseReto:
      'Repte ràpid sense aclaparaments! Pensa en la teua aula real i tria l’opció més pràctica i ètica (+50 XP).',
    phaseAula:
      "Copia el prompt, prova'l a la finestra d'Antigravity que s'ha obert i marca els 3 passos per a desbloquejar la teua entrega.",
    phaseEntrega:
      "Últim pas! Ompli 3 línies ràpides sobre el que has creat, descarrega o copia la teua entrega i reclama la teua insígnia.",
  },
};

const MINIMIZED_KEY = 'aula_ia_quest_miniyo_min_v2';
const HIDDEN_KEY = 'aula_ia_quest_miniyo_hidden_v2';

export function createCompanion({ onNextStep, initialLang = 'es' } = {}) {
  const dock = document.getElementById('companion-dock');
  const bubble = document.getElementById('companion-bubble');
  const moodBadge = document.getElementById('companion-mood-label');
  const messageEl = document.getElementById('companion-message');
  const stageEl = document.getElementById('companion-avatar-btn');
  const spriteImgs = Array.from(document.querySelectorAll('[data-avatar-mood]'));
  const btnNextTip = document.getElementById('btn-companion-tip');
  const btnNextStep = document.getElementById('btn-companion-next-step');
  const btnMinimize = document.getElementById('btn-companion-min');
  const btnHide = document.getElementById('btn-companion-hide');
  const btnRestore = document.getElementById('btn-companion-restore');

  let currentLang = normalizeLang(initialLang);

  if (!dock || !bubble || spriteImgs.length === 0 || !messageEl || !stageEl) {
    return {
      say() {},
      onViewChange() {},
      onMissionPhase() {},
      setLang(lang) {
        currentLang = normalizeLang(lang);
      },
    };
  }

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const spriteMap = new Map();
  spriteImgs.forEach((img) => {
    const key = `${img.dataset.avatarMood}:${img.dataset.avatarFrame || 'base'}`;
    spriteMap.set(key, img);
  });

  const getTips = () => QUICK_TIPS_BY_LANG[currentLang] || QUICK_TIPS_BY_LANG.es;
  const getCopy = () => COMPANION_COPY[currentLang] || COMPANION_COPY.es;
  const getMoodLabels = () => MOOD_LABELS_BY_LANG[currentLang] || MOOD_LABELS_BY_LANG.es;
  const getIntros = () => SESSION_INTROS_BY_LANG[currentLang] || SESSION_INTROS_BY_LANG.es;

  let currentMood = 'guide';
  let tipDeck = createShuffledDeck(getTips().length);
  let lastTipIdx = -1;
  let isMinimized = false;
  let isHidden = false;
  let isSpeaking = false;
  let isWaving = false;
  let animTimer = null;
  let typeTimer = null;
  let mouthTimer = null;
  let waveTimer = null;
  let blinkTimer = null;

  function getNextTip() {
    const tips = getTips();
    if (tipDeck.length === 0) {
      tipDeck = createShuffledDeck(tips.length);
      if (tipDeck[tipDeck.length - 1] === lastTipIdx && tipDeck.length > 1) {
        [tipDeck[0], tipDeck[tipDeck.length - 1]] = [tipDeck[tipDeck.length - 1], tipDeck[0]];
      }
    }
    lastTipIdx = tipDeck.pop();
    return tips[lastTipIdx];
  }

  try {
    isMinimized = localStorage.getItem(MINIMIZED_KEY) === '1';
    isHidden = localStorage.getItem(HIDDEN_KEY) === '1';
  } catch {
    isMinimized = false;
    isHidden = false;
  }

  function showFrame(mood, frame = 'base') {
    const safeMood = VALID_MOODS.includes(mood) ? mood : 'guide';
    const targetKey = spriteMap.has(`${safeMood}:${frame}`)
      ? `${safeMood}:${frame}`
      : `${safeMood}:base`;

    currentMood = safeMood;
    spriteMap.forEach((img, key) => {
      img.classList.toggle('is-active', key === targetKey);
    });
  }

  function syncVisibility() {
    dock.classList.toggle('is-minimized', isMinimized);
    dock.classList.toggle('is-hidden', isHidden);
    stageEl.setAttribute('aria-expanded', String(!isMinimized));
    if (btnRestore) btnRestore.hidden = !isHidden;
    try {
      localStorage.setItem(MINIMIZED_KEY, isMinimized ? '1' : '0');
      localStorage.setItem(HIDDEN_KEY, isHidden ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  }

  function triggerBodyAnim(kind = 'pop') {
    if (prefersReducedMotion()) return;
    dock.classList.remove('is-popping', 'is-hopping', 'is-celebrating');
    void dock.offsetWidth;
    if (kind === 'celebrate') {
      dock.classList.add('is-celebrating');
    } else if (kind === 'hop') {
      dock.classList.add('is-hopping');
    } else {
      dock.classList.add('is-popping');
    }
    window.clearTimeout(animTimer);
    animTimer = window.setTimeout(() => {
      dock.classList.remove('is-popping', 'is-hopping', 'is-celebrating');
    }, 1050);
  }

  function stopSpeaking() {
    window.clearInterval(typeTimer);
    window.clearInterval(mouthTimer);
    typeTimer = null;
    mouthTimer = null;
    isSpeaking = false;
    dock.classList.remove('is-speaking');
    if (!isWaving) {
      showFrame(currentMood, 'base');
    }
  }

  function playWave(cycles = 3) {
    if (prefersReducedMotion() || isHidden || currentMood !== 'guide') return;
    window.clearInterval(waveTimer);
    isWaving = true;
    let step = 0;
    const totalSteps = cycles * 2;
    showFrame('guide', 'wave');
    waveTimer = window.setInterval(() => {
      step += 1;
      if (step >= totalSteps || currentMood !== 'guide' || isHidden) {
        window.clearInterval(waveTimer);
        waveTimer = null;
        isWaving = false;
        showFrame(currentMood, isSpeaking ? 'talk' : 'base');
        return;
      }
      showFrame('guide', step % 2 === 0 ? 'wave' : 'base');
    }, 175);
  }

  function speakText(fullText, mood) {
    stopSpeaking();
    const safeMood = VALID_MOODS.includes(mood) ? mood : 'guide';
    currentMood = safeMood;

    if (prefersReducedMotion() || isMinimized || isHidden) {
      messageEl.textContent = fullText;
      showFrame(safeMood, 'base');
      return;
    }

    isSpeaking = true;
    dock.classList.add('is-speaking');
    messageEl.textContent = '';

    let charIdx = 0;
    const stepChars = fullText.length > 90 ? 2 : 1;
    typeTimer = window.setInterval(() => {
      charIdx = Math.min(fullText.length, charIdx + stepChars);
      messageEl.textContent = fullText.slice(0, charIdx);
      if (charIdx >= fullText.length) {
        stopSpeaking();
      }
    }, 20);

    let mouthOpen = true;
    if (!isWaving) showFrame(safeMood, 'talk');
    mouthTimer = window.setInterval(() => {
      if (!isSpeaking || isWaving) return;
      mouthOpen = !mouthOpen;
      showFrame(safeMood, mouthOpen ? 'talk' : 'base');
    }, 125);
  }

  function scheduleNextBlink() {
    window.clearTimeout(blinkTimer);
    const delay = 2600 + Math.random() * 2600;
    blinkTimer = window.setTimeout(() => {
      if (
        !isHidden &&
        !isSpeaking &&
        !isWaving &&
        !prefersReducedMotion() &&
        document.visibilityState === 'visible'
      ) {
        showFrame(currentMood, 'blink');
        window.setTimeout(() => {
          if (!isSpeaking && !isWaving) showFrame(currentMood, 'base');
          if (Math.random() < 0.22 && !isSpeaking && !isWaving && !isHidden) {
            window.setTimeout(() => {
              if (isSpeaking || isWaving || isHidden) return;
              showFrame(currentMood, 'blink');
              window.setTimeout(() => {
                if (!isSpeaking && !isWaving) showFrame(currentMood, 'base');
              }, 115);
            }, 110);
          }
        }, 125);
      }
      scheduleNextBlink();
    }, delay);
  }

  function say(text, mood = 'guide', { forceOpen = false, wave = false } = {}) {
    const safeMood = VALID_MOODS.includes(mood) ? mood : 'guide';
    if (forceOpen) {
      if (isHidden) isHidden = false;
      if (isMinimized) isMinimized = false;
      syncVisibility();
    }

    dock.dataset.mood = safeMood;
    moodBadge.textContent = getMoodLabels()[safeMood];
    showFrame(safeMood, 'base');
    triggerBodyAnim(safeMood === 'celebrate' ? 'celebrate' : 'pop');
    if (wave && safeMood === 'guide') {
      playWave(3);
    }
    speakText(text, safeMood);
  }

  function setLang(lang, { announce = false } = {}) {
    currentLang = normalizeLang(lang);
    moodBadge.textContent = getMoodLabels()[currentMood] || 'Mini-Sergio';
    if (announce && !isHidden && !isMinimized) {
      say(getCopy().langChanged, 'guide', { wave: true });
    }
  }

  function onViewChange(viewName, profile) {
    const copy = getCopy();
    const mod = getModalityConfig(profile, currentLang);
    if (viewName === 'ruta') {
      say(copy.viewRuta(mod.shortLabel), 'guide', { wave: true });
    } else if (viewName === 'laboratorio') {
      say(copy.viewLab, 'idea');
    } else if (viewName === 'ejemplos') {
      say(copy.viewEjemplos, 'idea');
    } else if (viewName === 'biblioteca') {
      say(copy.viewLib, 'guide');
    } else if (viewName === 'descargas') {
      say(copy.viewDl, 'guide');
    }
  }

  function onMissionPhase(missionId, phase) {
    const copy = getCopy();
    if (phase === 'guia') {
      const intro = getIntros()[missionId] || copy.phaseGuiaFallback;
      say(intro, 'guide');
    } else if (phase === 'reto') {
      say(copy.phaseReto, 'thinking');
    } else if (phase === 'aula') {
      say(copy.phaseAula, 'idea');
    } else if (phase === 'entrega') {
      say(copy.phaseEntrega, 'celebrate');
    }
  }

  /* ---------- Dragging (Clippy-style free placement) ---------- */
  let dragStartX = 0;
  let dragStartY = 0;
  let dockStartLeft = 0;
  let dockStartTop = 0;
  let isPointerDown = false;
  let didDrag = false;

  stageEl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDown = true;
    didDrag = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    const rect = dock.getBoundingClientRect();
    dockStartLeft = rect.left;
    dockStartTop = rect.top;
    stageEl.setPointerCapture(e.pointerId);
  });

  stageEl.addEventListener('pointermove', (e) => {
    if (!isPointerDown) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (!didDrag && Math.hypot(dx, dy) > 6) {
      didDrag = true;
      dock.classList.add('is-dragging');
    }
    if (!didDrag) return;

    const dockRect = dock.getBoundingClientRect();
    const maxLeft = Math.max(8, window.innerWidth - dockRect.width - 8);
    const maxTop = Math.max(76, window.innerHeight - dockRect.height - 8);
    const nextLeft = Math.min(maxLeft, Math.max(8, dockStartLeft + dx));
    const nextTop = Math.min(maxTop, Math.max(76, dockStartTop + dy));

    dock.style.left = `${nextLeft}px`;
    dock.style.top = `${nextTop}px`;
    dock.style.right = 'auto';
    dock.style.bottom = 'auto';

    dock.classList.toggle('is-left-side', nextLeft < window.innerWidth * 0.3);
  });

  function finishPointer(e) {
    if (!isPointerDown) return;
    isPointerDown = false;
    dock.classList.remove('is-dragging');
    if (stageEl.hasPointerCapture(e.pointerId)) {
      stageEl.releasePointerCapture(e.pointerId);
    }
    if (!didDrag) {
      if (isMinimized) {
        isMinimized = false;
        syncVisibility();
        triggerBodyAnim('hop');
        if (currentMood === 'guide') playWave(2);
      } else {
        const tip = getNextTip();
        say(tip.text, tip.mood, { wave: tip.mood === 'guide' });
      }
    }
  }

  stageEl.addEventListener('pointerup', finishPointer);
  stageEl.addEventListener('pointercancel', finishPointer);

  stageEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (isMinimized) {
        isMinimized = false;
        syncVisibility();
        triggerBodyAnim('hop');
        if (currentMood === 'guide') playWave(2);
      } else {
        const tip = getNextTip();
        say(tip.text, tip.mood, { wave: tip.mood === 'guide' });
      }
    }
  });

  if (btnNextTip) {
    btnNextTip.addEventListener('click', () => {
      const tip = getNextTip();
      say(tip.text, tip.mood, { forceOpen: true, wave: tip.mood === 'guide' });
    });
  }

  if (btnNextStep) {
    btnNextStep.addEventListener('click', () => {
      triggerBodyAnim('hop');
      if (typeof onNextStep === 'function') {
        onNextStep();
      }
    });
  }

  if (btnMinimize) {
    btnMinimize.addEventListener('click', () => {
      stopSpeaking();
      isMinimized = true;
      syncVisibility();
    });
  }

  if (btnHide) {
    btnHide.addEventListener('click', () => {
      stopSpeaking();
      isHidden = true;
      syncVisibility();
    });
  }

  if (btnRestore) {
    btnRestore.addEventListener('click', () => {
      isHidden = false;
      isMinimized = false;
      syncVisibility();
      say(getCopy().restore, 'guide', { wave: true });
      triggerBodyAnim('hop');
    });
  }

  window.setInterval(() => {
    if (
      !isHidden &&
      !isSpeaking &&
      !dock.classList.contains('is-dragging') &&
      document.visibilityState === 'visible'
    ) {
      if (currentMood === 'guide') {
        playWave(2);
      } else {
        triggerBodyAnim('hop');
      }
    }
  }, 20000);

  syncVisibility();
  scheduleNextBlink();

  if (!isHidden && !isMinimized) {
    window.setTimeout(() => {
      playWave(3);
      speakText(getCopy().welcome, 'guide');
    }, 350);
  }

  return {
    say,
    setLang,
    onViewChange,
    onMissionPhase,
  };
}
