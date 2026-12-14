/**
 * Aula IA Quest — Acompañante animado interactivo del docente.
 * Gestiona expresiones (guide, idea, thinking, celebrate), animaciones suaves,
 * mensajes contextuales y consejos rotativos.
 */

const AVATAR_SOURCES = {
  guide: 'assets/avatar/avatar-guide.jpg',
  idea: 'assets/avatar/avatar-idea.jpg',
  thinking: 'assets/avatar/avatar-thinking.jpg',
  celebrate: 'assets/avatar/avatar-celebrate.jpg',
};

const MOOD_LABELS = {
  guide: 'Tu guía docente',
  idea: 'Consejo práctico',
  thinking: 'Reto en marcha',
  celebrate: '¡Enhorabuena!',
};

const QUICK_TIPS = [
  {
    mood: 'idea',
    text: 'Truco rápido: si una respuesta de la IA te parece larga, dile «resúmelo en una tabla de 5 filas para mi clase».',
  },
  {
    mood: 'guide',
    text: 'Recuerda siempre la regla de oro: nunca pegues nombres reales ni informes del alumnado en ninguna IA.',
  },
  {
    mood: 'idea',
    text: '¿Sabías que puedes pedirle 3 niveles de un mismo texto (lectura fácil, estándar y ampliación) en un solo mensaje?',
  },
  {
    mood: 'thinking',
    text: 'La primera respuesta es solo un borrador. Conversar 20 segundos con la IA suele mejorar el resultado el doble.',
  },
  {
    mood: 'idea',
    text: 'Añade siempre el tiempo disponible («para 50 minutos») y qué hará el alumnado, no solo qué explicará el profe.',
  },
  {
    mood: 'guide',
    text: 'En «Guías y progreso» puedes exportar un archivo .json para continuar tu avance desde el ordenador del centro.',
  },
];

const MISSION_INTROS = {
  m1: 'Empezamos por lo más importante: perder el miedo a la IA y proteger siempre la privacidad de tu alumnado.',
  m2: 'Con la fórmula C-R-O-F tus peticiones pasarán de respuestas genéricas a materiales listos para el aula.',
  m3: 'Vamos a diseñar una sesión de 50 minutos con tiempos reales y participación activa en menos de 10 minutos.',
  m4: 'Aquí verás cómo crear fichas graduadas por niveles con solucionario aparte (¡recuerda revisarlo siempre!).',
  m5: 'El enfoque DUA con IA te ahorra horas: un mismo objetivo con apoyos accesibles y retos de ampliación.',
  m6: 'Cerramos la ruta con rúbricas observables y feedback formativo manteniendo siempre tu criterio humano.',
};

const MINIMIZED_KEY = 'aula_ia_quest_companion_min_v1';

export function createCompanion() {
  const dock = document.getElementById('companion-dock');
  const bubble = document.getElementById('companion-bubble');
  const moodBadge = document.getElementById('companion-mood-label');
  const messageEl = document.getElementById('companion-message');
  const avatarBtn = document.getElementById('companion-avatar-btn');
  const avatarImg = document.getElementById('companion-avatar-img');
  const btnNextTip = document.getElementById('btn-companion-tip');
  const btnMinimize = document.getElementById('btn-companion-min');

  if (!dock || !bubble || !avatarImg || !messageEl) {
    return {
      say() {},
      onViewChange() {},
      onMissionPhase() {},
    };
  }

  // Preload all 4 expressions so swaps are instant without flicker
  Object.values(AVATAR_SOURCES).forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  let currentMood = 'guide';
  let tipIndex = 0;
  let isMinimized = false;
  let popTimer = null;

  try {
    isMinimized = localStorage.getItem(MINIMIZED_KEY) === '1';
  } catch {
    isMinimized = false;
  }

  function applyMinimizedState() {
    dock.classList.toggle('is-minimized', isMinimized);
    avatarBtn.setAttribute('aria-expanded', String(!isMinimized));
    try {
      localStorage.setItem(MINIMIZED_KEY, isMinimized ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  }

  function triggerAnim(mood) {
    dock.classList.remove('is-popping', 'is-celebrating');
    // Force reflow to restart animation reliably
    void dock.offsetWidth;
    dock.classList.add('is-popping');
    if (mood === 'celebrate') {
      dock.classList.add('is-celebrating');
    }
    window.clearTimeout(popTimer);
    popTimer = window.setTimeout(() => {
      dock.classList.remove('is-popping', 'is-celebrating');
    }, 1100);
  }

  function say(text, mood = 'guide', { forceOpen = false } = {}) {
    const safeMood = AVATAR_SOURCES[mood] ? mood : 'guide';
    if (forceOpen && isMinimized) {
      isMinimized = false;
      applyMinimizedState();
    }

    if (currentMood !== safeMood || avatarImg.getAttribute('src') !== AVATAR_SOURCES[safeMood]) {
      currentMood = safeMood;
      avatarImg.src = AVATAR_SOURCES[safeMood];
    }

    dock.dataset.mood = safeMood;
    moodBadge.textContent = MOOD_LABELS[safeMood];
    messageEl.textContent = text;
    triggerAnim(safeMood);
  }

  function onViewChange(viewName, profile) {
    const stage = profile?.stage || 'tu etapa';
    if (viewName === 'ruta') {
      say(
        `¡Aquí tienes tu mapa de misiones! Todo está adaptado a ${stage}. Abre la siguiente misión cuando quieras.`,
        'guide'
      );
    } else if (viewName === 'laboratorio') {
      say(
        'Rellena los pasos C-R-O-F a la izquierda y mira cómo se construye tu prompt al instante. ¡Al usarlo ganas +25 XP!',
        'idea'
      );
    } else if (viewName === 'biblioteca') {
      say(
        'Filtra por categoría o busca palabras clave como «rúbrica» o «DUA». Marca con ★ las tarjetas que más uses.',
        'guide'
      );
    } else if (viewName === 'descargas') {
      say(
        'Desde aquí puedes imprimir guías de bolsillo, sacar tu certificado docente o guardar tu progreso en un archivo.',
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
        '¡Momento de reto! Piensa en tu aula real y elige la opción más segura y pedagógica (+50 XP).',
        'thinking'
      );
    } else if (phase === 'aula') {
      say(
        'Copia el prompt, pruébalo en tu herramienta de IA favorita y marca las casillas para desbloquear tu insignia.',
        'idea'
      );
    }
  }

  btnNextTip.addEventListener('click', () => {
    const tip = QUICK_TIPS[tipIndex % QUICK_TIPS.length];
    tipIndex += 1;
    say(tip.text, tip.mood, { forceOpen: true });
  });

  btnMinimize.addEventListener('click', () => {
    isMinimized = true;
    applyMinimizedState();
  });

  avatarBtn.addEventListener('click', () => {
    if (isMinimized) {
      isMinimized = false;
      applyMinimizedState();
      triggerAnim(currentMood);
    } else {
      const tip = QUICK_TIPS[tipIndex % QUICK_TIPS.length];
      tipIndex += 1;
      say(tip.text, tip.mood);
    }
  });

  applyMinimizedState();

  return {
    say,
    onViewChange,
    onMissionPhase,
  };
}
