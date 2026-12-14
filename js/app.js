import { BADGES, MISSIONS, PROMPT_CARDS, PROMPT_CATEGORIES } from './data.js';
import {
  DEFAULT_STATE,
  computeLevel,
  getModalityConfig,
  getNextMissionId,
  loadState,
  personalizeText,
  recalculateXp,
  saveState,
} from './state.js';
import { buildCrofPrompt } from './promptBuilder.js';
import {
  downloadTextFile,
  getDiplomaHtml,
  getPersonalizedPackMarkdown,
  getPocketGuideHtml,
  getPocketGuideMarkdown,
  getPrivacyChecklistHtml,
  getPrivacyChecklistMarkdown,
  openPrintableSheet,
} from './downloads.js';
import { createCompanion } from './companion.js';

let state = loadState();
recalculateXp(state);

const companion = createCompanion({
  onNextStep: () => {
    const nextId = getNextMissionId(state);
    const allDone = state.completedMissions.length === MISSIONS.length;
    if (allDone) {
      switchView('laboratorio');
      companion.say(
        '¡Ya completaste las 3 sesiones del taller! Usa el Laboratorio C-R-O-F para preparar tu próximo recurso real.',
        'celebrate'
      );
      return;
    }
    const alreadySolved = state.completedChallenges.includes(nextId);
    openMissionModal(nextId, alreadySolved ? 'aula' : 'guia');
  },
});

let activeView = 'ruta';
let activeMissionId = null;
let activeModalPhase = 'guia';
let selectedOptionIndex = null;
let activeCategory = 'Todas';
let libraryQuery = '';

/* ---------- DOM Elements ---------- */
const navTabs = document.querySelectorAll('.nav-tab');
const viewPanels = document.querySelectorAll('.view-panel');
const hudLevelNum = document.getElementById('hud-level-num');
const hudLevelName = document.getElementById('hud-level-name');
const hudXpText = document.getElementById('hud-xp-text');

const modalityBtns = document.querySelectorAll('[data-modality-btn]');
const profileSubjectInput = document.getElementById('profile-subject');
const profileTeacherInput = document.getElementById('profile-teacher-name');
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
  }, 3200);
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

/* ---------- Route View (3 Sessions & Badges) ---------- */

function renderRoute() {
  const completedCount = state.completedMissions.length;
  const percent = Math.round((completedCount / MISSIONS.length) * 100);
  progressMissionsText.textContent = `${completedCount} de ${MISSIONS.length} sesiones completadas`;
  progressPercentText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  progressBarEl.setAttribute('aria-valuenow', String(percent));

  const nextId = getNextMissionId(state);
  const nextMission = MISSIONS.find((m) => m.id === nextId);
  if (completedCount === MISSIONS.length) {
    btnStartNextMission.textContent = 'Repasar Sesión 1';
  } else if (completedCount > 0 && nextMission) {
    btnStartNextMission.textContent = `Continuar: Sesión ${nextMission.number}`;
  } else {
    btnStartNextMission.textContent = 'Empezar Sesión 1';
  }

  missionsGrid.innerHTML = MISSIONS.map((m) => {
    const done = state.completedMissions.includes(m.id);
    const challengeDone = state.completedChallenges.includes(m.id);
    let statusText = 'Pendiente';
    let statusClass = '';
    if (done) {
      statusText = 'Completada ✓';
      statusClass = 'is-done';
    } else if (challengeDone) {
      statusText = 'Reto superado · Falta taller';
      statusClass = 'is-progress';
    }

    const totalXp = m.xpChallenge + m.xpPractice;
    return `
      <article class="mission-card ${done ? 'is-completed' : ''}">
        <div class="mission-top">
          <span class="mission-step-tag">${escapeHtml(m.duration)}</span>
          <span class="mission-status-pill ${statusClass}">${statusText}</span>
        </div>
        <h3 class="mission-title">${escapeHtml(m.title)}</h3>
        <p class="mission-desc">${escapeHtml(m.shortDesc)}</p>
        <p class="session-pacing"><strong>Ritmo sugerido:</strong> ${escapeHtml(m.pacing)}</p>
        <div class="mission-footer">
          <div class="mission-meta">
            <span class="mission-xp">+${totalXp} XP</span>
            <span>Idea · Reto · Práctica</span>
          </div>
          <button
            type="button"
            class="btn ${done ? 'btn-secondary' : 'btn-primary'} btn-sm"
            data-open-mission="${m.id}"
            id="btn-open-${m.id}"
          >
            ${done ? 'Repasar' : challengeDone ? 'Completar práctica' : 'Abrir sesión'}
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

/* ---------- Session Modal ---------- */

function openMissionModal(missionId, initialPhase = 'guia') {
  const mission = MISSIONS.find((m) => m.id === missionId);
  if (!mission) return;

  activeMissionId = missionId;
  activeModalPhase = initialPhase;
  selectedOptionIndex = null;

  modalMissionStep.textContent = `${mission.duration} · ${getModalityConfig(state.profile).shortLabel}`;
  modalMissionTitle.textContent = mission.title;

  missionModal.classList.add('is-open');
  missionModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  renderMissionModalPhase();
  companion.onMissionPhase(missionId, initialPhase);
  btnCloseModal.focus();
}

function closeMissionModal() {
  missionModal.classList.remove('is-open');
  missionModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  activeMissionId = null;
}

function renderMissionModalPhase() {
  const mission = MISSIONS.find((m) => m.id === activeMissionId);
  if (!mission) return;
  const mod = getModalityConfig(state.profile);

  modalTabs.forEach((tab) => {
    const active = tab.dataset.phase === activeModalPhase;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  if (activeModalPhase === 'guia') {
    const before = personalizeText(mission.guide.beforePrompt, state.profile);
    const after = personalizeText(mission.guide.afterPrompt, state.profile);
    const bulletsHtml = mission.guide.bullets
      .map((item) => `<li>${escapeHtml(personalizeText(item, state.profile))}</li>`)
      .join('');

    modalMissionBody.innerHTML = `
      <div class="pacing-banner">
        <strong>Guion orientativo de la hora:</strong> ${escapeHtml(mission.pacing)}
      </div>
      <div class="guide-block">
        <h3>Lo esencial sin sobrecarga</h3>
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
        <span style="font-size:0.84rem;color:var(--ink-muted);">¿Lo ponemos a prueba en 30 segundos?</span>
        <button type="button" class="btn btn-primary" data-next-phase="reto" id="btn-go-challenge">
          Pasar al reto rápido (+${mission.xpChallenge} XP)
        </button>
      </div>
    `;
    return;
  }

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
          <strong>Reto ya superado (+${mission.xpChallenge} XP).</strong> Puedes avanzar directamente al taller práctico.
        </div>
      `;
    }

    modalMissionBody.innerHTML = `
      <div class="challenge-scenario">
        <strong style="display:block;margin-bottom:0.35rem;">Situación práctica (${escapeHtml(mod.shortLabel)})</strong>
        <p style="margin:0;">${escapeHtml(scenario)}</p>
      </div>
      <div class="challenge-options">${optionsHtml}</div>
      ${feedbackHtml}
      <div class="modal-footer-bar">
        <button type="button" class="btn btn-ghost btn-sm" data-next-phase="guia">← Volver a la idea clave</button>
        <button type="button" class="btn btn-primary" data-next-phase="aula" id="btn-go-practice">
          Ir al taller práctico (+${mission.xpPractice} XP)
        </button>
      </div>
    `;
    return;
  }

  // Phase 3: Taller práctico
  const promptReady = personalizeText(mission.practice.promptTemplate, state.profile);
  const missionDone = state.completedMissions.includes(mission.id);
  const badge = BADGES.find((b) => b.id === mission.badgeId);

  const checklistHtml = mission.practice.checklist
    .map(
      (item, idx) => `
      <label class="check-item">
        <input type="checkbox" class="practice-check" data-check-idx="${idx}" ${missionDone ? 'checked' : ''} />
        <span>${escapeHtml(item)}</span>
      </label>
    `
    )
    .join('');

  modalMissionBody.innerHTML = `
    <div class="guide-block">
      <h3>Práctica de taller (20 minutos)</h3>
      <p>${escapeHtml(mission.practice.goal)}</p>
      <div class="prompt-box" id="mission-practice-prompt">${escapeHtml(promptReady)}</div>
      <div class="hero-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-mission-prompt">
          Copiar este prompt
        </button>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-send-to-lab">
          Ajustar en el Laboratorio
        </button>
      </div>
    </div>
    <div class="guide-block">
      <h3>Marca tus pasos al terminarlo</h3>
      <div class="practice-checklist">${checklistHtml}</div>
    </div>
    <div class="modal-footer-bar">
      <button type="button" class="btn btn-ghost btn-sm" data-next-phase="reto">← Volver al reto</button>
      <button
        type="button"
        class="btn btn-sage"
        id="btn-complete-mission"
        ${missionDone ? 'disabled' : ''}
      >
        ${
          missionDone
            ? `Sesión completada · Insignia «${escapeHtml(badge?.name || '')}» ✓`
            : `Completar sesión (+${mission.xpPractice} XP y desbloquear insignia)`
        }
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
  openMissionModal(getNextMissionId(state), 'guia');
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

btnSaveProfile.addEventListener('click', () => {
  state.profile.subject = profileSubjectInput.value.trim() || 'Tu materia';
  state.profile.teacherName = profileTeacherInput.value.trim();
  syncProfileInputs();
  persistAndRender();
  const mod = getModalityConfig(state.profile);
  showToast('Perfil docente aplicado a las 3 sesiones y tarjetas.');
  companion.say(
    `¡Genial! Todo adaptado a ${mod.shortLabel} en ${state.profile.subject}.`,
    'celebrate'
  );
});

missionsGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open-mission]');
  if (!btn) return;
  const missionId = btn.dataset.openMission;
  const alreadySolved = state.completedChallenges.includes(missionId);
  const done = state.completedMissions.includes(missionId);
  const initialPhase = !done && alreadySolved ? 'aula' : 'guia';
  openMissionModal(missionId, initialPhase);
});

btnCloseModal.addEventListener('click', closeMissionModal);

missionModal.addEventListener('click', (e) => {
  if (e.target === missionModal) closeMissionModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && missionModal.classList.contains('is-open')) {
    closeMissionModal();
  }
});

modalTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeModalPhase = tab.dataset.phase;
    selectedOptionIndex = null;
    renderMissionModalPhase();
    companion.onMissionPhase(activeMissionId, activeModalPhase);
  });
});

modalMissionBody.addEventListener('click', async (e) => {
  const nextBtn = e.target.closest('[data-next-phase]');
  if (nextBtn) {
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
        showToast(`¡Reto superado! +${mission.xpChallenge} XP`, true);
      }
      companion.say(
        `¡Clavado! Has sumado +${mission.xpChallenge} XP. Ahora pasa al taller práctico de 20 minutos.`,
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
    showToast(ok ? 'Prompt copiado al portapapeles.' : 'No se pudo copiar automáticamente.');
    if (ok) {
      companion.say(
        '¡Copiado! Pruébalo ahora mismo y ajusta solo 1 o 2 detalles para tu materia.',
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
      `¡Sesión ${mission.number} completada! +${mission.xpPractice} XP · Insignia «${badge?.name || ''}»`,
      true
    );
    companion.say(
      `¡Sesión ${mission.number} superada! Has ganado +${mission.xpPractice} XP y la insignia «${badge?.name || ''}».`,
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
  const opened = openPrintableSheet('Guía de bolsillo 3 sesiones', getPocketGuideHtml());
  if (!opened) showToast('Tu navegador bloqueó la ventana emergente. Puedes usar Descargar .md.');
});

document.getElementById('btn-dl-guide-md').addEventListener('click', () => {
  downloadTextFile('guia-bolsillo-3-sesiones-ia.md', getPocketGuideMarkdown());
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
    '¿Seguro que quieres reiniciar tus puntos XP, sesiones e insignias guardadas en este navegador?'
  );
  if (!confirmed) return;
  state = structuredClone(DEFAULT_STATE);
  syncProfileInputs();
  persistAndRender();
  showToast('Progreso reiniciado.');
});

/* ---------- Init ---------- */
function init() {
  syncProfileInputs();
  renderHud();
  renderRoute();
  renderLibrary();
  renderSavedPrompts();

  const initialHash = window.location.hash.replace('#', '');
  if (['ruta', 'laboratorio', 'biblioteca', 'descargas'].includes(initialHash)) {
    switchView(initialHash);
  }
}

init();
