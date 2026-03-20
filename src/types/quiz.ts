// Question as it appears in the JSON file
export interface RawQuestion {
  question: string;
  correct: string;
  wrong: string[];
}

// Processed question with shuffled answers
export interface QuizQuestion {
  question: string;
  answers: string[];
  correctIndex: number;
}

// Current quiz session state
export interface QuizState {
  quizName: string;
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  selectedAnswer: number | null;
  isAnswered: boolean;
  isComplete: boolean;
}

// Saved progress record for history
export interface ProgressRecord {
  id: string;
  quizName: string;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  completedAt: string;
}

// App screen states
export type AppScreen = 'home' | 'quiz' | 'results' | 'history';
