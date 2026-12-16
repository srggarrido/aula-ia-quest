import { ANTIGRAVITY_URL } from './data.js';
import { applyStaticI18n, getLocalizedData, normalizeLang, t } from './i18n.js';
import {
  DEFAULT_STATE,
  computeLevel,
  getChecklistProgress,
  getModalityConfig,
  getNextMissionId,
  getOpenMissions,
  getUnlockedStepIndex,
  isSessionOpen,
  loadState,
  openAntigravityPopup,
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
  getPersonalizedPackMarkdown,
  getPocketGuideHtml,
  getPocketGuideMarkdown,
  getPrivacyChecklistHtml,
  getPrivacyChecklistMarkdown,
  openPrintableSheet,
} from './downloads.js';
import { createCompanion } from './companion.js';
import { SHOWCASE_GROUPS, SHOWCASE_EXAMPLES, renderLiveDemo } from './showcase.js';

const PHASES = ['guia', 'reto', 'aula', 'entrega'];

let state = loadState();
recalculateXp(state);

// Apply URL ?lang=va|es early so companion initializes in the right language
try {
  const earlyParams = new URLSearchParams(window.location.search);
  const urlLang = earlyParams.get('lang');
  if (urlLang) {
    const nextLang = normalizeLang(urlLang);
    if (state.profile.subject === t(state.lang, 'defaultSubject')) {
      state.profile.subject = t(nextLang, 'defaultSubject');
    }
    state.lang = nextLang;
    saveState(state);
  }
} catch {
  // ignore
}

let activeView = 'ruta';
let activeMissionId = null;
let activeModalPhase = 'guia';
let selectedOptionIndex = null;
let activeCategoryIndex = 0; // 0 = All, 1..5 = specific categories, 6 = Favorites
let libraryQuery = '';
let activeShowcaseGroup = 'all';
let showcaseQuery = '';
let activeDemoExampleId = null;

const tr = (key, vars) => t(state.lang, key, vars);
const loc = () => getLocalizedData(state.lang);

const companion = createCompanion({
  initialLang: state.lang,
  onNextStep: () => {
    const nextId = getNextMissionId(state, false);
    if (!nextId) {
      const { MISSIONS } = loc();
      const openCount = getOpenMissions(state, false, state.lang).length;
      switchView('laboratorio');
      companion.say(
        openCount < MISSIONS.length ? tr('comp.allOpenDone') : tr('comp.allBlockDone'),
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
const langBtns = document.querySelectorAll('[data-lang-btn]');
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

const showcaseFilters = document.getElementById('showcase-filters');
const showcaseSearch = document.getElementById('showcase-search');
const showcaseGrid = document.getElementById('showcase-grid');
const demoModal = document.getElementById('demo-modal');
const demoModalDept = document.getElementById('demo-modal-dept');
const demoModalTitle = document.getElementById('demo-modal-title');
const demoModalBody = document.getElementById('demo-modal-body');
const btnCloseDemoModal = document.getElementById('btn-close-demo-modal');
const btnDemoCopyPrompt = document.getElementById('btn-demo-copy-prompt');

const toastRegion = document.getElementById('toast-region');

const appDialogModal = document.getElementById('app-dialog-modal');
const appDialogForm = document.getElementById('app-dialog-form');
const appDialogTitle = document.getElementById('app-dialog-title');
const appDialogMessage = document.getElementById('app-dialog-message');
const appDialogInputWrap = document.getElementById('app-dialog-input-wrap');
const appDialogInput = document.getElementById('app-dialog-input');
const btnAppDialogClose = document.getElementById('btn-app-dialog-close');
const btnAppDialogCancel = document.getElementById('btn-app-dialog-cancel');
const btnAppDialogConfirm = document.getElementById('btn-app-dialog-confirm');

let pendingDialogResolve = null;

function closeAppDialog(result = null) {
  if (!appDialogModal) return;
  appDialogModal.classList.remove('is-open');
  appDialogModal.setAttribute('aria-hidden', 'true');
  if (pendingDialogResolve) {
    const resolve = pendingDialogResolve;
    pendingDialogResolve = null;
    resolve(result);
  }
}

function openAppDialog({
  title,
  message,
  mode = 'input',
  placeholder = '',
  inputType = 'text',
  confirmLabel,
}) {
  if (!appDialogModal || !appDialogForm) {
    return Promise.resolve(mode === 'confirm' ? false : null);
  }
  if (pendingDialogResolve) {
    closeAppDialog(mode === 'confirm' ? false : null);
  }

  appDialogTitle.textContent = title || '';
  appDialogMessage.textContent = message || '';
  btnAppDialogCancel.textContent = tr('dialog.cancel');
  btnAppDialogConfirm.textContent = confirmLabel || tr('dialog.confirm');

  const isInput = mode === 'input';
  appDialogInputWrap.hidden = !isInput;
  appDialogInput.value = '';
  appDialogInput.type = inputType;
  appDialogInput.placeholder = placeholder;

  appDialogModal.classList.add('is-open');
  appDialogModal.setAttribute('aria-hidden', 'false');

  window.setTimeout(() => {
    if (isInput) {
      appDialogInput.focus();
    } else {
      btnAppDialogConfirm.focus();
    }
  }, 30);

  return new Promise((resolve) => {
    pendingDialogResolve = resolve;
  });
}

if (appDialogForm) {
  appDialogForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const isInput = !appDialogInputWrap.hidden;
    closeAppDialog(isInput ? appDialogInput.value : true);
  });
}
if (btnAppDialogCancel) {
  btnAppDialogCancel.addEventListener('click', () => {
    const isInput = !appDialogInputWrap.hidden;
    closeAppDialog(isInput ? null : false);
  });
}
if (btnAppDialogClose) {
  btnAppDialogClose.addEventListener('click', () => {
    const isInput = !appDialogInputWrap.hidden;
    closeAppDialog(isInput ? null : false);
  });
}
if (appDialogModal) {
  appDialogModal.addEventListener('click', (e) => {
    if (e.target === appDialogModal) {
      const isInput = !appDialogInputWrap.hidden;
      closeAppDialog(isInput ? null : false);
    }
  });
}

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
  const win = openAntigravityPopup(ANTIGRAVITY_URL);
  if (!win && fromAutoStart) {
    showToast(tr('toast.antigravityBlocked'));
  } else if (win && fromAutoStart) {
    showToast(tr('toast.antigravityOpened'));
  }
  return win;
}

function syncLangButtons() {
  langBtns.forEach((btn) => {
    const active = btn.dataset.langBtn === state.lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function setLanguage(nextLang, { announce = true } = {}) {
  const safeNext = normalizeLang(nextLang);
  if (safeNext === state.lang && announce) return;

  const prevDefaultSubject = t(state.lang, 'defaultSubject');
  const nextDefaultSubject = t(safeNext, 'defaultSubject');
  if (
    !state.profile.subject ||
    state.profile.subject.trim().toLowerCase() === prevDefaultSubject.toLowerCase()
  ) {
    state.profile.subject = nextDefaultSubject;
  }

  state.lang = safeNext;
  saveState(state);
  syncLangButtons();
  applyStaticI18n(state.lang);
  companion.setLang(state.lang, { announce });

  syncProfileInputs();
  renderHud();
  renderRoute();
  renderShowcase();
  renderLibrary();
  renderSavedPrompts();

  if (activeMissionId) {
    const mission = loc().MISSIONS.find((m) => m.id === activeMissionId);
    if (mission) {
      modalMissionStep.textContent = `${mission.shortTitle} · ${getModalityConfig(state.profile, state.lang).shortLabel}`;
      modalMissionTitle.textContent = mission.title;
      renderMissionModalPhase();
    }
  }

  if (activeDemoExampleId) {
    openDemoModal(activeDemoExampleId);
  }

  if (announce) {
    showToast(tr('lang.switched'));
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
  const valid = ['ruta', 'ejemplos', 'laboratorio', 'biblioteca', 'descargas'];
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
  const mod = getModalityConfig(state.profile, state.lang);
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
  libContextEcho.textContent = `${mod.shortLabel} · ${state.profile.subject || tr('fallbackSubject')}`;
  updateLabOutput();
}

function renderHud() {
  const { BADGES } = loc();
  const { current, next } = computeLevel(state.xp, state.lang);
  hudLevelNum.textContent = String(current.level);
  hudLevelName.textContent = current.title;
  const nextInfo = next ? tr('hud.nextXp', { minXp: next.minXp }) : tr('hud.maxLevel');
  hudXpText.textContent = tr('hud.xpText', {
    xp: state.xp,
    done: state.unlockedBadges.length,
    total: BADGES.length,
  });
  hudLevelNum.title = tr('hud.levelTitle', {
    level: current.level,
    title: current.title,
    nextInfo,
  });
}

/* ---------- Route View (Guided Sessions & Badges) ---------- */

function renderRoute() {
  const { MISSIONS, BADGES } = loc();
  const openMissions = getOpenMissions(state, false, state.lang);
  const completedOpenCount = openMissions.filter((m) => state.completedMissions.includes(m.id)).length;
  const lockedCount = MISSIONS.length - openMissions.length;
  const denom = Math.max(1, openMissions.length);
  const percent = Math.round((completedOpenCount / denom) * 100);

  if (lockedCount > 0) {
    progressMissionsText.textContent = tr('progress.withLocked', {
      done: completedOpenCount,
      open: openMissions.length,
      unit: openMissions.length === 1 ? tr('progress.unitOne') : tr('progress.unitMany'),
      locked: lockedCount,
    });
  } else {
    progressMissionsText.textContent = tr('progress.allOpen', {
      done: completedOpenCount,
      total: MISSIONS.length,
    });
  }
  progressPercentText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  progressBarEl.setAttribute('aria-valuenow', String(percent));

  const nextId = getNextMissionId(state, false);
  const nextMission = MISSIONS.find((m) => m.id === nextId);
  const firstOpen = openMissions[0] || MISSIONS[0];
  if (!nextMission) {
    btnStartNextMission.textContent = tr('cta.review', { title: firstOpen.shortTitle });
  } else if (completedOpenCount > 0) {
    btnStartNextMission.textContent = tr('cta.continue', { title: nextMission.shortTitle });
  } else {
    btnStartNextMission.textContent = tr('cta.start', { title: nextMission.shortTitle });
  }

  missionsGrid.innerHTML = MISSIONS.map((m) => {
    const open = isSessionOpen(state, m.id, false);
    const done = state.completedMissions.includes(m.id);
    const unlockedIdx = getUnlockedStepIndex(state, m.id, false);
    const totalXp = m.xpChallenge + m.xpPractice;

    if (!open) {
      return `
        <article class="mission-card is-locked-session" aria-label="${escapeHtml(m.title)}">
          <div class="mission-top">
            <span class="mission-step-tag">${escapeHtml(tr('card.lockedTag'))}</span>
            <span class="mission-status-pill is-locked">${escapeHtml(tr('card.comingSoon'))}</span>
          </div>
          <h3 class="mission-title">${escapeHtml(m.title)}</h3>
          <p class="mission-desc">${escapeHtml(m.shortDesc)}</p>
          <p class="mission-lock-note">
            <span>🔒</span>
            <span>${escapeHtml(tr('card.lockedNote'))}</span>
          </p>
          <div class="mission-footer">
            <div class="mission-meta">
              <span class="mission-xp">+${totalXp} XP</span>
              <span>${escapeHtml(tr('card.pendingOpen'))}</span>
            </div>
            <div class="mission-lock-actions">
              <button
                type="button"
                class="btn btn-ghost btn-sm"
                data-unlock-mission="${m.id}"
                id="btn-unlock-${m.id}"
              >
                ${escapeHtml(tr('card.enterCode'))}
              </button>
            </div>
          </div>
        </article>
      `;
    }

    let statusText = tr('card.stepOf4');
    let statusClass = '';
    if (done) {
      statusText = tr('card.completed');
      statusClass = 'is-done';
    } else if (unlockedIdx > 0) {
      statusText = tr('card.inProgress', { step: unlockedIdx + 1 });
      statusClass = 'is-progress';
    }

    return `
      <article class="mission-card ${done ? 'is-completed' : ''}">
        <div class="mission-top">
          <span class="mission-step-tag">${escapeHtml(tr('card.guidedTag'))}</span>
          <span class="mission-status-pill ${statusClass}">${escapeHtml(statusText)}</span>
        </div>
        <h3 class="mission-title">${escapeHtml(m.title)}</h3>
        <p class="mission-desc">${escapeHtml(m.shortDesc)}</p>
        <p class="deliverable-chip">${escapeHtml(m.deliverableBadge)}</p>
        <div class="mission-footer">
          <div class="mission-meta">
            <span class="mission-xp">+${totalXp} XP</span>
            <span>${escapeHtml(tr('card.stepsToDelivery'))}</span>
          </div>
          <button
            type="button"
            class="btn ${done ? 'btn-secondary' : 'btn-primary'} btn-sm"
            data-open-mission="${m.id}"
            id="btn-open-${m.id}"
          >
            ${escapeHtml(done ? tr('card.btnReview') : unlockedIdx > 0 ? tr('card.btnContinue') : tr('card.btnStart'))}
          </button>
        </div>
      </article>
    `;
  }).join('');

  badgesCountPill.textContent = tr('badges.count', {
    done: state.unlockedBadges.length,
    total: BADGES.length,
  });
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

const autoOpenedPracticeSessions = new Set();

function maybeAutoOpenAntigravityOnPractice(missionId, phase) {
  if (!missionId || phase !== 'aula' || !state.autoOpenAntigravity) return;
  if (autoOpenedPracticeSessions.has(missionId)) return;
  autoOpenedPracticeSessions.add(missionId);
  openAntigravityWorkspace(true);
}

function launchSession(missionId) {
  if (!isSessionOpen(state, missionId, false)) {
    showToast(tr('toast.sessionLocked'));
    return;
  }
  const done = state.completedMissions.includes(missionId);
  const unlockedIdx = getUnlockedStepIndex(state, missionId, false);
  const initialPhase = done ? 'guia' : PHASES[Math.min(unlockedIdx, PHASES.length - 1)];
  openMissionModal(missionId, initialPhase);
}

function openMissionModal(missionId, initialPhase = 'guia') {
  if (!isSessionOpen(state, missionId, false)) {
    showToast(tr('toast.sessionLocked'));
    return;
  }
  const mission = loc().MISSIONS.find((m) => m.id === missionId);
  if (!mission) return;

  activeMissionId = missionId;
  activeModalPhase = initialPhase;
  selectedOptionIndex = null;

  modalMissionStep.textContent = `${mission.shortTitle} · ${getModalityConfig(state.profile, state.lang).shortLabel}`;
  modalMissionTitle.textContent = mission.title;

  missionModal.classList.add('is-open');
  missionModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  maybeAutoOpenAntigravityOnPractice(missionId, initialPhase);
  renderMissionModalPhase();
  companion.onMissionPhase(missionId, initialPhase);
  btnCloseModal.focus();
}

function closeMissionModal() {
  missionModal.classList.remove('is-open');
  missionModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (activeMissionId) autoOpenedPracticeSessions.delete(activeMissionId);
  activeMissionId = null;
}

function updateStepperTabs(missionId) {
  const unlockedIdx = getUnlockedStepIndex(state, missionId, false);
  const done = state.completedMissions.includes(missionId);
  const labels = [tr('modal.tab1'), tr('modal.tab2'), tr('modal.tab3'), tr('modal.tab4')];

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
  const { MISSIONS, BADGES } = loc();
  const mission = MISSIONS.find((m) => m.id === activeMissionId);
  if (!mission) return;
  const mod = getModalityConfig(state.profile, state.lang);

  updateStepperTabs(mission.id);

  // PASO 1
  if (activeModalPhase === 'guia') {
    const before = personalizeText(mission.guide.beforePrompt, state.profile, state.lang);
    const after = personalizeText(mission.guide.afterPrompt, state.profile, state.lang);
    const bulletsHtml = mission.guide.bullets
      .map((item) => `<li>${escapeHtml(personalizeText(item, state.profile, state.lang))}</li>`)
      .join('');
    const flowStepsHtml = Array.isArray(mission.guide.flowSteps)
      ? `<div class="pace-flow-grid">${mission.guide.flowSteps
          .map(
            (step) => `
            <div class="pace-flow-step">
              <strong>${escapeHtml(step.label)}</strong>
              <span>${escapeHtml(step.detail)}</span>
            </div>`
          )
          .join('')}</div>`
      : '';
    const paso1ShowcaseHtml =
      mission.id === 's1'
        ? `
        <div class="paso1-showcase-cta">
          <span>💡 ${escapeHtml(tr('showcase.paso1Text'))}</span>
          <button type="button" class="btn btn-primary btn-sm" id="btn-paso1-open-showcase">
            ${escapeHtml(tr('showcase.paso1Btn'))}
          </button>
        </div>`
        : '';
    const generalBlockHtml = mission.guide.generalIntro
      ? `
      <div class="guide-block guide-general-card">
        <h3>${escapeHtml(mission.guide.generalTitle || tr('modal.step1Heading'))}</h3>
        <p>${escapeHtml(personalizeText(mission.guide.generalIntro, state.profile, state.lang))}</p>
        ${flowStepsHtml}
        ${paso1ShowcaseHtml}
      </div>`
      : '';

    modalMissionBody.innerHTML = `
      <div class="antigravity-banner">
        <span>${tr('modal.step1Banner')}</span>
        <a href="${ANTIGRAVITY_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          ${escapeHtml(tr('modal.openAntigravity'))}
        </a>
      </div>
      ${generalBlockHtml}
      <div class="guide-block">
        <h3>${escapeHtml(mission.guide.teachingTitle || tr('modal.step1Heading'))}</h3>
        <p>${escapeHtml(personalizeText(mission.guide.intro, state.profile, state.lang))}</p>
        <ul class="guide-list">${bulletsHtml}</ul>
      </div>
      <div class="guide-block">
        <h3>${escapeHtml(tr('modal.beforeAfter', { mod: mod.shortLabel }))}</h3>
        <div class="compare-grid">
          <div class="compare-box is-bad">
            <span class="compare-label">${escapeHtml(tr('modal.beforeLabel'))}</span>
            <p style="margin:0;">«${escapeHtml(before)}»</p>
          </div>
          <div class="compare-box is-good">
            <span class="compare-label">${escapeHtml(tr('modal.afterLabel'))}</span>
            <p style="margin:0;">«${escapeHtml(after)}»</p>
          </div>
        </div>
      </div>
      <div class="modal-footer-bar">
        <button type="button" class="btn btn-primary" id="btn-confirm-step1">
          ${escapeHtml(tr('modal.step1Confirm'))}
        </button>
      </div>
    `;
    return;
  }

  // PASO 2
  if (activeModalPhase === 'reto') {
    const alreadySolved = state.completedChallenges.includes(mission.id);
    const scenario = personalizeText(mission.challenge.scenario, state.profile, state.lang);

    const optionsHtml = mission.challenge.options
      .map((opt, idx) => {
        const text = personalizeText(opt.text, state.profile, state.lang);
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
          <strong>${escapeHtml(chosen.correct ? tr('modal.challengeWon') : tr('modal.challengeRetry'))}</strong>
          ${escapeHtml(personalizeText(chosen.feedback, state.profile, state.lang))}
        </div>
      `;
    } else if (alreadySolved) {
      feedbackHtml = `
        <div class="feedback-banner is-success" role="status">
          <strong>${escapeHtml(tr('modal.challengeAlreadyWon', { xp: mission.xpChallenge }))}</strong> ${escapeHtml(tr('modal.challengeAlreadyWonSub'))}
        </div>
      `;
    }

    const canAdvance = alreadySolved;
    modalMissionBody.innerHTML = `
      <div class="challenge-scenario">
        <strong style="display:block;margin-bottom:0.35rem;">${escapeHtml(tr('modal.step2Heading', { mod: mod.shortLabel }))}</strong>
        <p style="margin:0;">${escapeHtml(scenario)}</p>
      </div>
      <div class="challenge-options">${optionsHtml}</div>
      ${feedbackHtml}
      <div class="modal-footer-bar">
        <button type="button" class="btn btn-ghost btn-sm" data-next-phase="guia">${escapeHtml(tr('modal.backStep1'))}</button>
        <button type="button" class="btn btn-primary" data-next-phase="aula" id="btn-go-practice" ${canAdvance ? '' : 'disabled'}>
          ${escapeHtml(canAdvance ? tr('modal.goStep3') : tr('modal.lockedStep3'))}
        </button>
      </div>
    `;
    return;
  }

  // PASO 3
  if (activeModalPhase === 'aula') {
    const promptReady = personalizeText(mission.practice.promptTemplate, state.profile, state.lang);
    const { checked, total, isDone } = getChecklistProgress(state, mission.id);
    const canDeliver = isDone;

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
        <h3>${escapeHtml(tr('modal.step3Heading'))}</h3>
        <p>${escapeHtml(mission.practice.goal)}</p>
        <div class="prompt-box" id="mission-practice-prompt">${escapeHtml(promptReady)}</div>
        <div class="hero-actions">
          <button type="button" class="btn btn-primary btn-sm" id="btn-copy-mission-prompt">
            ${escapeHtml(tr('modal.copyGuidedPrompt'))}
          </button>
          <a href="${ANTIGRAVITY_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-antigravity btn-sm">
            ${escapeHtml(tr('modal.goAntigravity'))}
          </a>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-send-to-lab">
            ${escapeHtml(tr('modal.adjustInLab'))}
          </button>
        </div>
      </div>
      <div class="guide-block">
        <h3>${escapeHtml(tr('modal.checkProgress', { done: checked.length, total }))}</h3>
        <div class="practice-checklist">${checklistHtml}</div>
      </div>
      <div class="modal-footer-bar">
        <button type="button" class="btn btn-ghost btn-sm" data-next-phase="reto">${escapeHtml(tr('modal.backStep2'))}</button>
        <button type="button" class="btn btn-sage" data-next-phase="entrega" id="btn-go-deliverable" ${canDeliver ? '' : 'disabled'}>
          ${escapeHtml(canDeliver ? tr('modal.goStep4') : tr('modal.lockedStep4', { done: checked.length, total }))}
        </button>
      </div>
    `;
    return;
  }

  // PASO 4
  const deliv = mission.deliverable;
  const savedVals = state.deliverables?.[mission.id] || {};
  const missionDone = state.completedMissions.includes(mission.id);
  const badge = BADGES.find((b) => b.id === mission.badgeId);
  const hasMinContent =
    (savedVals.topic || '').trim().length >= 3 && (savedVals.output || '').trim().length >= 5;
  const canComplete = hasMinContent || missionDone;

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
      <h3>${escapeHtml(tr('modal.step4Heading', { title: deliv.title }))}</h3>
      <p>${escapeHtml(deliv.description)}</p>
      <div class="deliverable-card form-stack">
        ${fieldsHtml}
        <div class="deliverable-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-deliv-print">
            ${escapeHtml(tr('modal.delivPrint'))}
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-deliv-md">
            ${escapeHtml(tr('modal.delivMd'))}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-deliv-copy">
            ${escapeHtml(tr('modal.delivCopy'))}
          </button>
        </div>
      </div>
    </div>
    <div class="modal-footer-bar">
      <button type="button" class="btn btn-ghost btn-sm" data-next-phase="aula">${escapeHtml(tr('modal.backStep3'))}</button>
      <button
        type="button"
        class="btn btn-sage"
        id="btn-complete-mission"
        ${missionDone || !canComplete ? 'disabled' : ''}
      >
        ${escapeHtml(
          missionDone
            ? tr('modal.sessionDoneBtn', { badge: badge?.name || '' })
            : canComplete
            ? tr('modal.completeSessionBtn', { xp: mission.xpPractice })
            : tr('modal.fillMinFields')
        )}
      </button>
    </div>
  `;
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
    lang: state.lang,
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
    showToast(tr('toast.labBonus'), true);
    companion.say(tr('comp.labBonus'), 'celebrate', { forceOpen: true });
  }
}

function renderSavedPrompts() {
  if (state.savedPrompts.length === 0) {
    savedPromptsList.innerHTML = `
      <div class="panel-card" style="grid-column:1 / -1;text-align:center;color:var(--ink-muted);">
        ${escapeHtml(tr('lab.savedEmpty'))}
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
          <button type="button" class="btn btn-ghost btn-sm" data-delete-saved="${item.id}" aria-label="${escapeHtml(tr('lab.deleteBtn'))}">
            ${escapeHtml(tr('lab.deleteBtn'))}
          </button>
        </div>
        <h4 class="prompt-card-title">${escapeHtml(item.title)}</h4>
        <div class="prompt-box">${escapeHtml(item.text)}</div>
        <div class="prompt-card-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-copy-saved="${item.id}">
            ${escapeHtml(tr('lab.copyShort'))}
          </button>
        </div>
      </article>
    `
    )
    .join('');
}

/* ---------- Prompt Library ---------- */

function renderLibrary() {
  const { PROMPT_CATEGORIES, PROMPT_CARDS } = loc();
  const mod = getModalityConfig(state.profile, state.lang);
  libContextEcho.textContent = `${mod.shortLabel} · ${state.profile.subject || tr('fallbackSubject')}`;

  libraryFilters.innerHTML = PROMPT_CATEGORIES.map(
    (cat, idx) => `
      <button
        type="button"
        class="chip ${activeCategoryIndex === idx ? 'is-active' : ''}"
        data-category-idx="${idx}"
      >
        ${escapeHtml(cat)}
      </button>
    `
  ).join('');

  const favIndex = PROMPT_CATEGORIES.length - 1;
  const activeCatLabel = PROMPT_CATEGORIES[activeCategoryIndex] || PROMPT_CATEGORIES[0];
  const q = libraryQuery.trim().toLowerCase();

  const filtered = PROMPT_CARDS.filter((card) => {
    if (activeCategoryIndex === favIndex && !state.favoritePrompts.includes(card.id)) return false;
    if (activeCategoryIndex > 0 && activeCategoryIndex < favIndex && card.category !== activeCatLabel) {
      return false;
    }
    if (!q) return true;
    const personalized = personalizeText(card.template, state.profile, state.lang).toLowerCase();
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
        ${escapeHtml(tr('lib.empty'))}
      </div>
    `;
    return;
  }

  libraryGrid.innerHTML = filtered
    .map((card) => {
      const isFav = state.favoritePrompts.includes(card.id);
      const personalized = personalizeText(card.template, state.profile, state.lang);
      return `
        <article class="prompt-card">
          <div class="prompt-card-head">
            <span class="prompt-cat">${escapeHtml(card.category)}</span>
            <button
              type="button"
              class="fav-btn ${isFav ? 'is-fav' : ''}"
              data-toggle-fav="${card.id}"
              aria-label="${escapeHtml(isFav ? tr('lib.favRemove') : tr('lib.favAdd'))}"
              title="${escapeHtml(isFav ? tr('lib.favTitleOn') : tr('lib.favTitleOff'))}"
            >
              ${isFav ? '★' : '☆'}
            </button>
          </div>
          <h3 class="prompt-card-title">${escapeHtml(card.title)}</h3>
          <p class="prompt-card-tip">${escapeHtml(card.tip)}</p>
          <div class="prompt-box">${escapeHtml(personalized)}</div>
          <div class="prompt-card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-copy-card="${card.id}">
              ${escapeHtml(tr('lib.copyBtn'))}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ---------- Ideas & Examples Showcase (Grouped by Subject · 20 Live Demos) ---------- */

function getShowcaseCopy(item) {
  return item[state.lang] || item.es;
}

function renderShowcase() {
  if (!showcaseFilters || !showcaseGrid) return;

  const chipItems = [
    { id: 'all', label: tr('showcase.allGroups') },
    ...SHOWCASE_GROUPS.map((g) => ({
      id: g.id,
      label: `${g.icon} ${(g[state.lang] || g.es).title}`,
    })),
  ];

  showcaseFilters.innerHTML = chipItems
    .map(
      (a) => `
      <button
        type="button"
        class="chip ${activeShowcaseGroup === a.id ? 'is-active' : ''}"
        data-showcase-group="${a.id}"
      >
        ${escapeHtml(a.label)}
      </button>`
    )
    .join('');

  const q = showcaseQuery.trim().toLowerCase();
  const visibleGroups = SHOWCASE_GROUPS.filter(
    (g) => activeShowcaseGroup === 'all' || g.id === activeShowcaseGroup
  );

  const sectionsHtml = visibleGroups
    .map((group) => {
      const gCopy = group[state.lang] || group.es;
      const items = SHOWCASE_EXAMPLES.filter((item) => {
        if (item.group !== group.id) return false;
        if (!q) return true;
        const c = getShowcaseCopy(item);
        return (
          c.title.toLowerCase().includes(q) ||
          c.dept.toLowerCase().includes(q) ||
          c.desc.toLowerCase().includes(q) ||
          c.classroomUse.toLowerCase().includes(q) ||
          gCopy.title.toLowerCase().includes(q)
        );
      });

      if (items.length === 0) return '';

      const countLabel =
        items.length === 1
          ? tr('showcase.groupCountOne')
          : tr('showcase.groupCountMany', { n: items.length });

      const cardsHtml = items
        .map((item) => {
          const c = getShowcaseCopy(item);
          return `
            <article class="showcase-card has-demo">
              <div class="showcase-card-top">
                <div class="showcase-icon-dept">
                  <span class="showcase-icon" aria-hidden="true">${item.icon}</span>
                  <span class="showcase-dept">${escapeHtml(c.dept)}</span>
                </div>
                <span class="showcase-demo-pill">${escapeHtml(tr('showcase.liveDemoBadge'))}</span>
              </div>
              <h4 class="showcase-title">${escapeHtml(c.title)}</h4>
              <p class="showcase-desc">${escapeHtml(c.desc)}</p>
              <p class="showcase-impact">${escapeHtml(c.classroomUse)}</p>
              <div class="showcase-actions">
                <button type="button" class="btn btn-primary btn-sm" data-open-demo="${item.id}">
                  ${escapeHtml(tr('showcase.tryDemo'))}
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-copy-showcase="${item.id}">
                  ${escapeHtml(tr('showcase.copyPrompt'))}
                </button>
              </div>
            </article>
          `;
        })
        .join('');

      const groupExtraClass =
        group.id === 'transversal'
          ? 'is-transversal'
          : group.id === 'ideas_brillantes'
            ? 'is-brilliant'
            : '';

      return `
        <section class="showcase-subject-group ${groupExtraClass}" data-group-section="${group.id}">
          <div class="showcase-group-head">
            <div class="showcase-group-title-wrap">
              <span class="showcase-group-icon" aria-hidden="true">${group.icon}</span>
              <div>
                <h3 class="showcase-group-title">${escapeHtml(gCopy.title)}</h3>
                <p class="showcase-group-sub">${escapeHtml(gCopy.subtitle)}</p>
              </div>
            </div>
            <span class="mission-status-pill is-progress">${escapeHtml(countLabel)}</span>
          </div>
          <div class="showcase-grid">${cardsHtml}</div>
        </section>
      `;
    })
    .filter(Boolean)
    .join('');

  if (!sectionsHtml) {
    showcaseGrid.innerHTML = `
      <div class="panel-card" style="text-align:center;color:var(--ink-muted);">
        ${escapeHtml(tr('showcase.empty'))}
      </div>
    `;
    return;
  }

  showcaseGrid.innerHTML = sectionsHtml;
}

function openDemoModal(exampleId) {
  const item = SHOWCASE_EXAMPLES.find((ex) => ex.id === exampleId);
  if (!item || !item.demoId || !demoModal) return;
  const c = getShowcaseCopy(item);
  activeDemoExampleId = exampleId;
  demoModalDept.textContent = `${item.icon} ${c.dept} · ${c.modality}`;
  demoModalTitle.textContent = c.title;
  renderLiveDemo(item.demoId, demoModalBody, state.lang);
  demoModal.classList.add('is-open');
  demoModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  btnCloseDemoModal?.focus();
}

function closeDemoModal() {
  if (!demoModal) return;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  demoModal.classList.remove('is-open');
  demoModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeDemoExampleId = null;
}

if (showcaseFilters) {
  showcaseFilters.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-showcase-group]');
    if (!chip) return;
    activeShowcaseGroup = chip.dataset.showcaseGroup;
    renderShowcase();
  });
}

if (showcaseSearch) {
  showcaseSearch.addEventListener('input', () => {
    showcaseQuery = showcaseSearch.value;
    renderShowcase();
  });
}

if (showcaseGrid) {
  showcaseGrid.addEventListener('click', async (e) => {
    const demoBtn = e.target.closest('[data-open-demo]');
    if (demoBtn) {
      openDemoModal(demoBtn.dataset.openDemo);
      return;
    }
    const copyBtn = e.target.closest('[data-copy-showcase]');
    if (copyBtn) {
      const item = SHOWCASE_EXAMPLES.find((ex) => ex.id === copyBtn.dataset.copyShowcase);
      if (!item) return;
      const c = getShowcaseCopy(item);
      const ok = await copyText(c.prompt);
      showToast(ok ? tr('showcase.promptCopied', { title: c.title }) : tr('toast.copyFailed'), ok);
    }
  });
}

if (btnCloseDemoModal) {
  btnCloseDemoModal.addEventListener('click', closeDemoModal);
}

if (demoModal) {
  demoModal.addEventListener('click', (e) => {
    if (e.target === demoModal) closeDemoModal();
  });
}

if (btnDemoCopyPrompt) {
  btnDemoCopyPrompt.addEventListener('click', async () => {
    const item = SHOWCASE_EXAMPLES.find((ex) => ex.id === activeDemoExampleId);
    if (!item) return;
    const c = getShowcaseCopy(item);
    const ok = await copyText(c.prompt);
    showToast(ok ? tr('showcase.promptCopied', { title: c.title }) : tr('toast.copyFailed'), ok);
  });
}

/* ---------- Event Listeners ---------- */

langBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.langBtn, { announce: true });
  });
});

navTabs.forEach((tab) => {
  tab.addEventListener('click', () => switchView(tab.dataset.view));
});

document.getElementById('brand-home-link').addEventListener('click', (e) => {
  e.preventDefault();
  switchView('ruta');
});

btnStartNextMission.addEventListener('click', () => {
  const nextId = getNextMissionId(state, false);
  const firstOpen = getOpenMissions(state, false, state.lang)[0] || loc().MISSIONS[0];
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
    const mod = getModalityConfig(state.profile, state.lang);
    showToast(tr('toast.modalityChanged', { mod: mod.shortLabel }));
    companion.say(tr('comp.modalityChanged', { mod: mod.fullLabel }), 'idea');
  });
});

if (toggleAutoAntigravity) {
  toggleAutoAntigravity.addEventListener('change', () => {
    state.autoOpenAntigravity = toggleAutoAntigravity.checked;
    saveState(state);
  });
}

btnSaveProfile.addEventListener('click', () => {
  state.profile.subject = profileSubjectInput.value.trim();
  state.profile.teacherName = profileTeacherInput.value.trim();
  syncProfileInputs();
  persistAndRender();
  const mod = getModalityConfig(state.profile, state.lang);
  showToast(tr('toast.profileSaved'));
  companion.say(
    tr('comp.profileSaved', {
      mod: mod.shortLabel,
      subject: state.profile.subject || tr('fallbackSubject'),
    }),
    'celebrate'
  );
});

missionsGrid.addEventListener('click', async (e) => {
  const unlockBtn = e.target.closest('[data-unlock-mission]');
  if (unlockBtn) {
    const missionId = unlockBtn.dataset.unlockMission;
    const mission = loc().MISSIONS.find((m) => m.id === missionId);
    if (!mission) return;
    const entered = await openAppDialog({
      title: tr('dialog.unlockTitle'),
      message: tr('toast.unlockPrompt', { title: mission.title }),
      mode: 'input',
      inputType: 'text',
      placeholder: tr('dialog.unlockPlaceholder'),
      confirmLabel: tr('dialog.confirm'),
    });
    if (entered === null) return;
    const matched = unlockSessionsByCode(state, entered, missionId);
    if (matched.length > 0) {
      persistAndRender();
      showToast(tr('toast.unlockedOne', { title: mission.title }), true);
      companion.say(tr('comp.unlockedManual', { title: mission.title }), 'celebrate', {
        forceOpen: true,
      });
    } else {
      showToast(tr('toast.wrongUnlockCode'));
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
  if (e.key === 'Escape' && appDialogModal?.classList.contains('is-open')) {
    const isInput = !appDialogInputWrap.hidden;
    closeAppDialog(isInput ? null : false);
    return;
  }
  if (e.key === 'Escape' && demoModal?.classList.contains('is-open')) {
    closeDemoModal();
    return;
  }
  if (e.key === 'Escape' && missionModal.classList.contains('is-open')) {
    closeMissionModal();
  }
});

modalTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => {
    if (!activeMissionId) return;
    const unlockedIdx = getUnlockedStepIndex(state, activeMissionId, false);
    if (idx > unlockedIdx) {
      showToast(tr('toast.completePrevStep', { step: unlockedIdx + 1 }));
      return;
    }
    activeModalPhase = tab.dataset.phase;
    selectedOptionIndex = null;
    maybeAutoOpenAntigravityOnPractice(activeMissionId, activeModalPhase);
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
    companion.say(tr('comp.practiceDone'), 'celebrate');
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

  const mission = loc().MISSIONS.find((m) => m.id === activeMissionId);
  const completeBtn = document.getElementById('btn-complete-mission');
  if (mission && completeBtn && !state.completedMissions.includes(mission.id)) {
    const vals = state.deliverables[activeMissionId];
    const ok =
      (vals.topic || '').trim().length >= 3 && (vals.output || '').trim().length >= 5;
    completeBtn.disabled = !ok;
    completeBtn.textContent = ok
      ? tr('modal.completeSessionBtn', { xp: mission.xpPractice })
      : tr('modal.fillMinFields');
  }
});

modalMissionBody.addEventListener('click', async (e) => {
  if (e.target.closest('#btn-paso1-open-showcase')) {
    closeMissionModal();
    switchView('ejemplos');
    return;
  }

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
    maybeAutoOpenAntigravityOnPractice(activeMissionId, activeModalPhase);
    renderMissionModalPhase();
    companion.onMissionPhase(activeMissionId, activeModalPhase);
    return;
  }

  const optBtn = e.target.closest('[data-option-index]');
  if (optBtn) {
    const mission = loc().MISSIONS.find((m) => m.id === activeMissionId);
    if (!mission) return;
    const idx = Number(optBtn.dataset.optionIndex);
    selectedOptionIndex = idx;
    const chosen = mission.challenge.options[idx];
    if (chosen && chosen.correct) {
      if (!state.completedChallenges.includes(mission.id)) {
        state.completedChallenges.push(mission.id);
        persistAndRender();
        showToast(tr('toast.challengeXp', { xp: mission.xpChallenge }), true);
      }
      companion.say(tr('comp.challengeCorrect', { xp: mission.xpChallenge }), 'celebrate');
    } else if (chosen) {
      companion.say(tr('comp.challengeWrong'), 'idea');
    }
    renderMissionModalPhase();
    return;
  }

  if (e.target.closest('#btn-copy-mission-prompt')) {
    const text = document.getElementById('mission-practice-prompt')?.textContent || '';
    const ok = await copyText(text);
    showToast(ok ? tr('toast.promptCopied') : tr('toast.copyFailed'));
    if (ok) {
      companion.say(tr('comp.promptCopied'), 'idea');
    }
    return;
  }

  if (e.target.closest('#btn-send-to-lab')) {
    closeMissionModal();
    switchView('laboratorio');
    return;
  }

  if (e.target.closest('#btn-deliv-print')) {
    const mission = loc().MISSIONS.find((m) => m.id === activeMissionId);
    if (!mission) return;
    const opened = openPrintableSheet(
      mission.deliverable.title,
      getDeliverableHtml(mission, state, state.lang),
      state.lang
    );
    if (!opened) showToast(tr('toast.popupBlockedDeliv'));
    return;
  }

  if (e.target.closest('#btn-deliv-md')) {
    const mission = loc().MISSIONS.find((m) => m.id === activeMissionId);
    if (!mission) return;
    downloadTextFile(
      `entrega-${mission.slug}-aula-ia.md`,
      getDeliverableMarkdown(mission, state, state.lang)
    );
    showToast(tr('toast.delivDownloaded', { short: mission.shortTitle }));
    return;
  }

  if (e.target.closest('#btn-deliv-copy')) {
    const mission = loc().MISSIONS.find((m) => m.id === activeMissionId);
    if (!mission) return;
    const ok = await copyText(getDeliverableMarkdown(mission, state, state.lang));
    showToast(ok ? tr('toast.delivCopied') : tr('toast.copyFailed'));
    return;
  }

  if (e.target.closest('#btn-complete-mission')) {
    const { MISSIONS, BADGES } = loc();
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
      tr('toast.sessionCompleted', {
        title: mission.title,
        xp: mission.xpPractice,
        badge: badge?.name || '',
      }),
      true
    );
    companion.say(
      tr('comp.sessionCompleted', {
        title: mission.title,
        xp: mission.xpPractice,
        badge: badge?.name || '',
      }),
      'celebrate',
      { forceOpen: true }
    );
  }
});

/* Lab events */
labForm.addEventListener('input', updateLabOutput);
labForm.addEventListener('change', updateLabOutput);

btnLabCopy.addEventListener('click', async () => {
  const ok = await copyText(labOutput.textContent);
  showToast(ok ? tr('toast.labPromptCopied') : tr('toast.copyFailed'));
  if (ok) grantLabBonusIfNeeded();
});

btnLabSave.addEventListener('click', () => {
  const text = labOutput.textContent.trim();
  if (!text) return;
  const typeLabel = labType.options[labType.selectedIndex]?.text || 'Prompt';
  const topicText = labTopic.value.trim() || tr('lab.defaultTopicTitle');
  const modLabel = labModality.options[labModality.selectedIndex]?.text || '';
  state.savedPrompts.unshift({
    id: `sp_${Date.now()}`,
    title: topicText,
    meta: `${modLabel.split('·')[0].trim()} · ${typeLabel.split('·')[0].trim()}`,
    text,
  });
  grantLabBonusIfNeeded();
  persistAndRender();
  showToast(tr('toast.labSaved'));
});

btnLabDownload.addEventListener('click', () => {
  const topicSlug = (labTopic.value.trim() || 'prompt-taller')
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  downloadTextFile(`prompt-${topicSlug || 'aula-ia'}.txt`, labOutput.textContent, 'text/plain;charset=utf-8');
  grantLabBonusIfNeeded();
  showToast(tr('toast.txtDownloaded'));
});

savedPromptsList.addEventListener('click', async (e) => {
  const copyBtn = e.target.closest('[data-copy-saved]');
  if (copyBtn) {
    const item = state.savedPrompts.find((p) => p.id === copyBtn.dataset.copySaved);
    if (item) {
      const ok = await copyText(item.text);
      showToast(ok ? tr('toast.savedCopied') : tr('toast.copyFailed'));
    }
    return;
  }
  const delBtn = e.target.closest('[data-delete-saved]');
  if (delBtn) {
    state.savedPrompts = state.savedPrompts.filter((p) => p.id !== delBtn.dataset.deleteSaved);
    persistAndRender();
    showToast(tr('toast.savedDeleted'));
  }
});

/* Library events */
libraryFilters.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-category-idx]');
  if (!chip) return;
  activeCategoryIndex = Number(chip.dataset.categoryIdx) || 0;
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
    const card = loc().PROMPT_CARDS.find((c) => c.id === copyBtn.dataset.copyCard);
    if (card) {
      const ok = await copyText(personalizeText(card.template, state.profile, state.lang));
      showToast(ok ? tr('toast.cardCopied', { title: card.title }) : tr('toast.copyFailed'));
    }
  }
});

/* Downloads & Progress Sync events */
document.getElementById('btn-dl-guide-print').addEventListener('click', () => {
  const opened = openPrintableSheet(
    tr('dl.c1Title'),
    getPocketGuideHtml(state.lang),
    state.lang
  );
  if (!opened) showToast(tr('toast.popupBlockedGuide'));
});

document.getElementById('btn-dl-guide-md').addEventListener('click', () => {
  const filename =
    state.lang === 'va' ? 'guia-butxaca-sessions-ia.md' : 'guia-bolsillo-sesiones-ia.md';
  downloadTextFile(filename, getPocketGuideMarkdown(state.lang));
  showToast(tr('toast.guideDownloaded'));
});

document.getElementById('btn-dl-pack-md').addEventListener('click', () => {
  const filename =
    state.lang === 'va' ? 'pack-15-prompts-docents.md' : 'pack-15-prompts-claustro.md';
  downloadTextFile(filename, getPersonalizedPackMarkdown(state.profile, state.lang));
  showToast(tr('toast.packDownloaded'));
});

document.getElementById('btn-dl-privacy-print').addEventListener('click', () => {
  const opened = openPrintableSheet(
    tr('dl.c3Title'),
    getPrivacyChecklistHtml(state.lang),
    state.lang
  );
  if (!opened) showToast(tr('toast.popupBlockedPrivacy'));
});

document.getElementById('btn-dl-privacy-md').addEventListener('click', () => {
  const filename =
    state.lang === 'va' ? 'semafor-ia-centre-i-alumnat.md' : 'semaforo-ia-centro-y-alumnado.md';
  downloadTextFile(filename, getPrivacyChecklistMarkdown(state.lang));
  showToast(tr('toast.privacyDownloaded'));
});

document.getElementById('btn-dl-diploma').addEventListener('click', () => {
  const opened = openPrintableSheet(
    tr('dl.c4Title'),
    getDiplomaHtml(state, state.lang),
    state.lang
  );
  if (!opened) showToast(tr('toast.popupBlockedDiploma'));
});

document.getElementById('btn-export-progress').addEventListener('click', () => {
  downloadTextFile(
    'progreso-aula-ia-quest.json',
    JSON.stringify(state, null, 2),
    'application/json;charset=utf-8'
  );
  showToast(tr('toast.progressExported'));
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
        lang: normalizeLang(imported.lang || state.lang),
        profile: {
          ...DEFAULT_STATE.profile,
          ...(imported.profile || {}),
        },
      };
      syncLangButtons();
      applyStaticI18n(state.lang);
      companion.setLang(state.lang, { announce: false });
      syncProfileInputs();
      persistAndRender();
      showToast(tr('toast.progressImported'), true);
    } catch {
      showToast(tr('toast.progressInvalid'));
    }
    e.target.value = '';
  };
  reader.readAsText(file);
});

document.getElementById('btn-reset-progress').addEventListener('click', async () => {
  const confirmed = await openAppDialog({
    title: tr('dialog.resetTitle'),
    message: tr('toast.resetConfirm'),
    mode: 'confirm',
    confirmLabel: tr('dialog.resetConfirmBtn'),
  });
  if (!confirmed) return;
  const keepLang = state.lang;
  state = structuredClone(DEFAULT_STATE);
  state.lang = keepLang;
  state.profile.subject = tr('defaultSubject');
  syncLangButtons();
  applyStaticI18n(state.lang);
  syncProfileInputs();
  persistAndRender();
  showToast(tr('toast.progressReset'));
});

/* ---------- Init ---------- */
function init() {
  let unlockedViaLink = [];

  try {
    const params = new URLSearchParams(window.location.search);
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

  syncLangButtons();
  applyStaticI18n(state.lang);
  companion.setLang(state.lang, { announce: false });
  syncProfileInputs();
  renderHud();
  renderRoute();
  renderShowcase();
  renderLibrary();
  renderSavedPrompts();

  if (unlockedViaLink.length > 0) {
    const { MISSIONS } = loc();
    const joiner = state.lang === 'va' ? ' i ' : ' y ';
    const names = unlockedViaLink
      .map((id) => MISSIONS.find((m) => m.id === id)?.title)
      .filter(Boolean)
      .join(joiner);
    showToast(tr('toast.unlockedLink', { names }), true);
    window.setTimeout(() => {
      companion.say(tr('comp.unlockedLink', { names }), 'celebrate', { forceOpen: true });
    }, 900);
  }

  const initialHash = window.location.hash.replace('#', '');
  if (['ruta', 'ejemplos', 'laboratorio', 'biblioteca', 'descargas'].includes(initialHash)) {
    switchView(initialHash);
  }
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link || link.getAttribute('href') !== ANTIGRAVITY_URL) return;
  const win = openAntigravityWorkspace(false);
  if (win) e.preventDefault();
});

init();
