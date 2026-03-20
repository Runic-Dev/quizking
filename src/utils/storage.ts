import { ProgressRecord } from '../types/quiz';

const STORAGE_KEY = 'quizking_history';

/**
 * Generate a unique ID for a progress record
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Get all progress records from localStorage
 */
export function getHistory(): ProgressRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data) as ProgressRecord[];
  } catch {
    console.error('Failed to load history from localStorage');
    return [];
  }
}

/**
 * Save a new progress record
 */
export function saveProgress(record: Omit<ProgressRecord, 'id' | 'completedAt'>): ProgressRecord {
  const fullRecord: ProgressRecord = {
    ...record,
    id: generateId(),
    completedAt: new Date().toISOString(),
  };

  const history = getHistory();
  history.unshift(fullRecord); // Add to beginning (newest first)
  
  // Keep only the last 50 records
  const trimmed = history.slice(0, 50);
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    console.error('Failed to save progress to localStorage');
  }

  return fullRecord;
}

/**
 * Clear all history
 */
export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Delete a specific record by ID
 */
export function deleteRecord(id: string): void {
  const history = getHistory();
  const filtered = history.filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
