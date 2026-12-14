/**
 * Aula IA Quest — Asistente «Mini-Yo» virtual estilo Clippy con animación real por fotogramas.
 * Incluye:
 *  - 4 poses de cuerpo completo con reloj siempre en la muñeca izquierda.
 *  - Parpadeo natural (simple y doble) aleatorio cada 2.6–5.2 s.
 *  - Boca animada sincronizada con el efecto de texto hablando en el bocadillo.
 *  - Saludo animado moviendo la mano izquierda al entrar o al llamarlo.
 *  - Arrastre libre por pantalla, botones rápidos y plegado/ocultado.
 */

const VALID_MOODS = ['guide', 'idea', 'thinking', 'celebrate'];

const MOOD_LABELS = {
  guide: 'Tu mini-yo docente',
  idea: '¡Se me ocurre algo!',
  thinking: 'Mmm... pensemos',
  celebrate: '¡Eso es, genial!',
};

const QUICK_TIPS = [
  {
    mood: 'idea',
    text: 'Truco estilo clásico: si la IA te da un texto muy largo, responde «resúmelo en una tabla de 5 filas para mi clase».',
  },
  {
    mood: 'guide',
    text: 'Regla de oro de privacidad: nunca pegues nombres reales ni informes del alumnado. Describe solo la necesidad educativa.',
  },
  {
    mood: 'idea',
    text: '¿Sabías que puedes pedir 3 versiones de un mismo texto (lectura fácil, estándar y ampliación) en un solo mensaje?',
  },
  {
    mood: 'thinking',
    text: 'La primera respuesta de una IA es solo un borrador. Pedirle 1 o 2 ajustes cortos mejora el resultado muchísimo.',
  },
  {
    mood: 'idea',
    text: 'Indica siempre el tiempo real («para 50 minutos») y qué hará el alumnado en cada fase, no solo la explicación.',
  },
  {
    mood: 'guide',
    text: 'Puedes arrastrarme por la pantalla si te tapo algo, o guardar tu progreso en .json desde «Guías y progreso».',
  },
];

const MISSION_INTROS = {
  m1: 'Parece que estás empezando la Misión 1. Aquí quitamos el miedo a la IA y vemos cómo proteger siempre la privacidad del aula.',
  m2: '¡Vamos con la fórmula C-R-O-F! Con estos 4 ingredientes dejarás atrás las respuestas genéricas.',
  m3: 'Parece que vas a diseñar una sesión completa. Te ayudaré a repartir tiempos reales y añadir un ticket de salida.',
  m4: 'Hora de crear materiales y fichas graduadas con solucionario aparte. ¡Recuerda revisarlo siempre antes de imprimir!',
  m5: 'El enfoque DUA con IA ahorra horas: un mismo objetivo común con apoyos de lectura fácil y retos de ampliación.',
  m6: 'Última misión: rúbricas claras con criterios observables y feedback útil manteniendo siempre tu criterio humano.',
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

  // Map sprites for instant O(1) frame swaps
  const spriteMap = new Map();
  spriteImgs.forEach((img) => {
    const key = `${img.dataset.avatarMood}:${img.dataset.avatarFrame || 'base'}`;
    spriteMap.set(key, img);
  });

  let currentMood = 'guide';
  let currentFrame = 'base';
  let tipIndex = 0;
  let isMinimized = false;
  let isHidden = false;
  let isSpeaking = false;
  let isWaving = false;
  let animTimer = null;
  let typeTimer = null;
  let mouthTimer = null;
  let waveTimer = null;
  let blinkTimer = null;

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
    currentFrame = frame;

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

    // Crisp, readable typewriter + synced animated mouth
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
      if (!isSpeaking) return;
      if (isWaving) return;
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
          // 22% chance of a natural human double-blink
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
    const stage = profile?.stage || 'tu etapa';
    if (viewName === 'ruta') {
      say(
        `¡Aquí tienes tu mapa de misiones adaptado a ${stage}! Pulsa «¿Qué hago ahora?» y te llevo al siguiente paso.`,
        'guide',
        { wave: true }
      );
    } else if (viewName === 'laboratorio') {
      say(
        'Parece que vas a crear un prompt C-R-O-F. Escribe tu tema a la izquierda y pruébalo para ganar +25 XP e insignia.',
        'idea'
      );
    } else if (viewName === 'biblioteca') {
      say(
        '¿Buscas algo rápido para mañana? Filtra por categoría o busca palabras como «rúbrica», «DUA» o «juego».',
        'guide'
      );
    } else if (viewName === 'descargas') {
      say(
        'Desde aquí puedes imprimir guías de bolsillo, sacar tu certificado docente o guardar tu avance en un archivo .json.',
        'guide'
      );
    }
  }

  function onMissionPhase(missionId, phase) {
    if (phase === 'guia') {
      const intro =
        MISSION_INTROS[missionId] ||
        'Lee estos puntos clave en 2 minutos y fíjate en la comparación «Antes vs. Después».';
      say(intro, 'guide');
    } else if (phase === 'reto') {
      say(
        '¡Momento de reto! Piensa en tu clase real y elige la opción más segura y pedagógica (+50 XP).',
        'thinking'
      );
    } else if (phase === 'aula') {
      say(
        'Copia el prompt, pruébalo en tu herramienta de IA favorita y marca los pasos cuando lo veas funcionar.',
        'idea'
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
        const tip = QUICK_TIPS[tipIndex % QUICK_TIPS.length];
        tipIndex += 1;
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
        const tip = QUICK_TIPS[tipIndex % QUICK_TIPS.length];
        tipIndex += 1;
        say(tip.text, tip.mood, { wave: tip.mood === 'guide' });
      }
    }
  });

  if (btnNextTip) {
    btnNextTip.addEventListener('click', () => {
      const tip = QUICK_TIPS[tipIndex % QUICK_TIPS.length];
      tipIndex += 1;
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
      say('¡He vuelto! ¿En qué te ayudo ahora con tus clases?', 'guide', { wave: true });
      triggerBodyAnim('hop');
    });
  }

  // Playful Clippy idle wave or micro-hop every ~20 seconds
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

  // Friendly welcome wave & spoken greeting on first paint
  if (!isHidden && !isMinimized) {
    window.setTimeout(() => {
      playWave(3);
      speakText(
        '¡Hola! Parece que estás empezando tu ruta con IA. Elige tu etapa arriba y te acompaño a la Misión 1.',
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
