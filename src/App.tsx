import { useState, useEffect, useCallback } from 'react';
import { AppScreen, RawQuestion } from './types/quiz';
import { useQuiz } from './hooks/useQuiz';
import { useProgress } from './hooks/useProgress';
import { QuizLoader } from './components/QuizLoader';
import { QuizCard } from './components/QuizCard';
import { ScoreCard } from './components/ScoreCard';
import { HistoryView } from './components/HistoryView';

function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const {
    state: quizState,
    currentQuestion,
    startQuiz,
    selectAnswer,
    nextQuestion,
    resetQuiz,
    restartQuiz,
  } = useQuiz();
  const {
    history,
    recordQuizCompletion,
    clearAllHistory,
    removeRecord,
  } = useProgress();

  const [quizError, setQuizError] = useState<string | null>(null);

  // Handle quiz completion - record to history
  useEffect(() => {
    if (quizState?.isComplete) {
      recordQuizCompletion(
        quizState.quizName,
        quizState.questions.length,
        quizState.score
      );
      setScreen('results');
    }
  }, [quizState?.isComplete, quizState?.quizName, quizState?.questions.length, quizState?.score, recordQuizCompletion]);

  const handleQuizLoaded = useCallback(
    (questions: RawQuestion[], filename: string) => {
      const result = startQuiz(questions, filename);
      if (result.success) {
        setQuizError(null);
        setScreen('quiz');
      } else {
        setQuizError(result.error || 'Failed to start quiz');
      }
    },
    [startQuiz]
  );

  const handleViewHistory = useCallback(() => {
    setScreen('history');
  }, []);

  const handleBackToHome = useCallback(() => {
    resetQuiz();
    setScreen('home');
  }, [resetQuiz]);

  const handleTryAgain = useCallback(() => {
    restartQuiz();
    setScreen('quiz');
  }, [restartQuiz]);

  const handleNextQuestion = useCallback(() => {
    if (quizState?.isAnswered) {
      const isLastQuestion = quizState.currentIndex === quizState.questions.length - 1;
      if (isLastQuestion) {
        // Will trigger useEffect above to record and show results
        nextQuestion();
      } else {
        nextQuestion();
      }
    }
  }, [quizState, nextQuestion]);

  // Handle Escape key to go back
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (screen === 'history' || screen === 'results') {
          handleBackToHome();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screen, handleBackToHome]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {screen === 'home' && (
        <QuizLoader
          onQuizLoaded={handleQuizLoaded}
          onViewHistory={handleViewHistory}
          historyCount={history.length}
        />
      )}

      {screen === 'quiz' && quizState && currentQuestion && (
        <QuizCard
          question={currentQuestion}
          questionNumber={quizState.currentIndex + 1}
          totalQuestions={quizState.questions.length}
          selectedAnswer={quizState.selectedAnswer}
          isAnswered={quizState.isAnswered}
          onSelectAnswer={selectAnswer}
          onNext={handleNextQuestion}
        />
      )}

      {screen === 'results' && quizState && (
        <ScoreCard
          quizName={quizState.quizName}
          totalQuestions={quizState.questions.length}
          correctAnswers={quizState.score}
          onTryAgain={handleTryAgain}
          onNewQuiz={handleBackToHome}
          onViewHistory={handleViewHistory}
        />
      )}

      {screen === 'history' && (
        <HistoryView
          history={history}
          onBack={handleBackToHome}
          onClearHistory={clearAllHistory}
          onDeleteRecord={removeRecord}
        />
      )}

      {quizError && (
        <div className="fixed bottom-4 left-4 right-4 max-w-md mx-auto bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg">
          {quizError}
          <button
            onClick={() => setQuizError(null)}
            className="ml-4 text-red-500 hover:text-red-700"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
