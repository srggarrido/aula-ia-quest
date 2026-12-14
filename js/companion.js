import { getModalityConfig } from './state.js';

/**
 * Aula IA Quest — Asistente «Mini-Sergio» virtual estilo Clippy con animación real por fotogramas.
 * Adaptado a las sesiones del módulo:
 *  «Diseño de materiales con IA: Antigravity» · «Enseñar al alumnado a usar la IA» · «Diseñar materiales con IA: rúbricas»
 */

const VALID_MOODS = ['guide', 'idea', 'thinking', 'celebrate'];

const MOOD_LABELS = {
  guide: 'Mini-Sergio',
  idea: 'Mini-Sergio · ¡Idea!',
  thinking: 'Mini-Sergio · Pensando',
  celebrate: 'Mini-Sergio · ¡Genial!',
};

const QUICK_TIPS = [
  // Antigravity y materiales interactivos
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
  // Enseñar al alumnado a usar la IA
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
  // Diseñar materiales con IA: rúbricas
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
  // Contexto dual, RGPD y trucos prácticos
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
];

function createShuffledDeck(length) {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const SESSION_INTROS = {
  s1: '«Diseño de materiales con IA: Antigravity»: hoy descubrimos cómo crear 1 material interactivo real para tus clases sin saber programar.',
  s2: '«Enseñar al alumnado a usar la IA»: dejamos atrás el miedo al copia-pega y convertimos la IA en un tutor socrático.',
  s3: '«Diseñar materiales con IA: rúbricas»: vamos a crear una rúbrica con criterios observables, lista «Antes de entregar» y frases de feedback.',
};

const MINIMIZED_KEY = 'aula_ia_quest_miniyo_min_v2';
const HIDDEN_KEY = 'aula_ia_quest_miniyo_hidden_v2';

export function createCompanion({ onNextStep } = {}) {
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

  if (!dock || !bubble || spriteImgs.length === 0 || !messageEl || !stageEl) {
    return {
      say() {},
      onViewChange() {},
      onMissionPhase() {},
    };
  }

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const spriteMap = new Map();
  spriteImgs.forEach((img) => {
    const key = `${img.dataset.avatarMood}:${img.dataset.avatarFrame || 'base'}`;
    spriteMap.set(key, img);
  });

  let currentMood = 'guide';
  let tipDeck = createShuffledDeck(QUICK_TIPS.length);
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
    if (tipDeck.length === 0) {
      tipDeck = createShuffledDeck(QUICK_TIPS.length);
      if (tipDeck[tipDeck.length - 1] === lastTipIdx && tipDeck.length > 1) {
        [tipDeck[0], tipDeck[tipDeck.length - 1]] = [tipDeck[tipDeck.length - 1], tipDeck[0]];
      }
    }
    lastTipIdx = tipDeck.pop();
    return QUICK_TIPS[lastTipIdx];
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
    moodBadge.textContent = MOOD_LABELS[safeMood];
    showFrame(safeMood, 'base');
    triggerBodyAnim(safeMood === 'celebrate' ? 'celebrate' : 'pop');
    if (wave && safeMood === 'guide') {
      playWave(3);
    }
    speakText(text, safeMood);
  }

  function onViewChange(viewName, profile) {
    const mod = getModalityConfig(profile);
    if (viewName === 'ruta') {
      say(
        `¡Aquí tienes las sesiones adaptadas a «${mod.shortLabel}»! Pulsa «¿Qué hago ahora?» para abrir la siguiente.`,
        'guide',
        { wave: true }
      );
    } else if (viewName === 'laboratorio') {
      say(
        'En el Laboratorio puedes generar prompts para Antigravity, guías de IA para el alumnado o rúbricas listas en 1 clic.',
        'idea'
      );
    } else if (viewName === 'biblioteca') {
      say(
        'Filtra por Antigravity, IA con Alumnado o Rúbricas, o cambia entre Adultos a distancia y Adolescentes en ordinaria para adaptar todas las tarjetas.',
        'guide'
      );
    } else if (viewName === 'descargas') {
      say(
        'Desde aquí puedes imprimir la guía de bolsillo de las sesiones, el semáforo de centro o tu constancia de progreso.',
        'guide'
      );
    }
  }

  function onMissionPhase(missionId, phase) {
    if (phase === 'guia') {
      const intro =
        SESSION_INTROS[missionId] ||
        'Lee la idea clave en 2 minutos y fíjate en la comparación «Antes vs. Después».';
      say(intro, 'guide');
    } else if (phase === 'reto') {
      say(
        '¡Reto rápido sin agobios! Piensa en tu aula real y elige la opción más práctica y ética (+50 XP).',
        'thinking'
      );
    } else if (phase === 'aula') {
      say(
        'Copia el prompt, pruébalo en la pestaña de Antigravity que se ha abierto y marca los 3 pasos para desbloquear tu entrega.',
        'idea'
      );
    } else if (phase === 'entrega') {
      say(
        '¡Último paso! Rellena 3 líneas rápidas sobre lo que has creado, descarga o copia tu entrega y reclama tu insignia.',
        'celebrate'
      );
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
      say('¡He vuelto! ¿Seguimos con alguna de las sesiones?', 'guide', { wave: true });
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
      speakText(
        'Welcome! Aquí tienes sesiones prácticas y amenas sin agobios. Elige arriba Distancia (Adultos) u Ordinaria (Adolescentes) y empezamos.',
        'guide'
      );
    }, 350);
  }

  return {
    say,
    onViewChange,
    onMissionPhase,
  };
}
