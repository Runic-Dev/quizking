import { useState, useEffect, useCallback } from 'react';
import { ProgressRecord } from '../types/quiz';
import { getHistory, saveProgress, clearHistory, deleteRecord } from '../utils/storage';

interface UseProgressReturn {
  history: ProgressRecord[];
  recordQuizCompletion: (quizName: string, totalQuestions: number, correctAnswers: number) => ProgressRecord;
  clearAllHistory: () => void;
  removeRecord: (id: string) => void;
  refreshHistory: () => void;
}

export function useProgress(): UseProgressReturn {
  const [history, setHistory] = useState<ProgressRecord[]>([]);

  const refreshHistory = useCallback(() => {
    setHistory(getHistory());
  }, []);

  useEffect(() => {
    refreshHistory();
  }, [refreshHistory]);

  const recordQuizCompletion = useCallback(
    (quizName: string, totalQuestions: number, correctAnswers: number): ProgressRecord => {
      const percentage = Math.round((correctAnswers / totalQuestions) * 100);
      const record = saveProgress({
        quizName,
        totalQuestions,
        correctAnswers,
        percentage,
      });
      refreshHistory();
      return record;
    },
    [refreshHistory]
  );

  const clearAllHistory = useCallback(() => {
    clearHistory();
    setHistory([]);
  }, []);

  const removeRecord = useCallback(
    (id: string) => {
      deleteRecord(id);
      refreshHistory();
    },
    [refreshHistory]
  );

  return {
    history,
    recordQuizCompletion,
    clearAllHistory,
    removeRecord,
    refreshHistory,
  };
}
