import { LEVELS, MISSIONS } from './data.js';

const STORAGE_KEY = 'aula_ia_quest_state_v1';

export const DEFAULT_STATE = {
  profile: {
    stage: 'ESO (Educación Secundaria)',
    subject: 'Lengua y Literatura',
    teacherName: '',
  },
  completedChallenges: [],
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
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      profile: {
        ...DEFAULT_STATE.profile,
        ...(parsed.profile || {}),
      },
      completedChallenges: Array.isArray(parsed.completedChallenges) ? parsed.completedChallenges : [],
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
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function computeLevel(xp) {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXp) current = lvl;
  }
  const next = LEVELS.find((l) => l.level === current.level + 1) || null;
  return { current, next };
}

export function personalizeText(text, profile) {
  const stage = (profile.stage || 'tu etapa educativa').trim();
  const subject = (profile.subject || 'tu materia').trim();
  return text.replaceAll('{{stage}}', stage).replaceAll('{{subject}}', subject);
}

export function getNextMissionId(state) {
  const pending = MISSIONS.find((m) => !state.completedMissions.includes(m.id));
  return pending ? pending.id : MISSIONS[0].id;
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
