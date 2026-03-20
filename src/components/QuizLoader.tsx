import { useState } from 'react';
import { open } from '@tauri-apps/plugin-dialog';
import { readTextFile } from '@tauri-apps/plugin-fs';
import { RawQuestion } from '../types/quiz';
import { validateQuiz } from '../utils/shuffle';

interface QuizLoaderProps {
  onQuizLoaded: (questions: RawQuestion[], filename: string) => void;
  onViewHistory: () => void;
  historyCount: number;
}

export function QuizLoader({ onQuizLoaded, onViewHistory, historyCount }: QuizLoaderProps) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLoadQuiz = async () => {
    setError(null);
    setLoading(true);

    try {
      const selected = await open({
        multiple: false,
        filters: [
          {
            name: 'Quiz Files',
            extensions: ['json'],
          },
        ],
      });

      if (!selected) {
        setLoading(false);
        return;
      }

      const filePath = selected as string;
      const content = await readTextFile(filePath);
      
      let parsed: unknown;
      try {
        parsed = JSON.parse(content);
      } catch {
        setError('Invalid JSON file. Please check the file format.');
        setLoading(false);
        return;
      }

      const validation = validateQuiz(parsed);
      if (!validation.valid) {
        setError(validation.error || 'Invalid quiz format');
        setLoading(false);
        return;
      }

      // Extract filename from path
      const filename = filePath.split(/[\\/]/).pop() || 'Unknown Quiz';
      onQuizLoaded(parsed as RawQuestion[], filename);
    } catch (err) {
      console.error('Error loading quiz:', err);
      setError('Failed to load quiz file. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 text-center">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">QuizKing</h1>
        <p className="text-gray-500">Test your knowledge with custom quizzes</p>
      </div>

      <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
        <span className="text-5xl text-white">?</span>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <button
          onClick={handleLoadQuiz}
          disabled={loading}
          className="w-full py-4 px-6 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="animate-spin">&#9696;</span>
              Loading...
            </>
          ) : (
            <>
              <span>&#128193;</span>
              Load Quiz File
            </>
          )}
        </button>

        <button
          onClick={onViewHistory}
          className="w-full py-3 px-6 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
        >
          <span>&#128202;</span>
          View History
          {historyCount > 0 && (
            <span className="bg-gray-300 text-gray-600 px-2 py-0.5 rounded-full text-xs">
              {historyCount}
            </span>
          )}
        </button>
      </div>

      <div className="mt-12 text-sm text-gray-400">
        <p className="mb-2">Quiz JSON format:</p>
        <pre className="text-left bg-gray-100 p-3 rounded-lg text-xs overflow-x-auto">
{`[
  {
    "question": "Your question?",
    "correct": "Right answer",
    "wrong": ["Wrong 1", "Wrong 2"]
  }
]`}
        </pre>
      </div>
    </div>
  );
}
