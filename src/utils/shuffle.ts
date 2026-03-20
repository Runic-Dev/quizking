import { RawQuestion, QuizQuestion } from '../types/quiz';

/**
 * Fisher-Yates shuffle algorithm
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Convert a raw question to a quiz question with shuffled answers
 */
export function processQuestion(raw: RawQuestion): QuizQuestion {
  const allAnswers = [raw.correct, ...raw.wrong];
  const shuffled = shuffleArray(allAnswers);
  const correctIndex = shuffled.indexOf(raw.correct);

  return {
    question: raw.question,
    answers: shuffled,
    correctIndex,
  };
}

/**
 * Process all questions and optionally shuffle their order
 */
export function processQuiz(
  questions: RawQuestion[],
  shuffleQuestions: boolean = true
): QuizQuestion[] {
  const processed = questions.map(processQuestion);
  return shuffleQuestions ? shuffleArray(processed) : processed;
}

/**
 * Validate that a raw question has the required structure
 */
export function validateQuestion(q: unknown): q is RawQuestion {
  if (typeof q !== 'object' || q === null) return false;
  const obj = q as Record<string, unknown>;
  
  if (typeof obj.question !== 'string' || obj.question.trim() === '') return false;
  if (typeof obj.correct !== 'string' || obj.correct.trim() === '') return false;
  if (!Array.isArray(obj.wrong) || obj.wrong.length === 0) return false;
  if (!obj.wrong.every((w) => typeof w === 'string' && w.trim() !== '')) return false;
  
  return true;
}

/**
 * Validate an entire quiz JSON structure
 */
export function validateQuiz(data: unknown): { valid: boolean; error?: string } {
  if (!Array.isArray(data)) {
    return { valid: false, error: 'Quiz must be an array of questions' };
  }
  
  if (data.length === 0) {
    return { valid: false, error: 'Quiz must have at least one question' };
  }
  
  for (let i = 0; i < data.length; i++) {
    if (!validateQuestion(data[i])) {
      return { 
        valid: false, 
        error: `Invalid question at index ${i}. Each question must have "question", "correct", and "wrong" (array) fields.` 
      };
    }
  }
  
  return { valid: true };
}
