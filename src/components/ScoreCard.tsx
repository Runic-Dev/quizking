interface ScoreCardProps {
  quizName: string;
  totalQuestions: number;
  correctAnswers: number;
  onTryAgain: () => void;
  onNewQuiz: () => void;
  onViewHistory: () => void;
}

export function ScoreCard({
  quizName,
  totalQuestions,
  correctAnswers,
  onTryAgain,
  onNewQuiz,
  onViewHistory,
}: ScoreCardProps) {
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  const getGrade = () => {
    if (percentage >= 90) return { text: 'Excellent!', color: 'text-green-600', emoji: '' };
    if (percentage >= 70) return { text: 'Good Job!', color: 'text-blue-600', emoji: '' };
    if (percentage >= 50) return { text: 'Not Bad!', color: 'text-yellow-600', emoji: '' };
    return { text: 'Keep Practicing!', color: 'text-red-600', emoji: '' };
  };

  const grade = getGrade();

  const getCircleColor = () => {
    if (percentage >= 90) return 'stroke-green-500';
    if (percentage >= 70) return 'stroke-blue-500';
    if (percentage >= 50) return 'stroke-yellow-500';
    return 'stroke-red-500';
  };

  // SVG circle parameters
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="w-full max-w-md mx-auto p-8 text-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h1>
      <p className="text-gray-500 mb-8">{quizName}</p>

      <div className="relative w-48 h-48 mx-auto mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r={radius}
            fill="none"
            strokeWidth="12"
            className="stroke-gray-200"
          />
          <circle
            cx="96"
            cy="96"
            r={radius}
            fill="none"
            strokeWidth="12"
            strokeLinecap="round"
            className={`${getCircleColor()} transition-all duration-1000 ease-out`}
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: offset,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-gray-800">{percentage}%</span>
          <span className="text-sm text-gray-500">
            {correctAnswers}/{totalQuestions}
          </span>
        </div>
      </div>

      <p className={`text-2xl font-semibold ${grade.color} mb-8`}>
        {grade.text}
      </p>

      <div className="space-y-3">
        <button
          onClick={onTryAgain}
          className="w-full py-3 px-6 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
        >
          Try Again
        </button>
        <button
          onClick={onNewQuiz}
          className="w-full py-3 px-6 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Load New Quiz
        </button>
        <button
          onClick={onViewHistory}
          className="w-full py-3 px-6 text-gray-500 hover:text-gray-700 transition-colors"
        >
          View History
        </button>
      </div>
    </div>
  );
}
