import { ANTIGRAVITY_URL, SESSION_RELEASE_CONFIG } from './data.js';
import { getLocalizedData, normalizeLang } from './i18n.js';
import {
  getModalityConfig,
  isSessionGloballyOpen,
  loadState,
  openAntigravityPopup,
  personalizeText,
  saveState,
} from './state.js';
import { getFullTrainerScriptHtml, openPrintableSheet } from './downloads.js';

const PHASES = ['guia', 'reto', 'aula', 'entrega'];

const COPY = {
  es: {
    pageTitle: 'Aula IA Quest — Guion del Formador (Sergio)',
    headerSub: 'Consola del formador · Sergio',
    btnPrint: 'Imprimir / Guion PDF',
    btnProjected: 'Abrir vista proyectable ↗',
    sessionsKicker: 'Sesión activa en tu guion',
    prevStep: '← Paso anterior',
    nextStep: 'Siguiente paso →',
    stepIndicator: (n) => `Paso ${n} de 4`,
    lockKicker: 'Control de apertura en vivo',
    lockTitle: 'Sesiones visibles para el grupo',
    lockHint:
      '«Diseño de materiales con IA: Antigravity» está abierta por defecto. Cuando quieras habilitar otra en directo, copia su enlace y pégalo en el aula virtual o dicta la clave.',
    openLabel: 'Abierta',
    lockedLabel: 'Bloqueada',
    copyLink: 'Copiar enlace',
    copyCode: 'Copiar clave',
    modLabel: 'Ver ejemplos y prompt adaptados a:',
    modAdultos: 'A distancia · Adultos',
    modAdolescentes: 'Ordinaria · Adolescentes',
    scriptHeading: 'Guion paso a paso (haz clic en cada tarjeta para seguir tu ritmo)',
    nowPrefix: '● EN CURSO · ',
    sayLabel: 'Qué explicar / decir:',
    askLabel: 'Pregunta para lanzar al grupo:',
    watchLabel: 'Ojo / dudas típicas:',
    stepNames: {
      guia: 'Paso 1 · Qué es (general) → Enfoque docente',
      reto: 'Paso 2 · Reto guiado en grupo',
      aula: 'Paso 3 · Apertura de Antigravity y práctica guiada',
      entrega: 'Paso 4 · Producto final entregable y cierre',
    },
    cheatKicker: 'Chuleta rápida (solo en tu pantalla)',
    cheatTitle: 'Respuesta del reto, prompt y entregable',
    cheatChallengeTitle: 'Solución correcta del Reto (Paso 2)',
    cheatFeedbackPrefix: 'Por qué:',
    cheatPromptTitle: 'Prompt guiado que copiarán (Paso 3)',
    cheatCopyPrompt: 'Copiar prompt',
    cheatOpenAntigravity: 'Abrir Antigravity ↗',
    cheatDeliverableTitle: 'Entregable que te enviarán (Paso 4)',
    toastLinkCopied: (name, code) => `Enlace copiado para «${name}» (clave: ${code}).`,
    toastCodeCopied: (name, code) => `Clave «${code}» copiada para «${name}».`,
    toastPromptCopied: 'Prompt de la sesión copiado.',
    toastCopyFailed: 'No se pudo copiar.',
    toastPopupBlocked: 'Permite las ventanas emergentes para abrir el guion imprimible.',
    toastLangSwitched: 'Guion cambiado a Castellano.',
    printDocTitle: 'Guion completo del formador (Sergio)',
    deliverableBadgePrefix: 'Entregable:',
  },
  va: {
    pageTitle: 'Aula IA Quest — Guió del Formador (Sergio)',
    headerSub: 'Consola del formador · Sergio',
    btnPrint: 'Imprimir / Guió PDF',
    btnProjected: 'Obrir vista projectable ↗',
    sessionsKicker: 'Sessió activa al teu guió',
    prevStep: '← Pas anterior',
    nextStep: 'Pas següent →',
    stepIndicator: (n) => `Pas ${n} de 4`,
    lockKicker: "Control d'obertura en directe",
    lockTitle: 'Sessions visibles per al grup',
    lockHint:
      "«Disseny de materials amb IA: Antigravity» està oberta per defecte. Quan vulgues habilitar-ne una altra en directe, copia l'enllaç i apega'l a l'aula virtual o dicta la clau.",
    openLabel: 'Oberta',
    lockedLabel: 'Bloquejada',
    copyLink: 'Copiar enllaç',
    copyCode: 'Copiar clau',
    modLabel: 'Vore exemples i prompt adaptats a:',
    modAdultos: 'A distància · Adults',
    modAdolescentes: 'Ordinària · Adolescents',
    scriptHeading: 'Guió pas a pas (fes clic en cada targeta per a seguir el teu ritme)',
    nowPrefix: '● EN CURS · ',
    sayLabel: 'Què explicar / dir:',
    askLabel: 'Pregunta per a llançar al grup:',
    watchLabel: 'Ull / dubtes típics:',
    stepNames: {
      guia: 'Pas 1 · Què és (general) → Enfocament docent',
      reto: 'Pas 2 · Repte guiat en grup',
      aula: "Pas 3 · Obertura d'Antigravity i pràctica guiada",
      entrega: 'Pas 4 · Producte final entregable i tancament',
    },
    cheatKicker: 'Xuleta ràpida (només a la teua pantalla)',
    cheatTitle: 'Resposta del repte, prompt i entregable',
    cheatChallengeTitle: 'Solució correcta del Repte (Pas 2)',
    cheatFeedbackPrefix: 'Per què:',
    cheatPromptTitle: 'Prompt guiat que copiaran (Pas 3)',
    cheatCopyPrompt: 'Copiar prompt',
    cheatOpenAntigravity: 'Obrir Antigravity ↗',
    cheatDeliverableTitle: "Entregable que t'enviaran (Pas 4)",
    toastLinkCopied: (name, code) => `Enllaç copiat per a «${name}» (clau: ${code}).`,
    toastCodeCopied: (name, code) => `Clau «${code}» copiada per a «${name}».`,
    toastPromptCopied: 'Prompt de la sessió copiat.',
    toastCopyFailed: "No s'ha pogut copiar.",
    toastPopupBlocked: 'Permet les finestres emergents per a obrir el guió imprimible.',
    toastLangSwitched: 'Guió canviat a Valencià.',
    printDocTitle: 'Guió complet del formador (Sergio)',
    deliverableBadgePrefix: 'Entregable:',
  },
};

const state = loadState();
let lang = normalizeLang(state.lang);

try {
  const params = new URLSearchParams(window.location.search);
  if (params.get('lang')) {
    lang = normalizeLang(params.get('lang'));
    state.lang = lang;
    saveState(state);
  }
} catch {
  // ignore
}

let selectedSessionId = 's1';
let activeStepIdx = 0;
let previewModality = state.profile?.modality || 'distancia_adultos';

const toastRegion = document.getElementById('toast-region');
const langBtns = document.querySelectorAll('[data-lang-btn]');
const modBtns = document.querySelectorAll('[data-tf-mod]');
const headerSub = document.getElementById('tf-header-sub');
const btnPrint = document.getElementById('tf-btn-print');
const btnOpenProjected = document.getElementById('tf-btn-open-projected');
const sessionsKicker = document.getElementById('tf-sessions-kicker');
const sessionTitle = document.getElementById('tf-session-title');
const sessionOverview = document.getElementById('tf-session-overview');
const sessionTabsEl = document.getElementById('tf-session-tabs');
const btnPrevStep = document.getElementById('tf-btn-prev-step');
const btnNextStep = document.getElementById('tf-btn-next-step');
const stepIndicator = document.getElementById('tf-step-indicator');
const lockKicker = document.getElementById('tf-lock-kicker');
const lockTitle = document.getElementById('tf-lock-title');
const lockHint = document.getElementById('tf-lock-hint');
const lockListEl = document.getElementById('tf-lock-list');
const modLabel = document.getElementById('tf-mod-label');
const modAdultosBtn = document.getElementById('tf-mod-adultos');
const modAdolescentesBtn = document.getElementById('tf-mod-adolescentes');
const scriptHeading = document.getElementById('tf-script-heading');
const stepsStackEl = document.getElementById('tf-steps-stack');
const cheatKicker = document.getElementById('tf-cheat-kicker');
const cheatTitle = document.getElementById('tf-cheat-title');
const cheatsheetBodyEl = document.getElementById('tf-cheatsheet-body');

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(message, isXp = false) {
  const el = document.createElement('div');
  el.className = `toast${isXp ? ' is-xp' : ''}`;
  el.textContent = message;
  toastRegion.appendChild(el);
  window.setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    el.style.transition = 'opacity 200ms ease, transform 200ms ease';
    window.setTimeout(() => el.remove(), 220);
  }, 3400);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

function buildParticipantUnlockUrl(code) {
  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  if (!isHttp) return code;
  const basePath = window.location.pathname.replace(/[^/]*$/, '');
  const langQuery = lang === 'va' ? '&lang=va' : '';
  return `${window.location.origin}${basePath}?abrir=${encodeURIComponent(code)}${langQuery}`;
}

function render() {
  const c = COPY[lang] || COPY.es;
  const { MISSIONS } = getLocalizedData(lang);
  const mission = MISSIONS.find((m) => m.id === selectedSessionId) || MISSIONS[0];
  const previewProfile = {
    ...(state.profile || {}),
    modality: previewModality,
    subject: lang === 'va' ? 'la teua matèria' : 'tu materia',
  };
  const mod = getModalityConfig(previewProfile, lang);

  document.documentElement.lang = lang === 'va' ? 'ca-ES-valencia' : 'es';
  document.title = c.pageTitle;

  langBtns.forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  modBtns.forEach((btn) => {
    const active = btn.dataset.tfMod === previewModality;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  headerSub.textContent = c.headerSub;
  btnPrint.textContent = c.btnPrint;
  btnOpenProjected.textContent = c.btnProjected;
  btnOpenProjected.href = lang === 'va' ? 'index.html?lang=va' : 'index.html';
  sessionsKicker.textContent = c.sessionsKicker;
  sessionTitle.textContent = mission.title;
  sessionOverview.textContent = mission.trainerScript?.overview || '';
  btnPrevStep.textContent = c.prevStep;
  btnNextStep.textContent = c.nextStep;
  btnPrevStep.disabled = activeStepIdx <= 0;
  btnNextStep.disabled = activeStepIdx >= PHASES.length - 1;
  stepIndicator.textContent = c.stepIndicator(activeStepIdx + 1);

  lockKicker.textContent = c.lockKicker;
  lockTitle.textContent = c.lockTitle;
  lockHint.textContent = c.lockHint;
  modLabel.textContent = c.modLabel;
  modAdultosBtn.textContent = c.modAdultos;
  modAdolescentesBtn.textContent = c.modAdolescentes;
  scriptHeading.textContent = c.scriptHeading;
  cheatKicker.textContent = c.cheatKicker;
  cheatTitle.textContent = `${c.cheatTitle} (${mod.shortLabel})`;

  // Session selector tabs
  sessionTabsEl.innerHTML = MISSIONS.map((m) => {
    const open = isSessionGloballyOpen(m.id);
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${m.id === mission.id}"
        class="trainer-session-tab ${m.id === mission.id ? 'is-active' : ''}"
        data-select-session="${m.id}"
      >
        <span>${open ? '🟢' : '🔒'}</span>
        <span>${escapeHtml(m.title)}</span>
      </button>
    `;
  }).join('');

  // Lock control list
  lockListEl.innerHTML = MISSIONS.map((m) => {
    const cfg = SESSION_RELEASE_CONFIG[m.id] || { open: true, unlockCode: '' };
    const open = isSessionGloballyOpen(m.id);
    if (open) {
      return `
        <div class="trainer-lock-row">
          <div>
            <strong>${escapeHtml(m.title)}</strong>
          </div>
          <span class="mission-status-pill is-done">${escapeHtml(c.openLabel)}</span>
        </div>
      `;
    }
    return `
      <div class="trainer-lock-row">
        <div>
          <strong>${escapeHtml(m.title)}</strong>
          <div class="trainer-lock-meta">
            <span>${escapeHtml(c.lockedLabel)}</span> ·
            <span class="trainer-code-chip">${escapeHtml(cfg.unlockCode)}</span>
          </div>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-copy-unlock="${m.id}">
          ${escapeHtml(c.copyLink)}
        </button>
      </div>
    `;
  }).join('');

  // 4 step cards
  stepsStackEl.innerHTML = PHASES.map((phaseKey, idx) => {
    const s = mission.trainerScript?.steps?.[phaseKey];
    if (!s) return '';
    const isCurrent = idx === activeStepIdx;
    return `
      <article class="trainer-big-step ${isCurrent ? 'is-current' : ''}" data-step-idx="${idx}" tabindex="0">
        <div class="trainer-big-step-head">
          <span class="trainer-script-label">
            ${isCurrent ? escapeHtml(c.nowPrefix) : ''}${escapeHtml(c.stepNames[phaseKey])}
          </span>
        </div>
        <div class="trainer-say-block">
          <strong>${escapeHtml(c.sayLabel)}</strong>
          <p>${escapeHtml(s.say)}</p>
        </div>
        <div class="trainer-ask-block">
          <strong>${escapeHtml(c.askLabel)}</strong>
          <p>${escapeHtml(s.ask)}</p>
        </div>
        <div class="trainer-watch-block">
          <strong>${escapeHtml(c.watchLabel)}</strong>
          <p>${escapeHtml(s.watchOut)}</p>
        </div>
      </article>
    `;
  }).join('');

  // Cheat sheet: Step 2 correct option + Step 3 prompt + Step 4 deliverable fields
  const correctOpt = mission.challenge.options.find((o) => o.correct) || mission.challenge.options[0];
  const promptReady = personalizeText(mission.practice.promptTemplate, previewProfile, lang);
  const fieldsList = mission.deliverable.fields
    .map((f) => `<li>${escapeHtml(f.label)}</li>`)
    .join('');

  cheatsheetBodyEl.innerHTML = `
    <div class="cheat-section">
      <h4>${escapeHtml(c.cheatChallengeTitle)}</h4>
      <div class="compare-box is-good">
        <p style="margin:0 0 0.4rem;"><strong>✓ ${escapeHtml(personalizeText(correctOpt.text, previewProfile, lang))}</strong></p>
        <p style="margin:0;font-size:0.84rem;color:var(--ink-secondary);"><em>${escapeHtml(c.cheatFeedbackPrefix)}</em> ${escapeHtml(personalizeText(correctOpt.feedback, previewProfile, lang))}</p>
      </div>
    </div>

    <div class="cheat-section">
      <h4>${escapeHtml(c.cheatPromptTitle)}</h4>
      <div class="prompt-box" id="tf-cheat-prompt">${escapeHtml(promptReady)}</div>
      <div class="hero-actions" style="margin-top:0.65rem;">
        <button type="button" class="btn btn-secondary btn-sm" id="tf-btn-copy-prompt">
          ${escapeHtml(c.cheatCopyPrompt)}
        </button>
        <a href="${ANTIGRAVITY_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-antigravity btn-sm">
          ${escapeHtml(c.cheatOpenAntigravity)}
        </a>
      </div>
    </div>

    <div class="cheat-section">
      <h4>${escapeHtml(c.cheatDeliverableTitle)}</h4>
      <p class="deliverable-chip" style="margin-bottom:0.55rem;">${escapeHtml(mission.deliverableBadge)}</p>
      <ul class="guide-list" style="margin-bottom:0;">${fieldsList}</ul>
    </div>
  `;
}

/* ---------- Events ---------- */

langBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = normalizeLang(btn.dataset.langBtn);
    if (next === lang) return;
    lang = next;
    state.lang = lang;
    saveState(state);
    render();
    showToast(COPY[lang].toastLangSwitched);
  });
});

modBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    previewModality = btn.dataset.tfMod;
    render();
  });
});

sessionTabsEl.addEventListener('click', (e) => {
  const tab = e.target.closest('[data-select-session]');
  if (!tab) return;
  selectedSessionId = tab.dataset.selectSession;
  activeStepIdx = 0;
  render();
});

btnPrevStep.addEventListener('click', () => {
  if (activeStepIdx > 0) {
    activeStepIdx -= 1;
    render();
  }
});

btnNextStep.addEventListener('click', () => {
  if (activeStepIdx < PHASES.length - 1) {
    activeStepIdx += 1;
    render();
  }
});

stepsStackEl.addEventListener('click', (e) => {
  const card = e.target.closest('[data-step-idx]');
  if (!card) return;
  activeStepIdx = Number(card.dataset.stepIdx) || 0;
  render();
});

lockListEl.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy-unlock]');
  if (!btn) return;
  const id = btn.dataset.copyUnlock;
  const mission = getLocalizedData(lang).MISSIONS.find((m) => m.id === id);
  const cfg = SESSION_RELEASE_CONFIG[id];
  if (!mission || !cfg?.unlockCode) return;

  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  const payload = buildParticipantUnlockUrl(cfg.unlockCode);
  const ok = await copyText(payload);
  const c = COPY[lang];
  showToast(
    ok
      ? isHttp
        ? c.toastLinkCopied(mission.shortTitle, cfg.unlockCode)
        : c.toastCodeCopied(mission.shortTitle, cfg.unlockCode)
      : c.toastCopyFailed,
    ok
  );
});

cheatsheetBodyEl.addEventListener('click', async (e) => {
  if (!e.target.closest('#tf-btn-copy-prompt')) return;
  const text = document.getElementById('tf-cheat-prompt')?.textContent || '';
  const ok = await copyText(text);
  showToast(ok ? COPY[lang].toastPromptCopied : COPY[lang].toastCopyFailed);
});

btnPrint.addEventListener('click', () => {
  const c = COPY[lang];
  const opened = openPrintableSheet(c.printDocTitle, getFullTrainerScriptHtml(lang), lang);
  if (!opened) showToast(c.toastPopupBlocked);
});

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link || link.getAttribute('href') !== ANTIGRAVITY_URL) return;
  const win = openAntigravityPopup(ANTIGRAVITY_URL);
  if (win) e.preventDefault();
});

render();
