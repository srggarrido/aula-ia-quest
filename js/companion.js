import { getModalityConfig } from './state.js';

/**
 * Aula IA Quest — Asistente «Mini-Sergio» virtual estilo Clippy con animación real por fotogramas.
 * Adaptado a las 3 sesiones de formación del claustro:
 *  S1: Antigravity · S2: Enseñar IA al alumnado · S3: Rúbricas
 */

const VALID_MOODS = ['guide', 'idea', 'thinking', 'celebrate'];

const MOOD_LABELS = {
  guide: 'Mini-Sergio',
  idea: 'Mini-Sergio · ¡Idea!',
  thinking: 'Mini-Sergio · Pensando',
  celebrate: 'Mini-Sergio · ¡Genial!',
};

const QUICK_TIPS = [
  {
    mood: 'idea',
    text: 'Truco para Antigravity (S1): empieza pidiendo 1 sola actividad de 5 preguntas con pistas; luego la mejoras en 2 mensajes cortos.',
  },
  {
    mood: 'guide',
    text: 'En formación a distancia con adultos, añadir una lista «Antes de entregar» junto a la rúbrica ahorra muchísimas dudas en el foro.',
  },
  {
    mood: 'idea',
    text: 'Para adolescentes en ordinaria, el reto «Caza los 3 errores de la IA» funciona genial en 15 minutos para entrenar el pensamiento crítico.',
  },
  {
    mood: 'thinking',
    text: 'Recuerda el botón de arriba: puedes cambiar con 1 clic entre «A distancia · Adultos» y «Ordinaria · Adolescentes» para comparar los prompts.',
  },
  {
    mood: 'guide',
    text: 'Regla de oro RGPD: nunca pegues nombres reales ni tareas identificables del alumnado en ninguna herramienta de IA.',
  },
  {
    mood: 'idea',
    text: '¿Sabías que puedes arrastrarme a cualquier rincón de la pantalla si te tapo algo? ¡Prueba!',
  },
];

const SESSION_INTROS = {
  s1: '¡Sesión 1! Hoy descubrimos Google Antigravity: sin saber programar, vamos a crear 1 material interactivo real para tus clases.',
  s2: '¡Sesión 2! Dejamos atrás el miedo al copia-pega: veremos cómo enseñar a nuestro alumnado a usar la IA como tutor socrático.',
  s3: '¡Sesión 3! Vamos a crear una rúbrica con criterios observables, lista «Antes de entregar» y frases de feedback de forma ágil.',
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
        `¡Aquí tienes las 3 sesiones adaptadas a «${mod.shortLabel}»! Pulsa «¿Qué hago ahora?» para abrir la siguiente sesión.`,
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
        'Filtra por Sesión 1, 2 o 3, o cambia entre Adultos a distancia y Adolescentes en ordinaria para adaptar todas las tarjetas.',
        'guide'
      );
    } else if (viewName === 'descargas') {
      say(
        'Desde aquí puedes imprimir la guía de bolsillo de las 3 sesiones, el semáforo de centro o tu constancia de progreso.',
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
      say('¡He vuelto! ¿Seguimos con alguna de las 3 sesiones?', 'guide', { wave: true });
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
        '¡Bienvenidos compañeros! Son 3 sesiones prácticas y amenas sin agobios. Elige arriba Distancia (Adultos) u Ordinaria (Adolescentes) y empezamos.',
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
