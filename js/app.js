import {
  ANTIGRAVITY_URL,
  BADGES,
  MISSIONS,
  PROMPT_CARDS,
  PROMPT_CATEGORIES,
  SESSION_RELEASE_CONFIG,
} from './data.js';
import {
  DEFAULT_STATE,
  computeLevel,
  getChecklistProgress,
  getModalityConfig,
  getNextMissionId,
  getOpenMissions,
  getUnlockedStepIndex,
  isSessionGloballyOpen,
  isSessionOpen,
  loadState,
  personalizeText,
  recalculateXp,
  saveState,
  unlockSessionsByCode,
} from './state.js';
import { buildCrofPrompt } from './promptBuilder.js';
import {
  downloadTextFile,
  getDeliverableHtml,
  getDeliverableMarkdown,
  getDiplomaHtml,
  getFullTrainerScriptHtml,
  getPersonalizedPackMarkdown,
  getPocketGuideHtml,
  getPocketGuideMarkdown,
  getPrivacyChecklistHtml,
  getPrivacyChecklistMarkdown,
  openPrintableSheet,
} from './downloads.js';
import { createCompanion } from './companion.js';

const PHASES = ['guia', 'reto', 'aula', 'entrega'];
const TRAINER_STORAGE_KEY = 'aula_ia_quest_trainer_mode_v1';
const TRAINER_PASSCODE = 'sergio';

let state = loadState();
recalculateXp(state);

let activeView = 'ruta';
let activeMissionId = null;
let activeModalPhase = 'guia';
let selectedOptionIndex = null;
let activeCategory = 'Todas';
let libraryQuery = '';

let trainerMode = false;
let trainerDemoMode = false;
let trainerPreviewAllSessions = false;
let trainerDrawerOpen = false;
let trainerSelectedSessionId = 's1';

const companion = createCompanion({
  onNextStep: () => {
    const nextId = getNextMissionId(state, trainerPreviewAllSessions);
    if (!nextId) {
      const openCount = getOpenMissions(state, trainerPreviewAllSessions).length;
      switchView('laboratorio');
      companion.say(
        openCount < MISSIONS.length
          ? '¡Genial! Ya completaste las sesiones habilitadas por ahora. Mientras Sergio abre las siguientes, puedes practicar en el Laboratorio C-R-O-F.'
          : '¡Ya completaste todas las sesiones de este bloque! Usa el Laboratorio C-R-O-F para preparar tu próximo recurso real.',
        'celebrate'
      );
      return;
    }
    launchSession(nextId);
  },
});

/* ---------- DOM Elements ---------- */
const navTabs = document.querySelectorAll('.nav-tab');
const viewPanels = document.querySelectorAll('.view-panel');
const hudLevelNum = document.getElementById('hud-level-num');
const hudLevelName = document.getElementById('hud-level-name');
const hudXpText = document.getElementById('hud-xp-text');

const modalityBtns = document.querySelectorAll('[data-modality-btn]');
const profileSubjectInput = document.getElementById('profile-subject');
const profileTeacherInput = document.getElementById('profile-teacher-name');
const toggleAutoAntigravity = document.getElementById('toggle-auto-antigravity');
const btnSaveProfile = document.getElementById('btn-save-profile');
const btnStartNextMission = document.getElementById('btn-start-next-mission');
const btnGoLab = document.getElementById('btn-go-lab');

const missionsGrid = document.getElementById('missions-grid');
const badgesGrid = document.getElementById('badges-grid');
const badgesCountPill = document.getElementById('badges-count-pill');
const progressMissionsText = document.getElementById('progress-missions-text');
const progressPercentText = document.getElementById('progress-percent-text');
const progressFill = document.getElementById('progress-fill');
const progressBarEl = document.getElementById('progress-bar-el');

const missionModal = document.getElementById('mission-modal');
const modalMissionStep = document.getElementById('modal-mission-step');
const modalMissionTitle = document.getElementById('modal-mission-title');
const modalMissionBody = document.getElementById('modal-mission-body');
const modalTabs = document.querySelectorAll('.modal-tab');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnModalOpenAntigravity = document.getElementById('btn-modal-open-antigravity');

const trainerBar = document.getElementById('trainer-bar');
const trainerDrawer = document.getElementById('trainer-drawer');
const trainerDrawerTitle = document.getElementById('trainer-drawer-title');
const trainerDrawerBody = document.getElementById('trainer-drawer-body');
const btnTrainerToggleDrawer = document.getElementById('btn-trainer-toggle-drawer');
const btnCloseTrainerDrawer = document.getElementById('btn-close-trainer-drawer');
const toggleTrainerDemo = document.getElementById('toggle-trainer-demo');
const btnTrainerPrint = document.getElementById('btn-trainer-print');
const btnTrainerExit = document.getElementById('btn-trainer-exit');
const btnOpenTrainerLogin = document.getElementById('btn-open-trainer-login');

const labForm = document.getElementById('prompt-lab-form');
const labType = document.getElementById('lab-type');
const labModality = document.getElementById('lab-modality');
const labSubject = document.getElementById('lab-subject');
const labTopic = document.getElementById('lab-topic');
const labDuration = document.getElementById('lab-duration');
const labFormat = document.getElementById('lab-format');
const labExtra = document.getElementById('lab-extra');
const labOutput = document.getElementById('lab-output');
const btnLabCopy = document.getElementById('btn-lab-copy');
const btnLabSave = document.getElementById('btn-lab-save');
const btnLabDownload = document.getElementById('btn-lab-download');
const savedPromptsList = document.getElementById('saved-prompts-list');

const libContextEcho = document.getElementById('lib-context-echo');
const libraryFilters = document.getElementById('library-filters');
const librarySearch = document.getElementById('library-search');
const libraryGrid = document.getElementById('library-grid');

const toastRegion = document.getElementById('toast-region');

/* ---------- Helpers ---------- */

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
    // Fallback below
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

function openAntigravityWorkspace(fromAutoStart = false) {
  const win = window.open(ANTIGRAVITY_URL, '_blank', 'noopener,noreferrer');
  if (!win && fromAutoStart) {
    showToast('Tu navegador bloqueó la pestaña automática: pulsa «Abrir Antigravity ↗» arriba.');
  } else if (win && fromAutoStart) {
    showToast('Google Antigravity abierto en otra pestaña para ir practicando.');
  }
}

function persistAndRender() {
  recalculateXp(state);
  saveState(state);
  renderHud();
  renderRoute();
  renderLibrary();
  renderSavedPrompts();
}

/* ---------- Navigation ---------- */

function switchView(viewName) {
  const valid = ['ruta', 'laboratorio', 'biblioteca', 'descargas'];
  activeView = valid.includes(viewName) ? viewName : 'ruta';

  navTabs.forEach((tab) => {
    const isActive = tab.dataset.view === activeView;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-current', isActive ? 'page' : 'false');
  });

  viewPanels.forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === `view-${activeView}`);
  });

  if (window.location.hash !== `#${activeView}`) {
    history.replaceState(null, '', `#${activeView}`);
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  companion.onViewChange(activeView, state.profile);
}

/* ---------- HUD & Profile ---------- */

function syncProfileInputs() {
  const mod = getModalityConfig(state.profile);
  modalityBtns.forEach((btn) => {
    const active = btn.dataset.modalityBtn === mod.id;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  profileSubjectInput.value = state.profile.subject;
  profileTeacherInput.value = state.profile.teacherName;
  if (toggleAutoAntigravity) toggleAutoAntigravity.checked = state.autoOpenAntigravity;
  if (btnModalOpenAntigravity) btnModalOpenAntigravity.href = ANTIGRAVITY_URL;
  labModality.value = mod.id;
  labSubject.value = state.profile.subject;
  libContextEcho.textContent = `${mod.shortLabel} · ${state.profile.subject || 'Tu materia'}`;
  updateLabOutput();
}

function renderHud() {
  const { current, next } = computeLevel(state.xp);
  hudLevelNum.textContent = String(current.level);
  hudLevelName.textContent = current.title;
  const nextInfo = next ? ` (sig. ${next.minXp})` : ' · ¡Nivel máx.!';
  hudXpText.textContent = `${state.xp} XP · ${state.unlockedBadges.length}/${BADGES.length} insignias`;
  hudLevelNum.title = `Nivel ${current.level}: ${current.title}${nextInfo}`;
}

/* ---------- Route View (Guided Sessions & Badges) ---------- */

function renderRoute() {
  const openMissions = getOpenMissions(state, trainerPreviewAllSessions);
  const completedOpenCount = openMissions.filter((m) => state.completedMissions.includes(m.id)).length;
  const lockedCount = MISSIONS.length - openMissions.length;
  const denom = Math.max(1, openMissions.length);
  const percent = Math.round((completedOpenCount / denom) * 100);

  if (lockedCount > 0) {
    progressMissionsText.textContent = `${completedOpenCount} de ${openMissions.length} ${
      openMissions.length === 1 ? 'sesión abierta completada' : 'sesiones abiertas completadas'
    } · ${lockedCount} próximamente`;
  } else {
    progressMissionsText.textContent = `${completedOpenCount} de ${MISSIONS.length} sesiones completadas`;
  }
  progressPercentText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  progressBarEl.setAttribute('aria-valuenow', String(percent));

  const nextId = getNextMissionId(state, trainerPreviewAllSessions);
  const nextMission = MISSIONS.find((m) => m.id === nextId);
  const firstOpen = openMissions[0] || MISSIONS[0];
  if (!nextMission) {
    btnStartNextMission.textContent = `Repasar: ${firstOpen.shortTitle}`;
  } else if (completedOpenCount > 0) {
    btnStartNextMission.textContent = `Continuar: ${nextMission.shortTitle}`;
  } else {
    btnStartNextMission.textContent = `Empezar: ${nextMission.shortTitle}`;
  }

  missionsGrid.innerHTML = MISSIONS.map((m) => {
    const open = isSessionOpen(state, m.id, trainerPreviewAllSessions);
    const previewOnly =
      trainerPreviewAllSessions && !isSessionOpen(state, m.id, false);
    const done = state.completedMissions.includes(m.id);
    const unlockedIdx = getUnlockedStepIndex(state, m.id, false);
    const totalXp = m.xpChallenge + m.xpPractice;

    if (!open) {
      return `
        <article class="mission-card is-locked-session" aria-label="${escapeHtml(m.title)} (bloqueada)">
          <div class="mission-top">
            <span class="mission-step-tag">🔒 Bloqueada</span>
            <span class="mission-status-pill is-locked">Próximamente</span>
          </div>
          <h3 class="mission-title">${escapeHtml(m.title)}</h3>
          <p class="mission-desc">${escapeHtml(m.shortDesc)}</p>
          <p class="mission-lock-note">
            <span>🔒</span>
            <span>Esta sesión se habilitará cuando Sergio lo indique durante la formación.</span>
          </p>
          <div class="mission-footer">
            <div class="mission-meta">
              <span class="mission-xp">+${totalXp} XP</span>
              <span>Pendiente de apertura</span>
            </div>
            <div class="mission-lock-actions">
              <button
                type="button"
                class="btn btn-ghost btn-sm"
                data-unlock-mission="${m.id}"
                id="btn-unlock-${m.id}"
              >
                Introducir clave
              </button>
            </div>
          </div>
        </article>
      `;
    }

    let statusText = 'Paso 1 de 4';
    let statusClass = '';
    if (done) {
      statusText = 'Entregada y completada ✓';
      statusClass = 'is-done';
    } else if (unlockedIdx > 0) {
      statusText = `En curso · Paso ${unlockedIdx + 1} de 4`;
      statusClass = 'is-progress';
    } else if (previewOnly) {
      statusText = 'Vista previa formador';
      statusClass = 'is-progress';
    }

    return `
      <article class="mission-card ${done ? 'is-completed' : ''}">
        <div class="mission-top">
          <span class="mission-step-tag">${previewOnly ? '👁 Vista previa · 4 pasos' : 'Sesión guiada · 4 pasos'}</span>
          <span class="mission-status-pill ${statusClass}">${statusText}</span>
        </div>
        <h3 class="mission-title">${escapeHtml(m.title)}</h3>
        <p class="mission-desc">${escapeHtml(m.shortDesc)}</p>
        <p class="deliverable-chip">${escapeHtml(m.deliverableBadge)}</p>
        <div class="mission-footer">
          <div class="mission-meta">
            <span class="mission-xp">+${totalXp} XP</span>
            <span>4 pasos en orden → Entrega</span>
          </div>
          <button
            type="button"
            class="btn ${done ? 'btn-secondary' : 'btn-primary'} btn-sm"
            data-open-mission="${m.id}"
            id="btn-open-${m.id}"
          >
            ${done ? 'Repasar' : unlockedIdx > 0 ? 'Continuar sesión' : 'Iniciar sesión'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  badgesCountPill.textContent = `${state.unlockedBadges.length} / ${BADGES.length} conseguidas`;
  badgesGrid.innerHTML = BADGES.map((b) => {
    const unlocked = state.unlockedBadges.includes(b.id);
    return `
      <div class="badge-item ${unlocked ? 'is-unlocked' : 'is-locked'}">
        <div class="badge-icon" aria-hidden="true">${b.icon}</div>
        <div class="badge-name">${escapeHtml(b.name)}</div>
        <div class="badge-caption">${escapeHtml(b.caption)}</div>
      </div>
    `;
  }).join('');
}

/* ---------- Guided Sequential Session Modal ---------- */

function launchSession(missionId) {
  if (!isSessionOpen(state, missionId, trainerPreviewAllSessions)) {
    showToast('Esta sesión aún está bloqueada hasta que Sergio la habilite.');
    return;
  }
  if (state.autoOpenAntigravity) {
    openAntigravityWorkspace(true);
  }
  const done = state.completedMissions.includes(missionId);
  const unlockedIdx = getUnlockedStepIndex(state, missionId, trainerDemoMode);
  const initialPhase = done ? 'guia' : PHASES[Math.min(unlockedIdx, PHASES.length - 1)];
  openMissionModal(missionId, initialPhase);
}

function openMissionModal(missionId, initialPhase = 'guia') {
  if (!isSessionOpen(state, missionId, trainerPreviewAllSessions)) {
    showToast('Esta sesión aún está bloqueada hasta que Sergio la habilite.');
    return;
  }
  const mission = MISSIONS.find((m) => m.id === missionId);
  if (!mission) return;

  activeMissionId = missionId;
  trainerSelectedSessionId = missionId;
  activeModalPhase = initialPhase;
  selectedOptionIndex = null;

  modalMissionStep.textContent = `${mission.shortTitle} · ${getModalityConfig(state.profile).shortLabel}`;
  modalMissionTitle.textContent = mission.title;

  missionModal.classList.add('is-open');
  missionModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  renderMissionModalPhase();
  renderTrainerDrawer();
  companion.onMissionPhase(missionId, initialPhase);
  btnCloseModal.focus();
}

function closeMissionModal() {
  missionModal.classList.remove('is-open');
  missionModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeMissionId = null;
  renderTrainerDrawer();
}

function updateStepperTabs(missionId) {
  const unlockedIdx = getUnlockedStepIndex(state, missionId, trainerDemoMode);
  const done = state.completedMissions.includes(missionId);
  const labels = [
    '1. Idea clave',
    '2. Reto guiado',
    '3. Práctica en Antigravity',
    '4. Entrega final',
  ];

  modalTabs.forEach((tab, idx) => {
    const phase = tab.dataset.phase;
    const isActive = phase === activeModalPhase;
    const isLocked = idx > unlockedIdx;
    const isStepDone =
      done ||
      (idx === 0 && state.readGuides.includes(missionId)) ||
      (idx === 1 && state.completedChallenges.includes(missionId)) ||
      (idx === 2 && getChecklistProgress(state, missionId).isDone);

    tab.classList.toggle('is-active', isActive);
    tab.classList.toggle('is-locked', isLocked);
    tab.classList.toggle('is-done', isStepDone && !isActive);
    tab.setAttribute('aria-selected', String(isActive));
    tab.setAttribute('aria-disabled', String(isLocked));

    const prefix = isLocked ? '🔒 ' : isStepDone ? '✓ ' : '';
    tab.textContent = `${prefix}${labels[idx]}`;
  });
}

function renderMissionModalPhase() {
  const mission = MISSIONS.find((m) => m.id === activeMissionId);
  if (!mission) return;
  const mod = getModalityConfig(state.profile);

  updateStepperTabs(mission.id);
  renderTrainerDrawer();

  // PASO 1: Idea clave + apertura Antigravity
  if (activeModalPhase === 'guia') {
    const before = personalizeText(mission.guide.beforePrompt, state.profile);
    const after = personalizeText(mission.guide.afterPrompt, state.profile);
    const bulletsHtml = mission.guide.bullets
      .map((item) => `<li>${escapeHtml(personalizeText(item, state.profile))}</li>`)
      .join('');

    modalMissionBody.innerHTML = `
      <div class="antigravity-banner">
        <span><strong>Paso 1 de 4 · En marcha:</strong> Esta sesión se trabaja paso a paso con <strong>Google Antigravity</strong> abierto en otra pestaña.</span>
        <a href="${ANTIGRAVITY_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          Abrir Antigravity ↗
        </a>
      </div>
      <div class="guide-block">
        <h3>Idea clave de la sesión</h3>
        <p>${escapeHtml(personalizeText(mission.guide.intro, state.profile))}</p>
        <ul class="guide-list">${bulletsHtml}</ul>
      </div>
      <div class="guide-block">
        <h3>Antes vs. Después (${escapeHtml(mod.shortLabel)})</h3>
        <div class="compare-grid">
          <div class="compare-box is-bad">
            <span class="compare-label">Petición mejorable</span>
            <p style="margin:0;">«${escapeHtml(before)}»</p>
          </div>
          <div class="compare-box is-good">
            <span class="compare-label">Petición pedagógica clara</span>
            <p style="margin:0;">«${escapeHtml(after)}»</p>
          </div>
        </div>
      </div>
      <div class="modal-footer-bar">
        <button type="button" class="btn btn-primary" id="btn-confirm-step1">
          Entendido → Desbloquear Paso 2 (Reto guiado)
        </button>
      </div>
    `;
    return;
  }

  // PASO 2: Reto guiado (+50 XP) -> desbloquea Paso 3
  if (activeModalPhase === 'reto') {
    const alreadySolved = state.completedChallenges.includes(mission.id);
    const scenario = personalizeText(mission.challenge.scenario, state.profile);

    const optionsHtml = mission.challenge.options
      .map((opt, idx) => {
        const text = personalizeText(opt.text, state.profile);
        let cls = 'option-btn';
        if (selectedOptionIndex === idx) {
          cls += opt.correct ? ' is-correct' : ' is-wrong';
        } else if (alreadySolved && opt.correct && selectedOptionIndex === null) {
          cls += ' is-correct';
        }
        return `
          <button type="button" class="${cls}" data-option-index="${idx}" id="challenge-opt-${idx}">
            ${escapeHtml(text)}
          </button>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (selectedOptionIndex !== null) {
      const chosen = mission.challenge.options[selectedOptionIndex];
      feedbackHtml = `
        <div class="feedback-banner ${chosen.correct ? 'is-success' : 'is-retry'}" role="status">
          <strong>${chosen.correct ? '¡Reto superado!' : 'Buen intento — revisemos por qué:'}</strong>
          ${escapeHtml(personalizeText(chosen.feedback, state.profile))}
        </div>
      `;
    } else if (alreadySolved) {
      feedbackHtml = `
        <div class="feedback-banner is-success" role="status">
          <strong>Reto superado (+${mission.xpChallenge} XP).</strong> Ya tienes desbloqueado el Paso 3.
        </div>
      `;
    }

    const canAdvance = alreadySolved || trainerDemoMode;
    modalMissionBody.innerHTML = `
      <div class="challenge-scenario">
        <strong style="display:block;margin-bottom:0.35rem;">Paso 2 de 4 · Situación práctica (${escapeHtml(mod.shortLabel)})</strong>
        <p style="margin:0;">${escapeHtml(scenario)}</p>
      </div>
      <div class="challenge-options">${optionsHtml}</div>
      ${feedbackHtml}
      <div class="modal-footer-bar">
        <button type="button" class="btn btn-ghost btn-sm" data-next-phase="guia">← Paso 1</button>
        <button type="button" class="btn btn-primary" data-next-phase="aula" id="btn-go-practice" ${canAdvance ? '' : 'disabled'}>
          ${canAdvance ? 'Pasar al Paso 3: Práctica en Antigravity →' : 'Acierta el reto para desbloquear el Paso 3'}
        </button>
      </div>
    `;
    return;
  }

  // PASO 3: Práctica guiada en Antigravity -> checklist completa desbloquea Paso 4
  if (activeModalPhase === 'aula') {
    const promptReady = personalizeText(mission.practice.promptTemplate, state.profile);
    const { checked, total, isDone } = getChecklistProgress(state, mission.id);
    const canDeliver = isDone || trainerDemoMode;

    const checklistHtml = mission.practice.checklist
      .map(
        (item, idx) => `
        <label class="check-item">
          <input type="checkbox" class="practice-check" data-check-idx="${idx}" ${checked.includes(idx) ? 'checked' : ''} />
          <span>${escapeHtml(item)}</span>
        </label>
      `
      )
      .join('');

    modalMissionBody.innerHTML = `
      <div class="guide-block">
        <h3>Paso 3 de 4 · Experimenta en Google Antigravity</h3>
        <p>${escapeHtml(mission.practice.goal)}</p>
        <div class="prompt-box" id="mission-practice-prompt">${escapeHtml(promptReady)}</div>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btn-copy-mission-prompt">
            1. Copiar prompt guiado
          </button>
          <a href="${ANTIGRAVITY_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-antigravity btn-sm">
            2. Ir a Google Antigravity ↗
          </a>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-send-to-lab">
            Ajustar en Laboratorio
          </button>
        </div>
      </div>
      <div class="guide-block">
        <h3>Marca cada paso al completarlo (${checked.length}/${total})</h3>
        <div class="practice-checklist">${checklistHtml}</div>
      </div>
      <div class="modal-footer-bar">
        <button type="button" class="btn btn-ghost btn-sm" data-next-phase="reto">← Paso 2</button>
        <button type="button" class="btn btn-sage" data-next-phase="entrega" id="btn-go-deliverable" ${canDeliver ? '' : 'disabled'}>
          ${canDeliver ? 'Ir al Paso 4: Generar producto entregable →' : `Marca los ${total} pasos para desbloquear la entrega (${checked.length}/${total})`}
        </button>
      </div>
    `;
    return;
  }

  // PASO 4: Producto final entregable (+100 XP y desbloquear insignia)
  const deliv = mission.deliverable;
  const savedVals = state.deliverables?.[mission.id] || {};
  const missionDone = state.completedMissions.includes(mission.id);
  const badge = BADGES.find((b) => b.id === mission.badgeId);
  const hasMinContent =
    (savedVals.topic || '').trim().length >= 3 && (savedVals.output || '').trim().length >= 5;
  const canComplete = hasMinContent || missionDone || trainerDemoMode;

  const fieldsHtml = deliv.fields
    .map((f) => {
      const val = savedVals[f.id] || '';
      if (f.multiline) {
        return `
          <div class="form-group">
            <label for="deliv-${f.id}" class="form-label">${escapeHtml(f.label)}</label>
            <textarea
              id="deliv-${f.id}"
              class="textarea deliverable-input"
              data-deliv-field="${f.id}"
              placeholder="${escapeHtml(f.placeholder)}"
            >${escapeHtml(val)}</textarea>
          </div>
        `;
      }
      return `
        <div class="form-group">
          <label for="deliv-${f.id}" class="form-label">${escapeHtml(f.label)}</label>
          <input
            type="text"
            id="deliv-${f.id}"
            class="input deliverable-input"
            data-deliv-field="${f.id}"
            value="${escapeHtml(val)}"
            placeholder="${escapeHtml(f.placeholder)}"
          />
        </div>
      `;
    })
    .join('');

  modalMissionBody.innerHTML = `
    <div class="guide-block">
      <h3>Paso 4 de 4 · ${escapeHtml(deliv.title)}</h3>
      <p>${escapeHtml(deliv.description)}</p>
      <div class="deliverable-card form-stack">
        ${fieldsHtml}
        <div class="deliverable-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-deliv-print">
            Abrir ficha entregable (PDF / Imprimir)
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-deliv-md">
            Descargar entrega (.md)
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-deliv-copy">
            Copiar texto para el aula virtual
          </button>
        </div>
      </div>
    </div>
    <div class="modal-footer-bar">
      <button type="button" class="btn btn-ghost btn-sm" data-next-phase="aula">← Paso 3</button>
      <button
        type="button"
        class="btn btn-sage"
        id="btn-complete-mission"
        ${missionDone || !canComplete ? 'disabled' : ''}
      >
        ${
          missionDone
            ? `Sesión completada · Insignia «${escapeHtml(badge?.name || '')}» ✓`
            : canComplete
            ? `Completar sesión (+${mission.xpPractice} XP y desbloquear insignia)`
            : 'Rellena al menos los puntos 1 y 2 para completar'
        }
      </button>
    </div>
  `;
}

/* ---------- Private Trainer Mode (Only for Sergio) ---------- */

function syncTrainerUi() {
  if (!trainerBar || !trainerDrawer) return;
  const drawerVisible = trainerMode && trainerDrawerOpen;
  trainerBar.hidden = !trainerMode;
  trainerDrawer.hidden = !drawerVisible;
  document.body.classList.toggle('has-trainer-drawer', drawerVisible);
  if (toggleTrainerDemo) toggleTrainerDemo.checked = trainerDemoMode;
  if (btnTrainerToggleDrawer) {
    btnTrainerToggleDrawer.textContent = trainerDrawerOpen
      ? 'Ocultar guion'
      : 'Ver guion paso a paso';
  }
  renderTrainerDrawer();
  if (activeMissionId) {
    updateStepperTabs(activeMissionId);
  }
}

function renderTrainerDrawer() {
  if (!trainerMode || !trainerDrawerOpen || !trainerDrawerBody) return;
  const sessionId = activeMissionId || trainerSelectedSessionId || 's1';
  const mission = MISSIONS.find((m) => m.id === sessionId) || MISSIONS[0];
  const currentStepKey = activeMissionId ? activeModalPhase : 'guia';

  trainerDrawerTitle.textContent = mission.title;

  const pillsHtml = MISSIONS.map(
    (m) => `
    <button
      type="button"
      class="trainer-session-pill ${m.id === mission.id ? 'is-active' : ''}"
      data-trainer-session="${m.id}"
    >
      ${escapeHtml(m.shortTitle)}
    </button>
  `
  ).join('');

  const stepTitles = {
    guia: 'Paso 1 · Idea clave y Antigravity',
    reto: 'Paso 2 · Reto guiado',
    aula: 'Paso 3 · Práctica en Antigravity',
    entrega: 'Paso 4 · Producto entregable',
  };

  const stepsHtml = PHASES.map((key) => {
    const s = mission.trainerScript?.steps?.[key];
    if (!s) return '';
    const isCurrent = activeMissionId && currentStepKey === key;
    return `
      <div class="trainer-script-card ${isCurrent ? 'is-current' : ''}">
        <span class="trainer-script-label">${isCurrent ? '● AHORA · ' : ''}${escapeHtml(stepTitles[key])}</span>
        <p><strong>Qué decir:</strong> ${escapeHtml(s.say)}</p>
        <p><strong>Lanza al grupo:</strong> ${escapeHtml(s.ask)}</p>
        <p class="trainer-script-watch"><strong>Ojo / dudas:</strong> ${escapeHtml(s.watchOut)}</p>
      </div>
    `;
  }).join('');

  const lockRowsHtml = MISSIONS.map((m) => {
    const cfg = SESSION_RELEASE_CONFIG[m.id] || { open: true, unlockCode: '' };
    const globallyOpen = isSessionGloballyOpen(m.id);
    if (globallyOpen) {
      return `
        <div class="trainer-lock-row">
          <span><strong>${escapeHtml(m.shortTitle)}</strong></span>
          <span style="color:var(--accent-sage);font-weight:700;">Abierta</span>
        </div>
      `;
    }
    return `
      <div class="trainer-lock-row">
        <span><strong>${escapeHtml(m.shortTitle)}</strong> · <span class="trainer-code-chip">${escapeHtml(cfg.unlockCode)}</span></span>
        <button type="button" class="btn btn-secondary btn-sm" style="padding:0.2rem 0.55rem;font-size:0.72rem;" data-copy-unlock-link="${m.id}">
          Copiar enlace
        </button>
      </div>
    `;
  }).join('');

  trainerDrawerBody.innerHTML = `
    <div class="trainer-lock-panel">
      <p class="trainer-lock-title">🔒 Control de apertura de sesiones</p>
      ${lockRowsHtml}
      <label class="trainer-preview-toggle">
        <input type="checkbox" id="toggle-trainer-preview-locked" ${trainerPreviewAllSessions ? 'checked' : ''} />
        <span>Ver sesiones bloqueadas en mi pantalla (vista previa)</span>
      </label>
    </div>
    <div class="trainer-session-pills">${pillsHtml}</div>
    <p style="margin:0 0 0.5rem;"><strong>Enfoque general:</strong> ${escapeHtml(mission.trainerScript?.overview || '')}</p>
    ${stepsHtml}
  `;

  const currentCard = trainerDrawerBody.querySelector('.trainer-script-card.is-current');
  if (currentCard) {
    currentCard.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
}

function activateTrainerMode(openDrawer = true) {
  trainerMode = true;
  trainerDrawerOpen = openDrawer;
  try {
    sessionStorage.setItem(TRAINER_STORAGE_KEY, '1');
  } catch {
    // ignore
  }
  syncTrainerUi();
  showToast('Modo Formador activado (solo visible en tu navegador).', true);
}

function promptTrainerAccess() {
  if (trainerMode) {
    trainerDrawerOpen = !trainerDrawerOpen;
    syncTrainerUi();
    return;
  }
  const entered = window.prompt('Acceso privado del formador — introduce la clave:');
  if (entered === null) return;
  if (entered.trim().toLowerCase() === TRAINER_PASSCODE) {
    activateTrainerMode(true);
  } else {
    showToast('Clave incorrecta.');
  }
}

/* ---------- Prompt Laboratory ---------- */

function updateLabOutput() {
  const result = buildCrofPrompt({
    type: labType.value,
    modality: labModality.value,
    subject: labSubject.value,
    topic: labTopic.value,
    duration: labDuration.value,
    format: labFormat.value,
    extra: labExtra.value,
  });
  labOutput.textContent = result;
}

function grantLabBonusIfNeeded() {
  let awarded = false;
  if (!state.labUsedBonus) {
    state.labUsedBonus = true;
    awarded = true;
  }
  if (!state.unlockedBadges.includes('lab')) {
    state.unlockedBadges.push('lab');
    awarded = true;
  }
  if (awarded) {
    persistAndRender();
    showToast('¡+25 XP e insignia «Tallerista C-R-O-F» desbloqueada!', true);
    companion.say(
      '¡Genial! Has creado tu primer prompt en el Laboratorio (+25 XP) e insignia «Tallerista C-R-O-F».',
      'celebrate',
      { forceOpen: true }
    );
  }
}

function renderSavedPrompts() {
  if (state.savedPrompts.length === 0) {
    savedPromptsList.innerHTML = `
      <div class="panel-card" style="grid-column:1 / -1;text-align:center;color:var(--ink-muted);">
        Todavía no has guardado prompts propios. Usa «Guardar en mi cuaderno» arriba para conservar tus favoritos del curso.
      </div>
    `;
    return;
  }

  savedPromptsList.innerHTML = state.savedPrompts
    .map(
      (item) => `
      <article class="prompt-card">
        <div class="prompt-card-head">
          <span class="prompt-cat">${escapeHtml(item.meta)}</span>
          <button type="button" class="btn btn-ghost btn-sm" data-delete-saved="${item.id}" aria-label="Eliminar prompt guardado">
            Eliminar
          </button>
        </div>
        <h4 class="prompt-card-title">${escapeHtml(item.title)}</h4>
        <div class="prompt-box">${escapeHtml(item.text)}</div>
        <div class="prompt-card-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-copy-saved="${item.id}">
            Copiar
          </button>
        </div>
      </article>
    `
    )
    .join('');
}

/* ---------- Prompt Library ---------- */

function renderLibrary() {
  const mod = getModalityConfig(state.profile);
  libContextEcho.textContent = `${mod.shortLabel} · ${state.profile.subject || 'Tu materia'}`;

  libraryFilters.innerHTML = PROMPT_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="chip ${activeCategory === cat ? 'is-active' : ''}"
        data-category="${escapeHtml(cat)}"
      >
        ${escapeHtml(cat)}
      </button>
    `
  ).join('');

  const q = libraryQuery.trim().toLowerCase();
  const filtered = PROMPT_CARDS.filter((card) => {
    if (activeCategory === 'Favoritas' && !state.favoritePrompts.includes(card.id)) return false;
    if (activeCategory !== 'Todas' && activeCategory !== 'Favoritas' && card.category !== activeCategory) {
      return false;
    }
    if (!q) return true;
    const personalized = personalizeText(card.template, state.profile).toLowerCase();
    return (
      card.title.toLowerCase().includes(q) ||
      card.tip.toLowerCase().includes(q) ||
      card.category.toLowerCase().includes(q) ||
      personalized.includes(q)
    );
  });

  if (filtered.length === 0) {
    libraryGrid.innerHTML = `
      <div class="panel-card" style="grid-column:1 / -1;text-align:center;color:var(--ink-muted);">
        No hay tarjetas que coincidan con ese filtro. Prueba otra categoría o limpia el buscador.
      </div>
    `;
    return;
  }

  libraryGrid.innerHTML = filtered
    .map((card) => {
      const isFav = state.favoritePrompts.includes(card.id);
      const personalized = personalizeText(card.template, state.profile);
      return `
        <article class="prompt-card">
          <div class="prompt-card-head">
            <span class="prompt-cat">${escapeHtml(card.category)}</span>
            <button
              type="button"
              class="fav-btn ${isFav ? 'is-fav' : ''}"
              data-toggle-fav="${card.id}"
              aria-label="${isFav ? 'Quitar de favoritas' : 'Marcar como favorita'}"
              title="${isFav ? 'En favoritas' : 'Guardar en favoritas'}"
            >
              ${isFav ? '★' : '☆'}
            </button>
          </div>
          <h3 class="prompt-card-title">${escapeHtml(card.title)}</h3>
          <p class="prompt-card-tip">${escapeHtml(card.tip)}</p>
          <div class="prompt-box">${escapeHtml(personalized)}</div>
          <div class="prompt-card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-copy-card="${card.id}">
              Copiar prompt
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ---------- Event Listeners ---------- */

navTabs.forEach((tab) => {
  tab.addEventListener('click', () => switchView(tab.dataset.view));
});

document.getElementById('brand-home-link').addEventListener('click', (e) => {
  e.preventDefault();
  switchView('ruta');
});

btnStartNextMission.addEventListener('click', () => {
  const nextId = getNextMissionId(state, trainerPreviewAllSessions);
  const firstOpen = getOpenMissions(state, trainerPreviewAllSessions)[0] || MISSIONS[0];
  launchSession(nextId || firstOpen.id);
});

btnGoLab.addEventListener('click', () => switchView('laboratorio'));

modalityBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextMod = btn.dataset.modalityBtn;
    if (state.profile.modality === nextMod) return;
    state.profile.modality = nextMod;
    syncProfileInputs();
    persistAndRender();
    const mod = getModalityConfig(state.profile);
    showToast(`Modo cambiado a: ${mod.shortLabel}`);
    companion.say(
      `¡Cambiado! Todos los ejemplos, retos y tarjetas ya están adaptados a «${mod.fullLabel}».`,
      'idea'
    );
  });
});

if (toggleAutoAntigravity) {
  toggleAutoAntigravity.addEventListener('change', () => {
    state.autoOpenAntigravity = toggleAutoAntigravity.checked;
    saveState(state);
  });
}

btnSaveProfile.addEventListener('click', () => {
  state.profile.subject = profileSubjectInput.value.trim() || 'Tu materia';
  state.profile.teacherName = profileTeacherInput.value.trim();
  syncProfileInputs();
  persistAndRender();
  const mod = getModalityConfig(state.profile);
  showToast('Perfil docente aplicado a todas las sesiones y tarjetas.');
  companion.say(
    `¡Genial! Todo adaptado a ${mod.shortLabel} en ${state.profile.subject}.`,
    'celebrate'
  );
});

missionsGrid.addEventListener('click', (e) => {
  const unlockBtn = e.target.closest('[data-unlock-mission]');
  if (unlockBtn) {
    const missionId = unlockBtn.dataset.unlockMission;
    const mission = MISSIONS.find((m) => m.id === missionId);
    if (!mission) return;
    const entered = window.prompt(
      `Introduce la clave de apertura que te ha dado Sergio para «${mission.title}»:`
    );
    if (entered === null) return;
    const matched = unlockSessionsByCode(state, entered, missionId);
    if (matched.length > 0) {
      persistAndRender();
      showToast(`¡Sesión «${mission.title}» desbloqueada!`, true);
      companion.say(
        `¡Abierta! Ya puedes entrar en «${mission.title}» cuando quieras.`,
        'celebrate',
        { forceOpen: true }
      );
    } else {
      showToast('Clave no válida para esta sesión. Pídesela a Sergio cuando la abra.');
    }
    return;
  }

  const btn = e.target.closest('[data-open-mission]');
  if (!btn) return;
  launchSession(btn.dataset.openMission);
});

btnCloseModal.addEventListener('click', closeMissionModal);

missionModal.addEventListener('click', (e) => {
  if (e.target === missionModal) closeMissionModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && missionModal.classList.contains('is-open')) {
    closeMissionModal();
  }
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'g') {
    e.preventDefault();
    promptTrainerAccess();
  }
});

modalTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => {
    if (!activeMissionId) return;
    const unlockedIdx = getUnlockedStepIndex(state, activeMissionId, trainerDemoMode);
    if (idx > unlockedIdx) {
      showToast(`Completa primero el Paso ${unlockedIdx + 1} para seguir el orden de la sesión.`);
      return;
    }
    activeModalPhase = tab.dataset.phase;
    selectedOptionIndex = null;
    renderMissionModalPhase();
    companion.onMissionPhase(activeMissionId, activeModalPhase);
  });
});

/* Modal body interactions (Steps 1-4) */
modalMissionBody.addEventListener('change', (e) => {
  const chk = e.target.closest('.practice-check');
  if (!chk || !activeMissionId) return;
  const idx = Number(chk.dataset.checkIdx);
  const current = Array.isArray(state.sessionChecklists[activeMissionId])
    ? [...state.sessionChecklists[activeMissionId]]
    : [];
  if (chk.checked) {
    if (!current.includes(idx)) current.push(idx);
  } else {
    const pos = current.indexOf(idx);
    if (pos >= 0) current.splice(pos, 1);
  }
  state.sessionChecklists[activeMissionId] = current;
  persistAndRender();
  renderMissionModalPhase();
  const prog = getChecklistProgress(state, activeMissionId);
  if (prog.isDone) {
    companion.say(
      '¡Práctica completada! Ya tienes desbloqueado el Paso 4 para generar tu producto entregable.',
      'celebrate'
    );
  }
});

modalMissionBody.addEventListener('input', (e) => {
  const fieldEl = e.target.closest('.deliverable-input');
  if (!fieldEl || !activeMissionId) return;
  const fieldId = fieldEl.dataset.delivField;
  if (!state.deliverables[activeMissionId]) {
    state.deliverables[activeMissionId] = {};
  }
  state.deliverables[activeMissionId][fieldId] = fieldEl.value;
  saveState(state);

  // Live enable/disable completion button without re-rendering inputs and losing focus
  const mission = MISSIONS.find((m) => m.id === activeMissionId);
  const completeBtn = document.getElementById('btn-complete-mission');
  if (mission && completeBtn && !state.completedMissions.includes(mission.id)) {
    const vals = state.deliverables[activeMissionId];
    const ok =
      (vals.topic || '').trim().length >= 3 && (vals.output || '').trim().length >= 5;
    completeBtn.disabled = !(ok || trainerDemoMode);
    completeBtn.textContent =
      ok || trainerDemoMode
        ? `Completar sesión (+${mission.xpPractice} XP y desbloquear insignia)`
        : 'Rellena al menos los puntos 1 y 2 para completar';
  }
});

modalMissionBody.addEventListener('click', async (e) => {
  // Step 1 confirmation -> unlocks Step 2
  if (e.target.closest('#btn-confirm-step1')) {
    if (activeMissionId && !state.readGuides.includes(activeMissionId)) {
      state.readGuides.push(activeMissionId);
      persistAndRender();
    }
    activeModalPhase = 'reto';
    selectedOptionIndex = null;
    renderMissionModalPhase();
    companion.onMissionPhase(activeMissionId, 'reto');
    return;
  }

  const nextBtn = e.target.closest('[data-next-phase]');
  if (nextBtn && !nextBtn.disabled) {
    activeModalPhase = nextBtn.dataset.nextPhase;
    selectedOptionIndex = null;
    renderMissionModalPhase();
    companion.onMissionPhase(activeMissionId, activeModalPhase);
    return;
  }

  const optBtn = e.target.closest('[data-option-index]');
  if (optBtn) {
    const mission = MISSIONS.find((m) => m.id === activeMissionId);
    if (!mission) return;
    const idx = Number(optBtn.dataset.optionIndex);
    selectedOptionIndex = idx;
    const chosen = mission.challenge.options[idx];
    if (chosen && chosen.correct) {
      if (!state.completedChallenges.includes(mission.id)) {
        state.completedChallenges.push(mission.id);
        persistAndRender();
        showToast(`¡Reto superado! +${mission.xpChallenge} XP · Paso 3 desbloqueado`, true);
      }
      companion.say(
        `¡Clavado! Has sumado +${mission.xpChallenge} XP. Ahora pasa al Paso 3 para probarlo en Antigravity.`,
        'celebrate'
      );
    } else if (chosen) {
      companion.say(
        '¡Buen intento! Fíjate en el matiz pedagógico de la pista y prueba otra opción.',
        'idea'
      );
    }
    renderMissionModalPhase();
    return;
  }

  if (e.target.closest('#btn-copy-mission-prompt')) {
    const text = document.getElementById('mission-practice-prompt')?.textContent || '';
    const ok = await copyText(text);
    showToast(ok ? 'Prompt copiado. Pégalo ahora en Google Antigravity.' : 'No se pudo copiar.');
    if (ok) {
      companion.say(
        '¡Copiado! Pégalo en la pestaña de Antigravity, prueba el resultado y pide al menos 1 mejora.',
        'idea'
      );
    }
    return;
  }

  if (e.target.closest('#btn-send-to-lab')) {
    closeMissionModal();
    switchView('laboratorio');
    return;
  }

  // Step 4 deliverable export buttons
  if (e.target.closest('#btn-deliv-print')) {
    const mission = MISSIONS.find((m) => m.id === activeMissionId);
    if (!mission) return;
    const opened = openPrintableSheet(
      mission.deliverable.title,
      getDeliverableHtml(mission, state)
    );
    if (!opened) showToast('Ventana bloqueada. Usa «Descargar entrega (.md)» o «Copiar texto».');
    return;
  }

  if (e.target.closest('#btn-deliv-md')) {
    const mission = MISSIONS.find((m) => m.id === activeMissionId);
    if (!mission) return;
    downloadTextFile(
      `entrega-${mission.slug}-aula-ia.md`,
      getDeliverableMarkdown(mission, state)
    );
    showToast(`Entrega de «${mission.shortTitle}» descargada (.md).`);
    return;
  }

  if (e.target.closest('#btn-deliv-copy')) {
    const mission = MISSIONS.find((m) => m.id === activeMissionId);
    if (!mission) return;
    const ok = await copyText(getDeliverableMarkdown(mission, state));
    showToast(ok ? 'Resumen de entrega copiado para pegar en el aula virtual.' : 'No se pudo copiar.');
    return;
  }

  if (e.target.closest('#btn-complete-mission')) {
    const mission = MISSIONS.find((m) => m.id === activeMissionId);
    if (!mission) return;
    if (!state.completedMissions.includes(mission.id)) {
      state.completedMissions.push(mission.id);
    }
    if (!state.unlockedBadges.includes(mission.badgeId)) {
      state.unlockedBadges.push(mission.badgeId);
    }
    const badge = BADGES.find((b) => b.id === mission.badgeId);
    persistAndRender();
    renderMissionModalPhase();
    showToast(
      `¡«${mission.title}» completada! +${mission.xpPractice} XP · Insignia «${badge?.name || ''}»`,
      true
    );
    companion.say(
      `¡Sesión «${mission.title}» entregada y superada! Has ganado +${mission.xpPractice} XP y la insignia «${badge?.name || ''}».`,
      'celebrate',
      { forceOpen: true }
    );
  }
});

/* Trainer Mode events */
if (btnOpenTrainerLogin) {
  btnOpenTrainerLogin.addEventListener('click', promptTrainerAccess);
}

if (btnTrainerToggleDrawer) {
  btnTrainerToggleDrawer.addEventListener('click', () => {
    trainerDrawerOpen = !trainerDrawerOpen;
    syncTrainerUi();
  });
}

if (btnCloseTrainerDrawer) {
  btnCloseTrainerDrawer.addEventListener('click', () => {
    trainerDrawerOpen = false;
    syncTrainerUi();
  });
}

if (toggleTrainerDemo) {
  toggleTrainerDemo.addEventListener('change', () => {
    trainerDemoMode = toggleTrainerDemo.checked;
    if (activeMissionId) renderMissionModalPhase();
    showToast(
      trainerDemoMode
        ? 'Modo demo activo: puedes navegar libremente por los 4 pasos.'
        : 'Modo demo desactivado: se restaura el orden secuencial.'
    );
  });
}

if (btnTrainerPrint) {
  btnTrainerPrint.addEventListener('click', () => {
    const opened = openPrintableSheet('Guion completo del formador (Sergio)', getFullTrainerScriptHtml());
    if (!opened) showToast('Permite las ventanas emergentes para abrir el guion imprimible.');
  });
}

if (btnTrainerExit) {
  btnTrainerExit.addEventListener('click', () => {
    trainerMode = false;
    trainerDemoMode = false;
    trainerPreviewAllSessions = false;
    trainerDrawerOpen = false;
    try {
      sessionStorage.removeItem(TRAINER_STORAGE_KEY);
    } catch {
      // ignore
    }
    if (activeMissionId && !isSessionOpen(state, activeMissionId, false)) {
      closeMissionModal();
    }
    syncTrainerUi();
    renderRoute();
    if (activeMissionId) renderMissionModalPhase();
    showToast('Modo Formador ocultado.');
  });
}

if (trainerDrawerBody) {
  trainerDrawerBody.addEventListener('click', async (e) => {
    const copyLinkBtn = e.target.closest('[data-copy-unlock-link]');
    if (copyLinkBtn) {
      const missionId = copyLinkBtn.dataset.copyUnlockLink;
      const mission = MISSIONS.find((m) => m.id === missionId);
      const cfg = SESSION_RELEASE_CONFIG[missionId];
      if (!mission || !cfg?.unlockCode) return;
      const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
      const toCopy = isHttp
        ? `${window.location.origin}${window.location.pathname}?abrir=${encodeURIComponent(cfg.unlockCode)}`
        : cfg.unlockCode;
      const ok = await copyText(toCopy);
      showToast(
        ok
          ? isHttp
            ? `Enlace de apertura copiado para «${mission.shortTitle}» (clave: ${cfg.unlockCode}).`
            : `Clave «${cfg.unlockCode}» copiada para «${mission.shortTitle}».`
          : `Clave de apertura: ${cfg.unlockCode}`
      );
      return;
    }

    const pill = e.target.closest('[data-trainer-session]');
    if (!pill) return;
    trainerSelectedSessionId = pill.dataset.trainerSession;
    renderTrainerDrawer();
  });

  trainerDrawerBody.addEventListener('change', (e) => {
    const previewChk = e.target.closest('#toggle-trainer-preview-locked');
    if (!previewChk) return;
    trainerPreviewAllSessions = previewChk.checked;
    if (!trainerPreviewAllSessions && activeMissionId && !isSessionOpen(state, activeMissionId, false)) {
      closeMissionModal();
    }
    renderRoute();
    showToast(
      trainerPreviewAllSessions
        ? 'Vista previa activa: puedes abrir las sesiones bloqueadas en tu pantalla.'
        : 'Vista previa desactivada: ves las sesiones igual que quien participa.'
    );
  });
}

/* Lab events */
labForm.addEventListener('input', updateLabOutput);
labForm.addEventListener('change', updateLabOutput);

btnLabCopy.addEventListener('click', async () => {
  const ok = await copyText(labOutput.textContent);
  showToast(ok ? 'Prompt copiado y listo para usar.' : 'No se pudo copiar.');
  if (ok) grantLabBonusIfNeeded();
});

btnLabSave.addEventListener('click', () => {
  const text = labOutput.textContent.trim();
  if (!text) return;
  const typeLabel = labType.options[labType.selectedIndex]?.text || 'Prompt';
  const topicText = labTopic.value.trim() || 'Recurso de aula';
  const modLabel = labModality.options[labModality.selectedIndex]?.text || '';
  state.savedPrompts.unshift({
    id: `sp_${Date.now()}`,
    title: topicText,
    meta: `${modLabel.split('·')[0].trim()} · ${typeLabel.split('·')[0].trim()}`,
    text,
  });
  grantLabBonusIfNeeded();
  persistAndRender();
  showToast('Prompt guardado en tu cuaderno personal.');
});

btnLabDownload.addEventListener('click', () => {
  const topicSlug = (labTopic.value.trim() || 'prompt-taller')
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  downloadTextFile(`prompt-${topicSlug || 'aula-ia'}.txt`, labOutput.textContent, 'text/plain;charset=utf-8');
  grantLabBonusIfNeeded();
  showToast('Archivo .txt descargado.');
});

savedPromptsList.addEventListener('click', async (e) => {
  const copyBtn = e.target.closest('[data-copy-saved]');
  if (copyBtn) {
    const item = state.savedPrompts.find((p) => p.id === copyBtn.dataset.copySaved);
    if (item) {
      const ok = await copyText(item.text);
      showToast(ok ? 'Prompt guardado copiado.' : 'No se pudo copiar.');
    }
    return;
  }
  const delBtn = e.target.closest('[data-delete-saved]');
  if (delBtn) {
    state.savedPrompts = state.savedPrompts.filter((p) => p.id !== delBtn.dataset.deleteSaved);
    persistAndRender();
    showToast('Prompt eliminado de tu cuaderno.');
  }
});

/* Library events */
libraryFilters.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-category]');
  if (!chip) return;
  activeCategory = chip.dataset.category;
  renderLibrary();
});

librarySearch.addEventListener('input', (e) => {
  libraryQuery = e.target.value;
  renderLibrary();
});

libraryGrid.addEventListener('click', async (e) => {
  const favBtn = e.target.closest('[data-toggle-fav]');
  if (favBtn) {
    const id = favBtn.dataset.toggleFav;
    if (state.favoritePrompts.includes(id)) {
      state.favoritePrompts = state.favoritePrompts.filter((f) => f !== id);
    } else {
      state.favoritePrompts.push(id);
    }
    persistAndRender();
    return;
  }

  const copyBtn = e.target.closest('[data-copy-card]');
  if (copyBtn) {
    const card = PROMPT_CARDS.find((c) => c.id === copyBtn.dataset.copyCard);
    if (card) {
      const ok = await copyText(personalizeText(card.template, state.profile));
      showToast(ok ? `Copiada: «${card.title}»` : 'No se pudo copiar.');
    }
  }
});

/* Downloads & Progress Sync events */
document.getElementById('btn-dl-guide-print').addEventListener('click', () => {
  const opened = openPrintableSheet('Guía de bolsillo de las sesiones', getPocketGuideHtml());
  if (!opened) showToast('Tu navegador bloqueó la ventana emergente. Puedes usar Descargar .md.');
});

document.getElementById('btn-dl-guide-md').addEventListener('click', () => {
  downloadTextFile('guia-bolsillo-sesiones-ia.md', getPocketGuideMarkdown());
  showToast('Guía de bolsillo descargada (.md).');
});

document.getElementById('btn-dl-pack-md').addEventListener('click', () => {
  downloadTextFile('pack-15-prompts-claustro.md', getPersonalizedPackMarkdown(state.profile));
  showToast('Pack personalizado de 15 prompts descargado.');
});

document.getElementById('btn-dl-privacy-print').addEventListener('click', () => {
  const opened = openPrintableSheet('Semáforo de uso seguro IA', getPrivacyChecklistHtml());
  if (!opened) showToast('Ventana emergente bloqueada. Usa Descargar .md como alternativa.');
});

document.getElementById('btn-dl-privacy-md').addEventListener('click', () => {
  downloadTextFile('semaforo-ia-centro-y-alumnado.md', getPrivacyChecklistMarkdown());
  showToast('Semáforo de uso seguro descargado (.md).');
});

document.getElementById('btn-dl-diploma').addEventListener('click', () => {
  const opened = openPrintableSheet('Constancia taller IA docente', getDiplomaHtml(state));
  if (!opened) showToast('Permite las ventanas emergentes para ver e imprimir tu constancia.');
});

document.getElementById('btn-export-progress').addEventListener('click', () => {
  downloadTextFile(
    'progreso-aula-ia-quest.json',
    JSON.stringify(state, null, 2),
    'application/json;charset=utf-8'
  );
  showToast('Copia de progreso exportada (.json).');
});

document.getElementById('input-import-progress').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(String(reader.result || '{}'));
      if (!imported || typeof imported !== 'object' || !imported.profile) {
        throw new Error('Formato inválido');
      }
      state = {
        ...structuredClone(DEFAULT_STATE),
        ...imported,
        profile: {
          ...DEFAULT_STATE.profile,
          ...(imported.profile || {}),
        },
      };
      syncProfileInputs();
      persistAndRender();
      showToast('Progreso importado correctamente.', true);
    } catch {
      showToast('El archivo seleccionado no es una copia válida de Aula IA Quest.');
    }
    e.target.value = '';
  };
  reader.readAsText(file);
});

document.getElementById('btn-reset-progress').addEventListener('click', () => {
  const confirmed = window.confirm(
    '¿Seguro que quieres reiniciar tus puntos XP, sesiones, entregas e insignias guardadas en este navegador?'
  );
  if (!confirmed) return;
  state = structuredClone(DEFAULT_STATE);
  syncProfileInputs();
  persistAndRender();
  showToast('Progreso reiniciado.');
});

/* ---------- Init ---------- */
function init() {
  let unlockedViaLink = [];

  // Check private URL param (?formador=sergio), unlock link (?abrir=CODE), or existing sessionStorage
  try {
    const params = new URLSearchParams(window.location.search);
    if ((params.get('formador') || '').toLowerCase() === TRAINER_PASSCODE) {
      trainerMode = true;
      trainerDrawerOpen = true;
      sessionStorage.setItem(TRAINER_STORAGE_KEY, '1');
    } else if (sessionStorage.getItem(TRAINER_STORAGE_KEY) === '1') {
      trainerMode = true;
    }

    const openParam = params.get('abrir');
    if (openParam) {
      unlockedViaLink = unlockSessionsByCode(state, openParam);
      if (unlockedViaLink.length > 0) {
        saveState(state);
        params.delete('abrir');
        const nextQuery = params.toString();
        const cleanUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`;
        history.replaceState(null, '', cleanUrl);
      }
    }
  } catch {
    // ignore
  }

  syncProfileInputs();
  renderHud();
  renderRoute();
  renderLibrary();
  renderSavedPrompts();
  syncTrainerUi();

  if (unlockedViaLink.length > 0) {
    const names = unlockedViaLink
      .map((id) => MISSIONS.find((m) => m.id === id)?.title)
      .filter(Boolean)
      .join(' y ');
    showToast(`¡Sesión desbloqueada: «${names}»!`, true);
    window.setTimeout(() => {
      companion.say(`¡Sesión desbloqueada! Ya tienes disponible «${names}».`, 'celebrate', {
        forceOpen: true,
      });
    }, 900);
  }

  const initialHash = window.location.hash.replace('#', '');
  if (['ruta', 'laboratorio', 'biblioteca', 'descargas'].includes(initialHash)) {
    switchView(initialHash);
  }
}

init();
