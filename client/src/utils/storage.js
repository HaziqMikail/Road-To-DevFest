const PREFS_KEY = "label_lens_preferences_v1";
const HISTORY_KEY = "label_lens_history_v1";
const MAX_HISTORY_ITEMS = 30;

const DEFAULT_PREFS = {
  profile: "general",
  allergies: "",
  dietaryRules: [],
  healthConditions: [],
  language: "en"
};

export function loadPreferences() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PREFS,
      ...parsed,
      dietaryRules: Array.isArray(parsed.dietaryRules) ? parsed.dietaryRules : [],
      healthConditions: Array.isArray(parsed.healthConditions) ? parsed.healthConditions : []
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export function savePreferences(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveScanToHistory({ result, profile, allergies, dietaryRules = [], healthConditions = [], sourceType = "photo" }) {
  if (!result || result.readable === false) return loadHistory();

  try {
    const existing = loadHistory();
    const entry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      sourceType,
      profile,
      allergies,
      dietaryRules,
      healthConditions,
      result
    };
    const updated = [entry, ...existing].slice(0, MAX_HISTORY_ITEMS);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return loadHistory();
  }
}

export function deleteHistoryItem(id) {
  try {
    const updated = loadHistory().filter((item) => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function clearHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore storage errors
  }
  return [];
}
