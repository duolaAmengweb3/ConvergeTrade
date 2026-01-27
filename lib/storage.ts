import { AnalysisResult, HistoryRecord } from '@/types';

const STORAGE_KEY = 'converge-trade-history';
const MAX_HISTORY_ITEMS = 50;

export function saveResult(result: AnalysisResult): void {
  try {
    const history = getHistory();

    // Add new result at the beginning
    history.unshift(resultToRecord(result));

    // Keep only the latest items
    const trimmedHistory = history.slice(0, MAX_HISTORY_ITEMS);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
  } catch (error) {
    console.error('Failed to save result:', error);
  }
}

export function getHistory(): HistoryRecord[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    return JSON.parse(stored) as HistoryRecord[];
  } catch (error) {
    console.error('Failed to get history:', error);
    return [];
  }
}

export function getResultById(id: string): AnalysisResult | null {
  try {
    const stored = localStorage.getItem(`${STORAGE_KEY}-${id}`);
    if (!stored) return null;

    return JSON.parse(stored) as AnalysisResult;
  } catch (error) {
    console.error('Failed to get result:', error);
    return null;
  }
}

export function saveFullResult(result: AnalysisResult): void {
  try {
    console.log('Saving full result with ID:', result.id);
    localStorage.setItem(`${STORAGE_KEY}-${result.id}`, JSON.stringify(result));
    saveResult(result);
    console.log('Result saved successfully');
  } catch (error) {
    console.error('Failed to save full result:', error);
  }
}

export function deleteResult(id: string): void {
  try {
    // Remove from history list
    const history = getHistory();
    const filteredHistory = history.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredHistory));

    // Remove full result
    localStorage.removeItem(`${STORAGE_KEY}-${id}`);
  } catch (error) {
    console.error('Failed to delete result:', error);
  }
}

export function clearHistory(): void {
  try {
    const history = getHistory();

    // Remove all full results
    for (const record of history) {
      localStorage.removeItem(`${STORAGE_KEY}-${record.id}`);
    }

    // Clear history list
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear history:', error);
  }
}

function resultToRecord(result: AnalysisResult): HistoryRecord {
  return {
    id: result.id,
    createdAt: result.createdAt,
    convergeIndex: result.convergeIndex,
    keywords: result.keywords,
    summary: result.summary,
    concern: result.concern,
  };
}

// Session storage for in-progress analysis
const SESSION_KEY = 'converge-trade-session';

export interface SessionData {
  images: string[]; // base64 encoded
  concern: string | null;
  birthInfo: unknown | null;
}

export function saveSession(data: SessionData): void {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save session:', error);
  }
}

export function getSession(): SessionData | null {
  try {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (!stored) return null;

    return JSON.parse(stored) as SessionData;
  } catch (error) {
    console.error('Failed to get session:', error);
    return null;
  }
}

export function clearSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error('Failed to clear session:', error);
  }
}
