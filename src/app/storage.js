/**
 * LocalStorage persistence & browser language auto-detection.
 * Language detection rule:
 *   et* -> 'et'
 *   ru* -> 'ru'
 *   all others -> 'en'
 */

import { SUPPORTED_LANGS } from '../data/i18n.js';
import { TOTAL_STAGES } from '../data/questData.js';

const STORAGE_KEY = 'narva_kuldse_kure_state_v1';

export function detectBrowserLang() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'en'];

  for (const raw of candidates) {
    if (!raw) continue;
    const code = String(raw).toLowerCase().slice(0, 2);
    if (code === 'et') return 'et';
    if (code === 'ru') return 'ru';
  }
  return 'en';
}

export function loadState() {
  const fallback = {
    currentStep: 0,
    started: false,
    lang: detectBrowserLang(),
    soundEnabled: true,
    finalePlayed: false,
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);

    const step = Number.isInteger(parsed.currentStep)
      ? Math.max(0, Math.min(TOTAL_STAGES, parsed.currentStep))
      : 0;
    const lang = SUPPORTED_LANGS.includes(parsed.lang) ? parsed.lang : fallback.lang;

    return {
      currentStep: step,
      started: Boolean(parsed.started) || step > 0,
      lang,
      soundEnabled: parsed.soundEnabled !== undefined ? Boolean(parsed.soundEnabled) : true,
      finalePlayed: Boolean(parsed.finalePlayed),
    };
  } catch {
    return fallback;
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        currentStep: state.currentStep,
        started: state.started,
        lang: state.lang,
        soundEnabled: state.soundEnabled,
        finalePlayed: state.finalePlayed,
      })
    );
  } catch {
    // Ignore private-mode storage quota errors gracefully
  }
}

export function resetQuestProgress(state) {
  const next = {
    ...state,
    currentStep: 0,
    started: false,
    finalePlayed: false,
  };
  saveState(next);
  return next;
}
