import type { PersistedQuizState } from '../types/quiz';

export const STORAGE_KEY = 'pm_gacor_mister_jonas_3_state_v1';
export const STATE_VERSION = 1;

export function createInitialQuizState(): PersistedQuizState {
  return {
    version: STATE_VERSION,
    view: 'cover',
    currentSlideIndex: 0,
    answers: {},
    tableSelections: {},
    flagged: {},
    submittedAt: null,
    elapsedSeconds: 0,
  };
}

export function loadQuizState(): PersistedQuizState {
  if (typeof window === 'undefined') return createInitialQuizState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialQuizState();
    const parsed = JSON.parse(raw) as Partial<PersistedQuizState>;
    if (parsed.version !== STATE_VERSION) return createInitialQuizState();

    const view =
      parsed.view === 'cover' || parsed.view === 'quiz' || parsed.view === 'result'
        ? parsed.view
        : 'cover';

    const currentSlideIndex =
      typeof parsed.currentSlideIndex === 'number' &&
      parsed.currentSlideIndex >= 0 &&
      parsed.currentSlideIndex <= 4
        ? parsed.currentSlideIndex
        : 0;

    return {
      version: STATE_VERSION,
      view,
      currentSlideIndex,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      tableSelections:
        parsed.tableSelections && typeof parsed.tableSelections === 'object'
          ? parsed.tableSelections
          : {},
      flagged: parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : null,
      elapsedSeconds:
        typeof parsed.elapsedSeconds === 'number' && parsed.elapsedSeconds >= 0
          ? parsed.elapsedSeconds
          : 0,
    };
  } catch {
    return createInitialQuizState();
  }
}

export function saveQuizState(state: PersistedQuizState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearQuizState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
