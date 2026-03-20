import { useEffect, useCallback } from 'react';
import { QuizQuestion } from '../types/quiz';
import { AnswerButton } from './AnswerButton';
import { ProgressBar } from './ProgressBar';

interface QuizCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  isAnswered: boolean;
  onSelectAnswer: (index: number) => void;
  onNext: () => void;
}

export function QuizCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  isAnswered,
  onSelectAnswer,
  onNext,
}: QuizCardProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Number keys 1-9 for answers (limited by number of options)
      const numKey = parseInt(e.key);
      if (!isNaN(numKey) && numKey >= 1 && numKey <= question.answers.length) {
        if (!isAnswered) {
          onSelectAnswer(numKey - 1);
        }
        return;
      }

      // Enter or Space to go to next question
      if ((e.key === 'Enter' || e.key === ' ') && isAnswered) {
        e.preventDefault();
        onNext();
      }
    },
    [isAnswered, question.answers.length, onSelectAnswer, onNext]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <ProgressBar current={questionNumber} total={totalQuestions} />

      <div className="mt-8 mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 leading-relaxed">
          {question.question}
        </h2>
      </div>

      <div className="space-y-3">
        {question.answers.map((answer, index) => (
          <AnswerButton
            key={index}
            index={index}
            text={answer}
            isSelected={selectedAnswer === index}
            isCorrect={selectedAnswer === question.correctIndex}
            isAnswered={isAnswered}
            correctIndex={question.correctIndex}
            onClick={() => onSelectAnswer(index)}
            disabled={isAnswered}
          />
        ))}
      </div>

      {isAnswered && (
        <div className="mt-6 flex justify-end">
          <button
            onClick={onNext}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center gap-2"
          >
            {questionNumber === totalQuestions ? 'See Results' : 'Next Question'}
            <span>&#8594;</span>
          </button>
        </div>
      )}

      <div className="mt-4 text-center text-sm text-gray-400">
        Press 1-{question.answers.length} to select, Enter to continue
      </div>
    </div>
  );
}
