import { useState, useCallback } from 'react';
import { QuizState, RawQuestion, QuizQuestion } from '../types/quiz';
import { processQuiz, validateQuiz } from '../utils/shuffle';

interface UseQuizReturn {
  state: QuizState | null;
  currentQuestion: QuizQuestion | null;
  startQuiz: (questions: RawQuestion[], quizName: string) => { success: boolean; error?: string };
  selectAnswer: (answerIndex: number) => void;
  nextQuestion: () => void;
  resetQuiz: () => void;
  restartQuiz: () => void;
}

export function useQuiz(): UseQuizReturn {
  const [state, setState] = useState<QuizState | null>(null);
  const [rawQuestions, setRawQuestions] = useState<RawQuestion[]>([]);

  const startQuiz = useCallback((questions: RawQuestion[], quizName: string) => {
    const validation = validateQuiz(questions);
    if (!validation.valid) {
      return { success: false, error: validation.error };
    }

    setRawQuestions(questions);
    const processed = processQuiz(questions, true);
    
    setState({
      quizName,
      questions: processed,
      currentIndex: 0,
      score: 0,
      selectedAnswer: null,
      isAnswered: false,
      isComplete: false,
    });

    return { success: true };
  }, []);

  const selectAnswer = useCallback((answerIndex: number) => {
    setState((prev) => {
      if (!prev || prev.isAnswered) return prev;

      const currentQ = prev.questions[prev.currentIndex];
      const isCorrect = answerIndex === currentQ.correctIndex;

      return {
        ...prev,
        selectedAnswer: answerIndex,
        isAnswered: true,
        score: isCorrect ? prev.score + 1 : prev.score,
      };
    });
  }, []);

  const nextQuestion = useCallback(() => {
    setState((prev) => {
      if (!prev || !prev.isAnswered) return prev;

      const nextIndex = prev.currentIndex + 1;
      const isComplete = nextIndex >= prev.questions.length;

      return {
        ...prev,
        currentIndex: isComplete ? prev.currentIndex : nextIndex,
        selectedAnswer: null,
        isAnswered: false,
        isComplete,
      };
    });
  }, []);

  const resetQuiz = useCallback(() => {
    setState(null);
    setRawQuestions([]);
  }, []);

  const restartQuiz = useCallback(() => {
    if (rawQuestions.length === 0 || !state) return;

    const processed = processQuiz(rawQuestions, true);
    setState({
      quizName: state.quizName,
      questions: processed,
      currentIndex: 0,
      score: 0,
      selectedAnswer: null,
      isAnswered: false,
      isComplete: false,
    });
  }, [rawQuestions, state]);

  const currentQuestion = state ? state.questions[state.currentIndex] : null;

  return {
    state,
    currentQuestion,
    startQuiz,
    selectAnswer,
    nextQuestion,
    resetQuiz,
    restartQuiz,
  };
}
