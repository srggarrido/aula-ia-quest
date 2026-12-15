import { MISSIONS, MODALITIES, SESSION_RELEASE_CONFIG } from './data.js';
import { getLocalizedData, normalizeLang, t } from './i18n.js';

const STORAGE_KEY = 'aula_ia_quest_state_v3';

export const DEFAULT_STATE = {
  lang: 'es',
  profile: {
    modality: 'distancia_adultos',
    subject: '',
    teacherName: '',
  },
  autoOpenAntigravity: true,
  unlockedSessions: [],
  readGuides: [],
  completedChallenges: [],
  sessionChecklists: {},
  deliverables: {},
  completedMissions: [],
  unlockedBadges: [],
  labUsedBonus: false,
  favoritePrompts: [],
  savedPrompts: [],
  xp: 0,
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const lang = normalizeLang(parsed?.lang);
    const modality = MODALITIES[parsed?.profile?.modality]
      ? parsed.profile.modality
      : DEFAULT_STATE.profile.modality;
    const rawSubject = typeof parsed?.profile?.subject === 'string' ? parsed.profile.subject : '';
    const isLegacyUntouchedDefault =
      /^(ingl[eé]s|angl[eè]s)$/i.test(rawSubject.trim()) &&
      !parsed?.profile?.teacherName &&
      (!parsed?.xp || parsed.xp === 0);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      lang,
      profile: {
        ...DEFAULT_STATE.profile,
        ...(parsed.profile || {}),
        subject: isLegacyUntouchedDefault ? '' : rawSubject,
        modality,
      },
      autoOpenAntigravity:
        typeof parsed.autoOpenAntigravity === 'boolean' ? parsed.autoOpenAntigravity : true,
      unlockedSessions: Array.isArray(parsed.unlockedSessions) ? parsed.unlockedSessions : [],
      readGuides: Array.isArray(parsed.readGuides) ? parsed.readGuides : [],
      completedChallenges: Array.isArray(parsed.completedChallenges) ? parsed.completedChallenges : [],
      sessionChecklists:
        parsed.sessionChecklists && typeof parsed.sessionChecklists === 'object'
          ? parsed.sessionChecklists
          : {},
      deliverables:
        parsed.deliverables && typeof parsed.deliverables === 'object' ? parsed.deliverables : {},
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      favoritePrompts: Array.isArray(parsed.favoritePrompts) ? parsed.favoritePrompts : [],
      savedPrompts: Array.isArray(parsed.savedPrompts) ? parsed.savedPrompts : [],
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function getModalityConfig(profile, lang = 'es') {
  const { MODALITIES: mods } = getLocalizedData(lang);
  return mods[profile?.modality] || mods.distancia_adultos;
}

export function computeLevel(xp, lang = 'es') {
  const { LEVELS: lvls } = getLocalizedData(lang);
  let current = lvls[0];
  for (const lvl of lvls) {
    if (xp >= lvl.minXp) current = lvl;
  }
  const next = lvls.find((l) => l.level === current.level + 1) || null;
  return { current, next };
}

export function personalizeText(text, profile, lang = 'es') {
  const mod = getModalityConfig(profile, lang);
  const subject = (profile?.subject || t(lang, 'fallbackSubject')).trim();
  let result = String(text)
    .replaceAll('{{modalityLabel}}', mod.fullLabel)
    .replaceAll('{{modalityShort}}', mod.shortLabel)
    .replaceAll('{{audience}}', mod.audience)
    .replaceAll('{{environment}}', mod.environment)
    .replaceAll('{{keyNeeds}}', mod.keyNeeds)
    .replaceAll('{{typicalTask}}', mod.typicalTask);

  if (normalizeLang(lang) === 'va' && /^(?:[AEIOUÀÈÉÍÒÓÚaeiouàèéíòóú]|h[aeiouàèéíòóú])/i.test(subject)) {
    result = result.replace(/\b([dD])e\s+\{\{subject\}\}/g, `$1'${subject}`);
  }
  return result.replaceAll('{{subject}}', subject);
}

export function isSessionGloballyOpen(missionId) {
  return Boolean(SESSION_RELEASE_CONFIG[missionId]?.open);
}

export function isSessionOpen(state, missionId, trainerPreviewAll = false) {
  if (trainerPreviewAll) return true;
  if (isSessionGloballyOpen(missionId)) return true;
  return Array.isArray(state.unlockedSessions) && state.unlockedSessions.includes(missionId);
}

export function getOpenMissions(state, trainerPreviewAll = false, lang = 'es') {
  const { MISSIONS: localizedMissions } = getLocalizedData(lang);
  return localizedMissions.filter((m) => isSessionOpen(state, m.id, trainerPreviewAll));
}

const UNLOCK_CODE_ALIASES = {
  s3: ['VALÈNCIA'],
};

function normalizeUnlockToken(value) {
  return String(value || '')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
}

export function unlockSessionsByCode(state, rawInput, targetMissionId = null) {
  const tokens = String(rawInput || '')
    .split(/[\s,;]+/)
    .map((tkn) => normalizeUnlockToken(tkn))
    .filter(Boolean);

  if (tokens.length === 0) return [];
  if (!Array.isArray(state.unlockedSessions)) state.unlockedSessions = [];

  const matched = [];
  for (const m of MISSIONS) {
    if (targetMissionId && m.id !== targetMissionId) continue;
    const cfg = SESSION_RELEASE_CONFIG[m.id];
    if (!cfg || cfg.open || !cfg.unlockCode) continue;
    const validCodes = [
      normalizeUnlockToken(cfg.unlockCode),
      ...(UNLOCK_CODE_ALIASES[m.id] || []).map(normalizeUnlockToken),
    ];
    if (validCodes.some((code) => tokens.includes(code))) {
      if (!state.unlockedSessions.includes(m.id)) {
        state.unlockedSessions.push(m.id);
      }
      matched.push(m.id);
    }
  }
  return matched;
}

export function getNextMissionId(state, trainerPreviewAll = false) {
  const open = getOpenMissions(state, trainerPreviewAll);
  const pending = open.find((m) => !state.completedMissions.includes(m.id));
  return pending ? pending.id : null;
}

export function getChecklistProgress(state, missionId) {
  const mission = MISSIONS.find((m) => m.id === missionId);
  const total = mission ? mission.practice.checklist.length : 3;
  if (state.completedMissions.includes(missionId)) {
    return { checked: Array.from({ length: total }, (_, i) => i), total, isDone: true };
  }
  const arr = Array.isArray(state.sessionChecklists[missionId])
    ? state.sessionChecklists[missionId]
    : [];
  const unique = [...new Set(arr)].filter((n) => Number.isInteger(n) && n >= 0 && n < total);
  return { checked: unique, total, isDone: unique.length >= total };
}

/**
 * Returns highest unlocked step index (0..3) for a guided session:
 *  0 = guia (Paso 1)
 *  1 = reto (Paso 2) — unlocked after reading Step 1
 *  2 = aula (Paso 3) — unlocked after solving Step 2 challenge
 *  3 = entrega (Paso 4) — unlocked after completing Step 3 checklist
 */
export function getUnlockedStepIndex(state, missionId, trainerDemoUnlock = false) {
  if (trainerDemoUnlock || state.completedMissions.includes(missionId)) return 3;
  if (!state.readGuides.includes(missionId)) return 0;
  if (!state.completedChallenges.includes(missionId)) return 1;
  const { isDone } = getChecklistProgress(state, missionId);
  if (!isDone) return 2;
  return 3;
}

export function recalculateXp(state) {
  let total = 0;
  for (const m of MISSIONS) {
    if (state.completedChallenges.includes(m.id)) total += m.xpChallenge;
    if (state.completedMissions.includes(m.id)) total += m.xpPractice;
  }
  if (state.labUsedBonus) total += 25;
  state.xp = total;
  return total;
}

let antigravityPopupRef = null;

export function openAntigravityPopup(url) {
  try {
    if (antigravityPopupRef && !antigravityPopupRef.closed) {
      antigravityPopupRef.focus();
      return antigravityPopupRef;
    }
  } catch {
    antigravityPopupRef = null;
  }

  const availW = window.screen?.availWidth || window.innerWidth || 1280;
  const availH = window.screen?.availHeight || window.innerHeight || 800;
  const availLeft = window.screen?.availLeft ?? window.screenX ?? 0;
  const availTop = window.screen?.availTop ?? window.screenY ?? 0;

  // Floating window clearly smaller than fullscreen (~66% x ~76%) and offset to the right
  // so participants still see Aula IA Quest behind it and immediately notice the new window.
  const width = Math.max(740, Math.min(1020, Math.round(availW * 0.66)));
  const height = Math.max(540, Math.min(760, Math.round(availH * 0.76)));
  const left = Math.round(availLeft + Math.max(36, availW - width - 40));
  const top = Math.round(availTop + Math.max(40, (availH - height) / 2));

  const features = [
    'popup=yes',
    `width=${width}`,
    `height=${height}`,
    `left=${left}`,
    `top=${top}`,
    'resizable=yes',
    'scrollbars=yes',
  ].join(',');

  const win = window.open(url, 'aula_ia_antigravity_window', features);
  if (win) {
    antigravityPopupRef = win;
    try {
      win.opener = null;
      win.focus();
    } catch {
      // Cross-origin window may restrict property access after navigation
    }
  }
  return win;
}

